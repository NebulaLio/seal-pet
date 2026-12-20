  // A single static triangle buffer per habitat. The walkable shelf and the
  // animal sample the same relief. Remote islands sit at their own depths.
  function coastMesh(site,compact=false) {
    const {shore,relief:r}=site,ice=iceShore(site);
    const is=(...types)=>types.includes(r);
    const warm=is('volcano','cay','grotto');
    const sand=['dune','sand','coral','limestone'].includes(shore);
    const forest=is('pine','taiga','fjord');
    let seed=961;
    for(const s of r)seed=(seed*31+s.charCodeAt(0))>>>0;
    const rand=(a=0,b=1)=>a+(b-a)*((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
    const {sin,cos,PI,abs,max,min}=Math;
    let vertex=new Float32Array(compact?460000:1200000),used=0;
    const rgb=n=>[(n>>16)/255,((n>>8)&255)/255,(n&255)/255];
    const mix=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
    const tone=(a,t)=>a.map(v=>v*t);
    const stone=rgb(is('glacier','caldera')?0x585467:is('grotto')?0xc38e67:0x687887);
    const snow=rgb(0xeaf8ff),iceblue=rgb(0x7ebddd);
    const sandTint=rgb(is('bluff')?0xd9b994:is('grotto')?0xdbb288:0xffdfab);
    const base=ice?(shore==='glass'?rgb(0x65bbdf):snow):sand?sandTint:mix(stone,rgb(0xffedc8),is('pine')? .48:.24);
    const green=rgb(warm?0x579448:0x256062);
    const dayRock=warm?rgb(0x796456):rgb(0x4c627c);
    function tri(a,b,c,col,kind=0,two=false){
      const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],X=c[0]-a[0],Y=c[1]-a[1],Z=c[2]-a[2];
      let nx=y*Z-z*Y,ny=z*X-x*Z,nz=x*Y-y*X;
      const inv=(two&&ny<0?-1:1)/(Math.hypot(nx,ny,nz)||1);
      nx*=inv;ny*=inv;nz*=inv;
      if(used+30>vertex.length){
        const larger=new Float32Array(vertex.length*2);
        larger.set(vertex);vertex=larger;
      }
      for(const p of [a,b,c]){
        vertex[used++]=p[0];vertex[used++]=p[1];vertex[used++]=p[2];
        vertex[used++]=nx;vertex[used++]=ny;vertex[used++]=nz;
        vertex[used++]=col[0];vertex[used++]=col[1];vertex[used++]=col[2];
        vertex[used++]=kind;
      }
    }
    function quad(a,b,c,d,col,k=0,two=true){tri(a,b,c,col,k,two);tri(c,d,a,col,k,two);}
    function grid(nx,nz,point,colour,k){
      let prev;
      for(let j=0;j<=nz;j++){
        const row=[];
        for(let i=0;i<=nx;i++){
          const p=point(i/nx,j/nz);
          if(i && j){
            const col=colour(p,i/nx,j/nz);
            quad(prev[i-1],prev[i],p,row[i-1],col,k);
          }
          row.push(p);
        }
        prev=row;
      }
    }
    // A tidal beach, a smooth granite bank or an abrupt lip of sea ice.
    grid(compact?68:116,compact?52:95,(i,j)=>{
      const s=3.5-17*i*i,t=24*Math.pow(j-.5,3)*4+6*(j-.5);
      const [x,z]=toBay(s,t);
      return [x,shelf(s,t,ice,hasHole(site)),z];
    },p=>tone(base,rand(.986,1.018)),1);
    // A split in fixed ice gives the winter lake and polar habitats open water.
    if(['fast','hole','glass'].includes(shore)){
      grid(compact?20:36,compact?26:45,(i,j)=>{
        const t=45*(j-.5),s=8+.5*cos(t*2)+.45*sin(3*t)+i*22;
        const [x,z]=toBay(s,t);
        return [x,(i===0?-.4:.11)+rand(-.04,.08)+.21*sin(s)*cos(t*2),z];
      },()=>mix(base,snow,.55),1);
    }
    // Faceted boulders with a separate crown and, for ice, a blue cut edge.
    function rock(x,y,z,w,h,d,tint,cap=tint,count=7,slab=false){
      const a=[],b=[],top=[],rot=rand(0,6);
      const cx=x+rand(-.16,.16)*w,cz=z+rand(-.16,.16)*d;
      for(let j=0;j<count;j++){
        const angle=rot-j*2*PI/count,dx=w*cos(angle)*rand(.8,1.13),dz=d*sin(angle)*rand(.82,1.11);
        const taper=slab? .92:rand(.38,.73);
        a.push([x+dx,y-h*.17,z+dz]);
        b.push([x+dx*.98,y+h*rand(.26,.58),z+dz*.98]);
        top.push([cx+dx*taper,y+h*rand(.77,.96),cz+dz*taper]);
      }
      for(let j=0;j<count;j++){
        const n=(j+1)%count;
        quad(a[j],a[n],b[n],b[j],tone(tint,.77),0,false);
        quad(b[j],b[n],top[n],top[j],tint,0,false);
        tri(top[j],top[n],[cx,y+h,cz],cap,0,true);
      }
    }
    function fir(x,y,z,h){
      const w=.165*h;
      for(let j=0;j<4;j++){
        const col=tone(green,.5+.13*j+rand(0,.18));
        const l=w*(1-j*.17),b=y+j*h*.19;
        for(let t=0;t<5;t++){
          const a=-t*1.257;
          tri([x+l*cos(a),b,z+l*sin(a)],[x+l*cos(a-1.257),b,z+l*sin(a-1.257)],[x,b+h*.572,z],col,2,true);
        }
      }
    }
    function grass(x,y,z,h){
      for(let i=0;i<11;i++){
        const a=rand(0,6.28),w=h*rand(.24,.95);
        const root=[x+cos(a)*w*.13,y-.02,z+sin(a)*w*.13];
        const tip=[x+w*cos(a),y+rand(.48,1.04)*h,z+w*sin(a)];
        tri(root,[root[0]+.063*h,y,root[2]+.054*h],tip,mix(green,rgb(0xe2c66f),rand(.25,.96)),2,true);
      }
    }
    function palm(x,y,z,h) {
      const p=[x+.23*h,y+h,z];
      for(let j=0;j<7;j++){
        const a=j/7,b=(j+1)/7;
        const trunk=t=>[x+.23*h*t*t,y+h*t,z];
        const u=trunk(a),v=trunk(b);
        quad(u,v,[v[0]+.05*h,v[1],z],[u[0]+.05*h,u[1],z],rgb(0x77543b));
      }
      for(let i=0;i<12;i++){
        const a=i*2.4,L=h*rand(.4,.76),rise=rand(-.14,.52);
        const leaf=(k,j)=>[p[0]+L*(cos(a)*k+j*sin(a)),p[1]+L*(rise*k+.26*sin(4*k)-abs(j)*.67),z+L*(sin(a)*k-j*cos(a))];
        for(let j=0;j<16;j++){
          const k=j/16,l=k+.0625;
          for(const s of [-1,1]){
            const w=.16*s*sin(l*PI);
            quad(leaf(k,0),leaf(l,0),leaf(l+.065,w*.85),leaf(k+.087,w),tone(green,rand(.73,1.27)),2);
          }
        }
      }
    }
    // Jagged ridgelines wrap around the bay. Each row has a distinct radius
    // so a sideways orbit reveals land behind the nearer headlands.
    const low=is('cay','steppe','sound','hummocks','ridges','tabular','bergs','shelf');
    for(let layer=0;layer<2;layer++){
      const R=layer?29:58,off=rand(0,27),N=compact?100:164;
      let prev;
      for(let j=0;j<=N;j++){
        const a=(j/N-.5)*4.82,theta=a+off;
        const height=.50+.25*sin(7*theta)+.17*cos(17*theta)+rand(-.08,.12);
        const coast=is('bluff','cliffs','grotto');
        const gap=step01((abs(a-.25)-.035)/.83);
        const opening=layer?gap:(warm||coast? .25+.74*gap:.56+.39*gap);
        const size=low? .031:coast? .183:is('pine')? .136:is('massif','glacier','caldera','volcano')? .34:.227;
        const h=R*size*height*opening*(r==='fjord'? .83:.88);
        const pts=[];
        for(let i=0;i<=6;i++){
          const u=i/6;
          const distance=R*(.76+u*.36+rand(-.035,.035));
          const b=a+.017*sin(u*3+theta*21);
          const slope=coast?Math.min(1,u*3.9):Math.pow(u,1.19);
          const y=i?max(-.3,h*slope+rand(-.174,.174)):-1.2;
          const p=[sin(b)*distance,y,-cos(b)*distance];
          pts.push(p);
          if(j&&i){
            const white=!warm&&!coast&&!is('pine')&&(i>=5&&h/R>.064||low&&!is('steppe','cay'));
            const hue=white?snow:is('volcano','pine','cay')?green:coast?i>=3?rgb(0x96a058):rgb(0xb89377):dayRock;
            const col=tone(hue,rand(.91,1.08));
            quad(prev[i-1],prev[i],p,pts[i-1],col);
          }
        }
        prev=pts;
      }
    }

    if(forest) {
      for(let i=0;i<11;i++){
        const a=-1.74+i*.334+rand(-.09,.09),d=rand(17,21);
        if(Math.abs(a-.13)<.29)continue;
        const x=sin(a)*d,z=-cos(a)*d,w=rand(2.65,4),h=rand(.58,.89);
        rock(x,-.13,z,w,h,w*.68,stone,green,11,true);
        for(let j=0;j<(compact?15:38);j++) {
          const dx=w*rand(-.69,.69),dz=w*rand(-.25,.27);
          fir(x+dx,h*.48,z+dz,rand(.68,1.92)*(1-.4*abs(dx)/w));
        }
      }
    }
    if(is('caldera'))rock(-6,-1,-29,12,8.6,7,stone,snow,12);
    if(is('grotto')){
      for(let side of [-1,1])for(let j=0;j<12;j++){
        const x=side*(6-j*.52);
        rock(x,1.27+j*.38,-3.6,2.3,3,2.4,stone,stone,7);
      }
      for(const x of [-6.4,6.4])rock(x,-.45,-2.9,2,6.1,2.77,stone);
    }
    if(is('volcano','cay')){
      palm(-3.16,.25,-1.67,1.95);
      palm(-3.98,.35,-2.97,2.08);
    }
    for(let i=0;i<(compact?52:82);i++){
      const a=rand(-2.15,2.15),d=rand(10,28),w=rand(.49,2.63);
      const high=ice&&is('bergs','tabular','shelf','ridges')&&i%4===0;
      const h=high?rand(.91,2.65):ice?rand(.13,.52):rand(.22,1.06);
      if(!ice&&(abs(a)<.6||warm)&&i%9)continue;
      if(is('cay','bluff')&&abs(a)<1.28)continue;
      rock(sin(a)*d,-.093,-cos(a)*d,w,h,w*.78,ice?iceblue:stone,ice?snow:warm?green:stone,7,ice);
    }
    for(let i=0;i<(compact?242:760);i++){
      const s=rand(-6,2.1),t=rand(-8.9,5.27),[x,z]=toBay(s,t);
      const y=shelf(s,t,ice),side=abs(t)>2.42;
      if(s>-.95 && abs(t)<1.13)continue;
      if(hasHole(site)&&Math.hypot(s+1.82,t+.84)<.86)continue;
      if(sand && i%3)continue;
      if(shore==='glass'&&i%4)continue;
      const close=z>-.7&&abs(x)<3.25;
      const big=side&&i%5===0&&!close&&(!sand||i%4===0);
      const w=big?rand(.16,.68):rand(.012,.059);
      if(i%7===0&&side&&!ice&&!is('caldera','grotto')&&s<.56){
        grass(x,y,z,big? .49:.21);
      }else if(!ice||big){
        const tint=ice?iceblue:tone(mix(stone,base,rand(.07,.83)),rand(.6,1.1));
        rock(x,y-.008,z,w,w*(big?rand(.49,1.26):rand(.29,.71)),w*rand(.55,1),tint,ice?snow:tint,big?7:4,ice);
      }
    }
    for(let i=0;i<26;i++){
      const t=rand(-9,-4.6),s=rand(.65,4.85),[x,z]=toBay(s,t);
      if((sand||is('caldera','taiga')) && i%7)continue;
      rock(x,-.13,z,rand(.31,.91),rand(.24,ice? .48:.73),rand(.33,.98),ice?iceblue:stone,ice?snow:stone,6,ice);
    }
    return vertex.subarray(0,used);
  }

