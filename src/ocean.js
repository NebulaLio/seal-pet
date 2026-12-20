  // (kx, kz, angular speed, amplitude). Keep CPU flotation and the GPU
  // displacement on identical phases. World units are approximately metres.
  const swells=[[-2.34,1.38,2.56,.067],[-1.32,-.78,2.05,.035],[-4.6,3.54,4.14,.019],[3.17,5.8,3.71,.014]];
  function seaState(weather,site) {
    const calm=['pine','taiga','massif','hummocks'].includes(site.relief);
    return (calm? .42:1)*({mist:.68,drift:1.48,breeze:1.21,rain:1.32,snow:.92,clear:.77}[weather]||1);
  }
  function oceanLevel(x,z,time,weather,site){
    let y=0;
    for(const [a,b,s,h] of swells)y+=h*Math.sin(x*a+z*b-s*time);
    return y*seaState(weather,site);
  }
  const oceanWaves=`
    uniform float clock, wind;
    vec3 waves(vec2 p){
      vec3 w=vec3(0.);
      float t;
      ${swells.map(([a,b,s,h])=>`
      t=dot(p,vec2(${a},${b}))-clock*${s};
      w+=${h}*vec3(sin(t),vec2(${a},${b})*cos(t));`).join('')}
      return wind*w;
    }
  `;
  const cameraGL=`
    uniform vec3 eye,camX,camY,camF;
    uniform vec2 view;
    uniform float lens;
    vec4 project(vec3 p){
      vec3 d=p-eye;
      float z=dot(d,camF);
      return vec4(2.*lens*vec2(dot(d,camX)*view.y/view.x,dot(d,camY)),1.001456*z-.160116,z);
    }
    vec3 ray(){
      vec2 uv=(gl_FragCoord.xy-.5*view)/view.y;
      return normalize(uv.x*camX+uv.y*camY+lens*camF);
    }
  `;
  const projectGL=cameraGL.slice(0,cameraGL.indexOf('vec3 ray'));
  const climateGL=`
    uniform float dark,polar,cloud,mirror;
    uniform vec3 horizon,tint,topSky;
    uniform sampler2D grain;
    float fleck(vec2 p){return texture2D(grain,p/128.).r;}
    vec3 fog(vec3 c, float dist){
      return mix(c,horizon,clamp((dist-5.)*(.011+.022*cloud),0.,.84));
    }
  `;
  const skyFS=`
    precision highp float;
    ${cameraGL}
    ${climateGL}
    uniform float clock;
    void main(){
      vec3 v=ray();
      float t=max(0.,v.y);
      vec3 c=mix(horizon,topSky,1.-exp(-t*6.7));
      vec2 p=vec2(atan(v.x,-v.z),v.y);
      float sun=length(v-normalize(vec3(-.44,.166,-1.)));
      vec3 light=mix(vec3(1.,.88,.56),vec3(.76,.95,1.),dark);
      c+=light*(.64*(1.-smoothstep(.039,.041,sun))+.47*exp(-sun*12.))*(1.-cloud*.87)*(1.-polar);
      if(dark>.5){
        vec2 st=p*81.;
        float star=step(.87,fleck(floor(st)+.5))*(1.-smoothstep(.0,.115,length(fract(st)-.5)));
        c+=star*smoothstep(.02,.27,t);
        if(polar>.5){
          float a=p.x*5.8+clock*.09;
          for(int i=0;i<2;i++){
            float j=float(i),k=a+j*2.8;
            float hem=.122+j*.094+.052*sin(k)+.025*cos(2.71*k)+.008*sin(5.3*k);
            float y=t-hem;
            float beams=.46+.58*fleck(vec2(p.x*138.-y*54.+clock*1.17,j*42.5))+.07*sin(k*47.);
            vec3 hue=mix(tint,vec3(.55,.35,.98),.17+j*.63);
            c+=beams*hue*.77*smoothstep(-.015,.008,y)*exp(-max(y,0.)*12.);
          }
        }
      }
      vec2 uv=v.xz/(t+.052)*2.8+vec2(clock*.17,0.);
      float n=fleck(uv)+.42*fleck(uv*2.6)+.14*fleck(uv*7.);
      float cover=smoothstep(.91-cloud*.59,1.22-cloud*.4,n)*(.38+.41*cloud)*(1.-polar*.61);
      c=mix(c,mix(vec3(1.,.982,.944),horizon*.6,dark*.91+cloud*.09),cover*smoothstep(.018,.19,t));
      gl_FragColor=vec4(c,1.);
    }
  `;
  const landVS=`
    precision highp float;
    ${projectGL}
    attribute vec3 position,normal,colour;
    attribute float kind;
    varying vec3 P,N,albedo;
    varying float mat;
    void main(){
      P=position;N=normal;albedo=colour;mat=kind;
      gl_Position=project(P);
    }
  `;
  const landFS=`
    precision highp float;
    ${cameraGL}
    ${climateGL}
    uniform vec3 animal;
    uniform vec2 heading;
    uniform float icy,rain,lift,basking;
    varying vec3 P,N,albedo;
    varying float mat;
    void main(){
      if(mirror>.5 && P.y<0.)discard;
      vec3 v=eye-P,n=normalize(N);
      float dist=length(v);
      float diffuse=max(0.,dot(n,normalize(vec3(-.53,.87,.36))));
      vec3 c=albedo*(.60+.51*diffuse);
      if(mat>.5 && mat<1.5) {
        vec2 u=P.xz;
        float a=fleck(u*3.1);
        float b=fleck(u*23.);
        float f=fleck(u*188.);
        c*=.85+.14*a+.088*b+.078*f;
        float shore=1.-smoothstep(.018,.187+rain*.033,P.y+.024*b);
        if(icy>.5){
          float fracture=abs(sin(dot(u,vec2(2.8,1.6))+.53*a+.11*b));
          c*=.91+.09*smoothstep(.015,.042,fracture);
          c+=.13*(1.-smoothstep(.01,.029,abs(fracture-.057)));
          c+=.065*smoothstep(.83,.96,f);
          if(icy>1.5){
            vec2 cell=u*9.3;
            vec2 q=fract(cell)-.5;
            float bubble=1.-smoothstep(.084,.145,length(q));
            c+=.2*bubble*step(.69,fleck(floor(cell)+.5));
            float seam=abs(sin(dot(u,vec2(3.3,-4.6))+a*.9+.17*b));
            c+=.24*(1.-smoothstep(.00,.054,seam));
          }
        }
        c=mix(c,c*vec3(.59,.69,.8)+horizon*.10,shore);
        c*=1.-.17*rain;
        vec2 d=P.xz-animal.xz;
        float height=animal.y+lift-P.y;
        float gap=smoothstep(.39,.97,height-.09*basking);
        vec2 s=vec2(dot(d,vec2(heading.y,-heading.x)),dot(d,heading)) / (vec2(.52,.91)*(1.+.26*gap));
        float occ=exp(-dot(s,s)*1.6)*.77+exp(-dot(s,s)*.62)*.32;
        occ+=.48*basking*exp(-6.*s.x*s.x-1.3*s.y*s.y);
        c*=1.-min(.88,occ)*(1.-.55*gap)*(1.-smoothstep(.58,1.45,height));
      }else{
        c*=.9+.1*fleck(P.xy*1.91+P.zz*2.);
      }
      c*=mix(vec3(1.02,1.,.99),vec3(.39,.55,.81),dark);
      c+=tint*polar*.097*max(0.,n.y)*albedo;
      c*=1.-cloud*.12;
      gl_FragColor=vec4(fog(c,dist),mirror>.5?min(dist/64.,1.):1.);
    }
  `;
  const oceanVS=`
    precision highp float;
    ${projectGL}
    ${oceanWaves}
    attribute vec3 position; // Y carries the underlying bed height
    varying vec3 P;
    varying vec2 slope;
    varying float depth;
    varying vec4 reflected;
    void main(){
      vec3 wave=waves(position.xz);
      P=vec3(position.x,wave.x,position.z);
      slope=wave.yz;
      depth=wave.x-position.y;
      reflected=project(vec3(P.x,0.,P.z));
      gl_Position=project(P);
    }
  `;
  const oceanFS=wakeCount=>`
    precision highp float;
    ${cameraGL}
    ${climateGL}
    uniform float clock,rain,wind;
    uniform sampler2D reflection;
    uniform vec3 animal,deepWater,lagoon,impact,surface;
    uniform float overSeal,dive;
    uniform vec3 wake[${wakeCount}];
    uniform float hasWake;
    varying vec3 P;
    varying vec2 slope;
    varying float depth;
    varying vec4 reflected;
    void main(){
      vec3 d=eye-P;
      float dist=length(d);
      vec3 v=normalize(d);
      vec2 u=P.xz;
      float fade=1.-smoothstep(4.,20.,dist);
      vec2 small=vec2(fleck(u*17.+clock*vec2(-.64,1.9)),fleck(u*24.+clock*vec2(2.1,.5)))-.5;
      small+=.45*(vec2(fleck(u*44.+clock*2.),fleck(u*60.-clock*1.35))-.5);
      vec2 sl=slope+small*wind*.136*fade;
      float foam=0.;
      if(rain>.1 && dist<12.){
        vec2 cell=floor(u*3.);
        vec2 q=fract(u*3.)-.5;
        float t=fract(clock*1.63+fleck(cell+.5)*12.);
        float ring=length(q)-.48*t;
        sl+=q*exp(-90.*abs(ring))*(1.-t)*.82;
        foam+=.45*(1.-t)*(1.-smoothstep(.012,.036,abs(ring)));
      }
      float hitAge=clock-impact.z;
      if(hitAge<2.65){
        vec2 p=u-impact.xy;
        float r=length(p)-.25-1.4*hitAge;
        float hit=exp(-abs(r)*5.2)*(1.-hitAge/2.65);
        sl+=p*hit*.29*cos(r*23.);
        foam+=1.46*hit;
      }
      float since=clock-surface.z;
      if(since>=0. && since<1.74){
        vec2 offset=u-surface.xy;
        float ripple=length(offset)-.12-since*.92;
        float strength=exp(-abs(ripple)*15.)*(1.-since/1.74);
        foam+=.86*strength;
        sl+=offset*strength*.46;
      }
      if(distance(u,animal.xz)<5.6){
        if(hasWake>.5)for(int i=0;i<${wakeCount};i++){
          vec3 a=wake[i];
          float age=clock-a.z;
          if(age>0. && age<3.1){
            vec2 q=u-a.xy;
            float ring=length(q)-.17-age*.54;
            float wakelet=(1.-age/3.1)*exp(-abs(ring)*12.);
            sl+=q*wakelet*.15*cos(ring*22.);
            foam+=wakelet*.65;
          }
        }
        float rim=abs(length(u-animal.xz)-.52);
        foam+=.54*exp(-rim*13.)*(1.-smoothstep(.12,.51,animal.y))*(1.-smoothstep(.12,.49,dive));
      }
      vec3 n=normalize(vec3(-sl.x,1.,-sl.y));
      float ndv=clamp(dot(v,n),.0,1.);
      vec2 uv=reflected.xy/reflected.w*.5+.5;
      vec4 first=texture2D(reflection,uv);
      float gap=max(0.,first.a*64.-dist);
      float strength=clamp(gap/(dist+.02),.02,1.);
      vec2 offset=vec2(dot(vec3(sl.x,0.,sl.y),camX),dot(sl,camF.xz));
      uv+=offset*vec2(.117,.29)*strength;
      float edge=smoothstep(.0,.055,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
      vec3 reflectedLight=mix(horizon,texture2D(reflection,uv).rgb,edge);
      float fresnel=.14+.73*pow(1.-ndv,3.25);
      float shallow=exp(-max(.0,depth)*1.73);
      vec3 body=mix(deepWater,lagoon,.16+.81*shallow+.19*wind*P.y);
      vec3 c=mix(body,reflectedLight,fresnel);
      vec3 sun=normalize(vec3(-.44,.166,-1.));
      float spec=pow(max(dot(reflect(-v,n),sun),0.),295.);
      c+=vec3(1.,.94,.75)*spec*(1.-cloud*.76)*(1.-dark*.72);
      c+=max(0.,.21-ndv)*.115;
      float drift=fleck(u*7.+sl*2.+clock*.83)+.4*fleck(u*23.-clock);
      float crest=smoothstep(.067,.138,P.y)*smoothstep(.64,.98,drift);
      float edgeFoam=(1.-smoothstep(.015,.123+drift*.13,depth))*smoothstep(-.02,.042,depth);
      foam+=edgeFoam*1.18+crest*.51;
      foam+=.3*(1.-smoothstep(.003,.024,abs(depth-.22+.09*drift)))*smoothstep(.45,.75,drift);
      foam=clamp(foam*(.61+.83*drift),0.,1.)*smoothstep(.14,.62,drift+foam*.22);
      c=mix(c,mix(vec3(.94,1.,.985),vec3(.68,.92,1.),dark),foam*.93);
      float opacity=mix(.68,.995,smoothstep(.01,.59,depth));
      if(overSeal>.5)opacity=clamp(.46+.16*fresnel+.046*dive,.45,.75);
      gl_FragColor=vec4(fog(c,dist),min(1.,opacity+.22*foam));
    }
  `;

  const dropVS=`
    precision highp float;
    ${projectGL}
    attribute vec3 position;
    attribute vec2 sizeOpacity;
    varying float opacity;
    void main(){
      gl_Position=project(position);
      gl_PointSize=clamp(sizeOpacity.x*lens*view.y/gl_Position.w,1.,32.);
      opacity=sizeOpacity.y;
    }
  `;
  const dropFS=`
    precision mediump float;
    varying float opacity;
    void main(){
      vec2 q=gl_PointCoord*2.-1.;
      float r=dot(q,q);
      if(r>1.) discard;
      vec3 c=mix(vec3(.58,.89,1.),vec3(1.),smoothstep(-.65,.75,-q.y-q.x*.41));
      gl_FragColor=vec4(c,opacity*(1.-smoothstep(.58,1.,r)));
    }
  `;
  function seaMesh(ice,hole,compact=false){
    // The same waves run on a shared vertex grid. Uint16 indices keep this
    // compatible with WebGL 1, including the largest 173 x 173 grid.
    const half=compact?47:86,side=half*2+1;
    const positions=new Float32Array(side*side*3);
    const indices=new Uint16Array((side-1)*(side-1)*6);
    const coord=Float32Array.from({length:side},(_,i)=>{
      const t=i/half-1;
      return t*7+Math.pow(t,7)*63;
    });
    let used=0;
    for(let j=0;j<side;j++){
      const z=coord[j];
      for(let i=0;i<side;i++){
        const x=coord[i],a=j*side+i,b=a-1,c=a-side,d=c-1;
        const s=(.86*x-.51*z)/.9997,t=(.51*x+.86*z)/.9997;
        positions[3*a]=x;
        positions[3*a+1]=shelf(s,t,ice,hole);
        positions[3*a+2]=z;
        if(i&&j&&Math.min(positions[3*d+1],positions[3*c+1],positions[3*b+1],positions[3*a+1])<.25){
          indices[used++]=d;indices[used++]=c;indices[used++]=a;
          indices[used++]=a;indices[used++]=b;indices[used++]=d;
        }
      }
    }
    return {positions,indices:indices.subarray(0,used)};
  }
