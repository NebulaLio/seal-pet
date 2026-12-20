  // One projection for meshes, the analytic seal surface, reflections and droplets.
  const wakeSamples=()=>glState.mobile?6:14;
  // Queue all programs before the first blocking query. On supporting
  // devices the loading UI can keep painting while the GPU driver works.
  function linkWorld(gl,sealSource){
    const wakeCount=wakeSamples();
    function link(vs,fs) {
      const p=gl.createProgram();
      for(const [type,code] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
        const shader=compileShader(gl,type,code);
        gl.attachShader(p,shader);gl.deleteShader(shader);
      }
      gl.linkProgram(p);
      return p;
    }
    return {
      seal:link(VERTEX_SHADER,sealSource),sky:link(VERTEX_SHADER,skyFS),
      land:link(landVS,landFS),ocean:link(oceanVS,oceanFS(wakeCount)),
      drops:link(dropVS,dropFS),crown:link(dropVS,`
      precision mediump float;
      varying float opacity;
      void main(){
        gl_FragColor=vec4(mix(vec3(.27,.84,.94),vec3(.98,1.,1.),opacity),opacity);
      }
    `)
    };
  }
  function makeWorld(gl,programs,triangle,depthOutput){
    const mobile=glState.mobile,sealProgram=programs.seal;
    const wakeCount=wakeSamples();
    function batch(program,layout,buffer=gl.createBuffer(),elements=null){
      const stride=Object.values(layout).reduce((a,b)=>a+b,0);
      let offset=0,count=3;
      const slots=Object.entries(layout).map(([name,n])=>{
        const arg=[gl.getAttribLocation(program,name),n,gl.FLOAT,false,stride*4,offset*4];offset+=n;return arg;
      });
      const uni={};
      const total=gl.getProgramParameter(program,gl.ACTIVE_UNIFORMS);
      for(let j=0;j<total;j++){
        const name=gl.getActiveUniform(program,j).name;
        uni[name.replace('[0]','')]=gl.getUniformLocation(program,name);
      }
      function data(points,dynamic=false) {
        gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
        gl.bufferData(gl.ARRAY_BUFFER,points,dynamic?gl.DYNAMIC_DRAW:gl.STATIC_DRAW);
        count=points.length/stride;
      }
      function draw(params,mode=gl.TRIANGLES){
        gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
        for(const slot of slots)if(slot[0]>=0){
          gl.enableVertexAttribArray(slot[0]);gl.vertexAttribPointer(...slot);
        }
        for(const name in uni){
          const loc=uni[name],value=params[name];
          if(value===undefined)continue;
          if(name==='grain'||name==='reflection')gl.uniform1i(loc,value);
          else if(typeof value==='number')gl.uniform1f(loc,value);
          else if(name==='frame')gl.uniformMatrix3fv(loc,false,value);
          else if(value.length===2)gl.uniform2fv(loc,value);
          else gl.uniform3fv(loc,value);
        }
        if(elements){
          gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,elements);
          gl.drawElements(mode,count,gl.UNSIGNED_SHORT,0);
        }else gl.drawArrays(mode,0,count);
        for(const slot of slots)if(slot[0]>=0)gl.disableVertexAttribArray(slot[0]);
      }
      function grid({positions,indices}){
        data(positions);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,elements);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);
        count=indices.length;
      }
      return {draw,data,grid};
    }
    const sky=batch(programs.sky,{aPosition:2},triangle);
    const seal=batch(sealProgram,{aPosition:2},triangle);
    const land=batch(programs.land,{position:3,normal:3,colour:3,kind:1});
    const ocean=batch(programs.ocean,{position:3},gl.createBuffer(),gl.createBuffer());
    const drops=batch(programs.drops,{position:3,sizeOpacity:2});
    const crown=batch(programs.crown,{position:3,sizeOpacity:2});
    // A tileable, mip-filtered slope/noise field for sand, sky and ripples.
    const noise=gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,noise);
    let seed=741;
    const bytes=Uint8Array.from({length:128*128},()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>24;});
    gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,128,128,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,bytes);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    // Store the reflected surface distance in alpha for depth-scaled distortion.
    const reflection=gl.createTexture(),target=gl.createFramebuffer(),depth=gl.createRenderbuffer();
    gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,reflection);
    for(const p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    const dreams=dom.stage.querySelector('.dream-bubbles');
    let rw=0,rh=0,lastSite,latest,oldIce;
    function mirrorSize(w,h){
      if(rw===w && rh===h)return;
      rw=w;rh=h;
      gl.bindTexture(gl.TEXTURE_2D,reflection);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
      gl.bindRenderbuffer(gl.RENDERBUFFER,depth);
      gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,w,h);
      gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,reflection,0);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,depth);
      if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Reflection framebuffer unavailable');
    }
    const {sin,cos,PI}=Math;
    const trail=new Float32Array(3*wakeCount);
    let mirrorKey,mirrorYaw,mirrorPitch,mirrorZoom,lastReflection=-1;
    const canTransmit=depthOutput;
    function frameFor(pose) {
      const {yaw,pitch,roll}=pose;
      const x=[cos(yaw),0,-sin(yaw)],y=[-sin(yaw)*sin(pitch),cos(pitch),-cos(yaw)*sin(pitch)];
      return [...x.map((v,i)=>cos(roll)*v+sin(roll)*y[i]),...y.map((v,i)=>cos(roll)*v-sin(roll)*x[i]),
        sin(yaw)*cos(pitch),sin(pitch),cos(yaw)*cos(pitch)];
    }
    function camera(pose,aspect){
      // Lift the view with a slow ease on descent so the submerged body
      // stays readable. Manual pitch and yaw remain in force during a dive.
      const look=step01(pose.dive);
      const yaw=orbit.x,pitch=Math.min(1.18,.145+orbit.y+(quietMotion() ? .39 : .495)*look);
      const near=step01((pose.x+.36)/2.9);
      const camX=[cos(yaw),0,-sin(yaw)],camY=[-sin(pitch)*sin(yaw),cos(pitch),-sin(pitch)*cos(yaw)];
      const camF=[-sin(yaw)*cos(pitch),-sin(pitch),-cos(yaw)*cos(pitch)];
      // Give the seal space to travel across the stage while it explores.
      const beach=step01((1.70-pose.x)/1.38)*step01((aspect-1)/.67);
      const dist=(3.74+near*.85+beach*.26)*Math.max(1,1.27/aspect)/zoom;
      const follow=.85+.11*near-.32*beach;
      const target=lerp(.748,.24,near)+.133*pose.arc+.134*pose.breath+(quietMotion()?0:.065*pose.spring);
      const center=[pose.x*follow,lerp(target,pose.y+.14,look),pose.z*(.85+.11*near)];
      const eye=center.map((v,i)=>v-camF[i]*dist);
      return {eye,camX,camY,camF,lens:1.35};
    }
    function muzzle(w,h,nose){
      if(!latest)return {x:w*.5,y:h*.5};
      const {frame,animal,camX,camY,camF,lens,eye}=latest;
      const delta=animal.map((v,i)=>v-eye[i]+frame[3+i]*(nose? .20:.15)+frame[6+i]*(.97+.20*visual.current.snout));
      const dot=v=>v.reduce((n,k,i)=>n+k*delta[i],0);
      const size=lens*h/dot(camF);
      return {x:clamp(w/2+dot(camX)*size,18,w-18),y:clamp(h/2-dot(camY)*size,18,h-18)};
    }

    function spray(q,params){
      const data=[];
      const rnd=i=>{const v=sin(i*311.37+16.5)*35171;return v-Math.floor(v);};
      function burst(x,z,t,n,h,speed){
        if(t>1.65||t<0)return;
        for(let i=0;i<n;i++){
          const a=t-rnd(i+23)*.184;
          if(a<0)continue;
          const radius=.19+a*(.26+rnd(i+146)*1.99)*speed;
          const angle=i*2.4;
          const y=.022+(1.27+rnd(i+84)*3.41)*h*a-4.9*a*a;
          if(y<0)continue;
          data.push(x+radius*sin(angle),y,z+radius*cos(angle),(.014+.077*rnd(i+218))*h,Math.min(.96,.29+y*4.));
        }
      }
      // A small scatter comes off the snout only as it breaks the surface.
      const resurfaced=q.time-q.surface[2];
      if(resurfaced<.86)burst(q.surface[0],q.surface[1],resurfaced,33,.56,.49);
      if(q.dive>.16) {
        for(let i=0;i<17;i++){
          const f=(q.time*.76+rnd(i))%1;
          const behind=.36+1.15*f;
          const px=q.x-sin(q.yaw)*behind+.19*sin(6*f+11*i);
          const pz=q.z-cos(q.yaw)*behind+.16*cos(8*f+7*i);
          const water=oceanLevel(px,pz,q.time,habitat.current.weather,habitat.current.site);
          const y=water+.01+.05*sin(f*Math.PI);
          data.push(px,y,pz,.016+.044*rnd(i+25),.67*q.dive*sin(f*PI));
        }
      }
      const hit=q.time-q.splash;
      if(hit>=0 && hit<.79){
        const film=[];
        // A spreading broken sheet of water lifts around the point of entry.
        const x=q.spray[0],z=q.spray[1],t=hit/.79,k=4*t*(1-t);
        const rim=(i,j)=>{
          const a=i*2*PI/84,h=(.30+.22*rnd(i%84)+.10*sin(a*9))*k;
          const radius=.21+hit*1.55+.24*j*k+.086*sin(a*8);
          const px=x+radius*cos(a),pz=z+radius*sin(a);
          const base=oceanLevel(px,pz,q.time,habitat.current.weather,habitat.current.site);
          return [px,base-.036+h*j,pz,.02,(.22+.69*j)*k];
        };
        for(let j=0;j<84;j++){
          if(rnd(j)<t*.41)continue;
          const a=rim(j,0),b=rim(j+1,0),c=rim(j,1),d=rim(j+1,1);
          film.push(...a,...b,...c,...b,...d,...c);
        }
        crown.data(new Float32Array(film),true);crown.draw(params);
      }
      burst(...q.spray,q.time-q.splash, state.lowPower?55:mobile?85:148,1.035,1);
      for(let j=q.trail.length-1;j>=0;j--){
        const [x,z,birth,heading]=q.trail[j],t=q.time-birth;
        if(t>.52)break;
        for(const sign of [-1,1])burst(x+sign*.33*cos(heading),z-sign*.33*sin(heading),t,6,.42,.47);
      }
      if(!data.length)return;
      drops.data(new Float32Array(data),true);
      drops.draw(params,gl.POINTS);
    }
    function render(pose,lift,spin){
      const {site,night,weather}=habitat.current;
      const icy=iceShore(site);
      if(lastSite!==site){
        land.data(coastMesh(site,mobile));
        if(oldIce!==icy || hasHole(site)!==Boolean(lastSite && hasHole(lastSite)))ocean.grid(seaMesh(icy,hasHole(site),mobile));
        lastSite=site;oldIce=icy;
      }
      const w=glState.width,h=glState.height;
      const warm=['cay','volcano','grotto'].includes(site.relief);
      const storm=['drift','rain'].includes(weather);
      const cloud=weather==='mist'? .91:storm? .73:weather==='snow'? .44:.09;
      const cam=camera(pose,w/h);
      for(let i=0;i<wakeCount;i++){
        const item=pose.trail[pose.trail.length-1-(mobile?4:2)*i];
        trail[i*3]=item?item[0]:0;
        trail[i*3+1]=item?item[1]:0;
        trail[i*3+2]=item?item[2]:-100;
      }
      const params={
        ...cam,frame:frameFor(pose),view:[w,h],clock:pose.time,wind:seaState(weather,site),
        mirror:0,grain:0,reflection:1,animal:[pose.x,pose.y,pose.z],
        basking:pose.bask,heading:[sin(pose.yaw-spin),cos(pose.yaw-spin)],wet:pose.wet,stroke:pose.stroke,swimming:pose.swim,
        impact:[...pose.spray,pose.splash],wake:trail,hasWake:+!!pose.trail.length,surface:pose.surface,dive:pose.dive,
        dark:+night,polar:+motion.aurora,tint:motion.polarTint,
        horizon:night?[.22,.416,.58]:storm?[.72,.8,.86]:[.955,.928,.835],
        topSky:night?[.021,.044,.141]:storm?[.27,.4,.53]:warm?[.084,.63,.89]:[.26,.59,.84],
        cloud,icy:site.shore==='glass'?2:+icy,rain:+(weather==='rain'),lift,
        deepWater:night?[.017,.116,.211]:warm?[.017,.381,.53]:[.042,.276,.397],
        lagoon:night?[.046,.412,.484]:warm?[.15,.86,.76]:[.17,.65,.70]
      };
      latest=params;
      // Anchor the sleep cue to the projected head even after a camera orbit.
      if(pose.dream>.66){
        const head=muzzle(w,h,true);
        dreams.style.left=clamp(Math.round(100*head.x/w)+4,12,78)+'%';
        dreams.style.top=clamp(Math.round(100*head.y/h)-19,26,49)+'%';
      }
      const sceneKey=[habitat.current.id,night,weather].join('/');
      if(dom.stage.dataset.world!==sceneKey)dom.stage.dataset.world=sceneKey;
      // Mark the seal's visible pixels. This lets water transmit its colour
      // below the waves without putting a transparent rectangle around it.
      const transmit=canTransmit && pose.swim>0;
      function scene(p){
        gl.viewport(0,0,...p.view);
        gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT|((transmit&&!p.mirror)?gl.STENCIL_BUFFER_BIT:0));
        gl.disable(gl.DEPTH_TEST);
        sky.draw(p);
        gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
        land.draw(p);
        // The SDF writes the same clip-space depth as every mesh.
        if(!depthOutput)gl.disable(gl.DEPTH_TEST);
        if(transmit && !p.mirror){
          gl.enable(gl.STENCIL_TEST);
          gl.stencilFunc(gl.ALWAYS,1,255);
          gl.stencilOp(gl.KEEP,gl.KEEP,gl.REPLACE);
        }
        if((depthOutput && !p.mirror)||(p.mirror && pose.x>.15 && (!mobile || pose.dive<.9)))seal.draw(p);
        gl.enable(gl.DEPTH_TEST);
      }
      const flip=([x,y,z])=>[x,-y,z];
      // Shore reflections move slowly. Reuse them between updates while waves,
      // the seal and its contact shadow continue to animate on every frame.
      const compact=glState.compact;
      const ratio=compact ? (state.lowPower ? .26 : .36) : Math.min(.52,(state.lowPower?280:516)/w);
      const mw=Math.max(2,Math.round(w*ratio)),mh=Math.max(2,Math.round(h*ratio));
      const refresh=state.lowPower?1/10:(pose.swim || pose.arc || pose.x>.15 || pose.spring)?1/30:1/12;
      if(!compact || mw!==rw || mh!==rh || sceneKey!==mirrorKey || pose.time-lastReflection>=refresh-.001 ||
          Math.abs(orbit.x-mirrorYaw)+Math.abs(orbit.y-mirrorPitch)>.028 || Math.abs(zoom-mirrorZoom)>.015){
        gl.activeTexture(gl.TEXTURE1);
        gl.bindFramebuffer(gl.FRAMEBUFFER,target);
        mirrorSize(mw,mh);
        gl.bindTexture(gl.TEXTURE_2D,null);
        scene({...params,mirror:1,view:[rw,rh],eye:flip(cam.eye),camF:flip(cam.camF),camY:flip(cam.camY)});
        gl.bindFramebuffer(gl.FRAMEBUFFER,null);
        gl.bindTexture(gl.TEXTURE_2D,reflection);
        mirrorKey=sceneKey;lastReflection=pose.time;
        mirrorYaw=orbit.x;mirrorPitch=orbit.y;mirrorZoom=zoom;
      }
      scene(params);
      gl.enable(gl.BLEND);
      gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
      if(transmit){
        gl.stencilOp(gl.KEEP,gl.KEEP,gl.KEEP);
        gl.stencilFunc(gl.EQUAL,1,255);
        ocean.draw({...params,overSeal:1});
        gl.stencilFunc(gl.EQUAL,0,255);
      }
      ocean.draw({...params,overSeal:0});
      gl.disable(gl.STENCIL_TEST);
      if(!depthOutput){
        gl.disable(gl.DEPTH_TEST);
        seal.draw(params);
        gl.enable(gl.DEPTH_TEST);
      }
      gl.depthMask(false);spray(pose,params);
      gl.depthMask(true);gl.disable(gl.BLEND);
      gl.useProgram(sealProgram);
    }
    gl.useProgram(sealProgram);
    return {render,muzzle};
  }

