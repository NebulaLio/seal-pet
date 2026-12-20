  // Local coast coordinates. s runs seawards, t runs along the beach.
  const toBay=(s,t)=>[.86*s+.51*t,-.51*s+.86*t];
  const step01=x=>{const v=clamp(x,0,1);return v*v*(3-2*v);};
  const shelf=(s,t,ice,hole=false)=>{
    const radius=Math.hypot(s+1.82,(t+.84)*1.15);
    const pit=hole? .88*(1-step01((radius-.34)/.26)):0;
    const d=s-.13*Math.sin(t*2.44)-.09*Math.sin(t*4.17);
    const rough=step01((Math.abs(t)-1.95)/2.4)*(.26+.19*Math.cos(1.7*s+2.5*t));
    return .264+rough-pit+.016*Math.sin(s*3+t*2)+.009*Math.sin(t*5-s*4)
      -(ice? .48:.43)*step01((d-(ice? .97:.45))/(ice? .81:1.51))
      -.88*step01((d-1.24)/1.29);
  };
  const iceShore=site=>['pack','glass','fast','hole','plates','pans'].includes(site.shore);
  const hasHole=site=>['hole','fast'].includes(site.shore);
  // The water route stays within the clear channel. Rotate the entire trip
  // a few degrees about home, including the launch and the return hops.
  function planExcursion(previous,habit) {
    const side=previous && Math.random()<.68 ? -previous.side : (Math.random()<.65?1:-1);
    const dives=Math.random()<habit.second?2:1;
    const interval=rand(9.25,11.65)*habit.water;
    const descend=rand(1.45,2.12);
    const rise=interval*(side>0?rand(.455,.535):rand(.53,.60));
    return {
      side,angle:rand(-.078,.078),landing:side*rand(.079,.162),
      reach:rand(1.42,2.25),width:rand(1.48,2.14),
      bend:rand(-.31,.31),swing:rand(-.18,.18),duration:interval*dives,interval,dives,descend,rise,
      depth:rand(1.055,1.235)*habit.depth,breath:rand(1.2,1.77),
      beat:clamp(habit.pace*rand(.94,1.07),.63,.91)
    };
  }
  function bayCourse(plan,u){
    const {reach,width,bend,swing,side}=plan;
    const a=u*Math.PI,h=Math.sin(a),c=Math.cos(a);
    // Smooth tangents point out to sea at launch and back to land at the end.
    const s=3.35+h*(reach+2*bend*c);
    const t=side*(width*.5*(1-c)+swing*h*h*c);
    const ds=reach*c+2*bend*(c*c-h*h);
    const dt=side*h*(width*.5+swing*(2*c*c-h*h));
    return {s,t,turn:Math.atan2(dt,ds)};
  }
  // The seal slows for a breath, then resumes its stroke. Integrate the
  // speed change into the curve parameter to keep position continuous.
  function swimProgress(plan,age){
    const pause=1.02;
    const cycle=Math.floor(age/plan.interval);
    const slow=cycle+step01((age-cycle*plan.interval-plan.rise-.28)/2.37);
    return (age-pause*slow)/(plan.duration-pause*plan.dives);
  }
  // Each hop holds the same footprint through the crouch and soft landing.
  // A higher middle bounce breaks up the rhythm without changing the route.
  const hopBack=[1.83,.90,.46,.02,-.42];
  function shoreHop(steps,clock,quiet,heightScale){
    const index=clamp(Math.floor(clock),0,steps.length-2);
    const u=clamp(clock-index,0,1);
    const flight=clamp((u-.19)/.55,0,1);
    const offWater=steps===hopBack && !index;
    const height=offWater ? .47 : [.25,.34,.275][(index-(steps===hopBack?1:0))%3];
    const spring=4*flight*(1-flight);
    const prep=step01(u/.135)*(1-step01((u-.135)/.093));
    const contact=step01((u-.74)/.084)*(1-step01((u-.824)/.116));
    const settle=Math.sin(Math.PI*clamp((u-.902)/.098,0,1));
    return {
      start:steps[index],end:steps[index+1],flight,offWater,
      rise:height*(offWater?1:heightScale)*spring*(quiet ? .63 : 1),spring,
      squash:quiet?0:.108*prep+.146*contact-.041*spring-.021*settle,
      nod:quiet?0:.105*Math.sin(flight*2*Math.PI)-.045*prep-.065*contact,
      landed:index+Number(u>=.74),
      gait:u<.19?'crouch':u<.74?'flight':u<.94?'land':'settle'
    };
  }
  // Local underside samples from the hips to the muzzle. Rotate their
  // vertical offsets too: pitching up moves the breast further inland.
  const underside=[[-.65,.264],[-.39,.352],[0,.38],[.29,.372],[.51,.32],[.68,.216],[.85,.014],[1.06,-.026]];
  // Here s and t are absolute shore coordinates. The launch point alone
  // rotates with the ocean route, so a manual swim can start anywhere.
  const homeSpot=()=>({s:-.42,t:0,yaw:-.68});
  const angleTo=(a,b,f)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*f;
  function landRoute(from,to,pace,stride,launch=false){
    const ds=to.s-from.s,dt=to.t-from.t;
    const [dx,dz]=toBay(ds,dt);
    const length=Math.hypot(dx,dz);
    const count=clamp(Math.round(length/(stride*rand(.84,1.16))),1,6);
    return {from,to,pace,launch,heading:Math.atan2(dx,dz),
      steps:Array.from({length:count+1},(_,i)=>i/count)};
  }
  function wanderSpot(from,site,range){
    // The central shelf is clear of large rocks. Stay on the near side of
    // the breathing hole even when hopping diagonally across the beach.
    let s,t;
    const min=hasHole(site)?-.74:-1.37;
    for(let i=0;i<18;i++){
      const angle=rand(-Math.PI,Math.PI),length=rand(range*.44,range);
      s=from.s+length*Math.cos(angle);
      t=from.t+length*Math.sin(angle);
      if(s>=min&&s<=.105&&t>=-1.10&&t<=1.36)break;
      // A short hop back towards the centre always fits if attempts run out.
      s=from.s;t=from.t+(from.t<0 ? .65 : -.65);
    }
    const side=toBay(s,t)[0]>.04?-1:1;
    return {s,t,yaw:side*rand(.55,1.02)};
  }
  function pausePose(kind,age,duration,side,fade,habit){
    const ease=step01(age/.87)*step01((duration-age)/.89)*(1-step01(fade));
    const u=age/duration;
    const scan=side*(.57-1.13*step01((u-.27)/.235)+.70*step01((u-.70)/.24));
    const look=kind==='look'?ease:0;
    const bask=kind==='bask'||kind==='doze'?ease:0;
    const dream=kind==='doze'||kind==='snooze'?step01((age-.5)/.92)*step01((duration-age-.28)/.82)*(1-step01(fade)):0;
    // A little side-to-side rocking, then tuck the flippers and roll back.
    const rock=Math.sin(age*3.3)*bask*(1-.9*dream);
    const roll=side*(2.74*bask+.078*rock-.19*Math.sin(2*Math.PI*ease));
    return {look,gaze:look*scan*habit.scan,bask,rock,dream,roll:bask?roll:0};
  }
  const journey=(()=>{
    const button=$('#swimBtn');
    const pose={time:0,trail:[],splash:-100,spray:[0,0],wet:0,surface:[0,0,-100]};
    const turnTime=.78;
    let landings=0,waterExit=0,exitRoll=0;
    let habit=petRoutines['harbor-seal'],intro=false;
    let species='',phase='idle',age=0,delay=4,plan=null,lastTrail=0,recall=false,emerged=0;
    const {sin,cos,PI}=Math;
    // An excursion includes several independent visits on land. Keep the
    // most recent landing as the next start, including after interruptions.
    const pauses=new Set(['look','bask','doze','snooze','skip']);
    const onLand=()=>phase==='idle'||phase==='roam'||pauses.has(phase);
    const bonusSteps=[null,[0,0],[0,0,0],[0,0,0,0]];
    let spot=homeSpot(),route=null,visits=0,swimAfter=0,nextPause='',lastPause='';
    let pauseTime=0,side=1,fade=0,requested=false,ending=false;
    function resetBeach(fresh=false){
      spot=homeSpot();route=null;visits=0;lastPause='';intro=fresh;
      const [min,max]=habit.visits;
      swimAfter=fresh&&habit.first==='swim'?0:Math.floor(rand(min,max+1));
      requested=false;ending=false;fade=0;
    }
    function wander(site){
      const to=wanderSpot(spot,site,habit.range);
      route=landRoute(spot,to,habit.pace*rand(.93,1.08),habit.stride);
      // The first stop introduces the pet. Later stops are weighted by its
      // own repertoire, excluding a repeated pause when alternatives exist.
      const other=habit.deck.filter(action=>action!==lastPause);
      const pool=other.length?other:habit.deck;
      nextPause=intro&&!visits?habit.first:pool[Math.floor(Math.random()*pool.length)];
      enter('roam');
    }
    function startPause(){
      spot=route.to;
      visits++;
      lastPause=nextPause;
      if(nextPause==='skip')pauseTime=habit.bonus*habit.pace+.22;
      else if(nextPause==='look')pauseTime=rand(3.25,4.4)*habit.linger;
      else if(nextPause==='bask')pauseTime=rand(4.25,5.85)*habit.linger;
      else pauseTime=rand(5.35,7.35)*habit.linger;
      side=['bask','doze'].includes(nextPause)?-Math.sign(spot.yaw):(Math.random()<.5?-1:1);
      enter(nextPause);
    }
    function tap(landed,ice,quiet){
      if(landed<=landings)return;
      landings=landed;
      if(!quiet && state.sound && audio.ctx?.state==='running'){
        audio.tone(landings%2?304:364,.106,{slide:135,gain:.045});
        audio.noise(.075,ice?1670:850,.022);
      }
    }
    function label(){
      const waterLabel={hopOut:'hop',leap:'jump',swim:recall?'home':'back',return:'home',hopBack:'hopBack'};
      const name=onLand()?(requested?'hop':'go'):waterLabel[phase];
      button.querySelector('span').textContent=t('swim.'+name);
      button.disabled=onLand()?requested: (phase!=='swim'||recall);
      dom.stage.dataset.travel=phase;
    }
    // Ease into a separate landing angle offshore. Keep it constant after
    // touching land, so each landing stays put while the body settles.
    function courseAngle(){
      if(!plan)return 0;
      const blend=phase==='return'?step01(age/2.68):Number(phase==='hopBack');
      return plan.angle+plan.landing*blend;
    }
    function turn(s,t) {
      const angle=courseAngle();
      return [-.42+(s+.42)*cos(angle)-t*sin(angle),(s+.42)*sin(angle)+t*cos(angle)];
    }
    function enter(next){
      if(next==='idle' && phase==='hopBack')resetBeach();
      if(next==='hopBack'){waterExit=pose.y;exitRoll=pose.roll;}
      landings=0;age=0;phase=next;fade=0;ending=false;requested=false;
      if(next==='hopOut'){
        plan=planExcursion(plan,habit);
        recall=false;emerged=0;
        const [s,t]=turn(.96,0);
        route=landRoute(spot,{s,t,yaw:Math.atan2(.86,-.51)-plan.angle},plan.beat,habit.stride,true);
      }
      label();
      if(next==='idle')delay=habit.wait*rand(.79,1.22);
      if(next==='swim') {
        pose.splash=pose.time;
        pose.spray=toBay(...turn(3.96,0));
        pose.wet=1;
        if(state.sound && audio.ctx?.state==='running'){
          audio.noise(.42,860,.19);
          audio.noise(.6,2400,.085,.09);
          audio.noise(.25,440,.16);
        }
      }
    }
    function select(id) {
      if(species!==id){
        species=id;habit=petRoutines[id];
        dom.stage.dataset.habit=habit.style;
        pose.trail.length=0;pose.splash=-100;pose.wet=0;
        pose.surface=[0,0,-100];pose.dive=0;
        plan=null;recall=false;
        resetBeach(true);enter('idle');delay=clamp(habit.wait*rand(.79,1.11),2.5,4.45);
      }
      label();
    }
    button.onclick=()=>{
      wake();audio.play('select');
      if(phase==='idle')enter('hopOut');
      else if(onLand()){requested=true;label();}
      else if(phase==='swim'){
        recall=true;
        // Stay at the surface on the way home if the next dive has not begun.
        if(age<plan.interval+plan.descend)plan.skipSecond=true;
        label();
      }
    };
    function advance(dt,weather,site,girth=1) {
      const quiet=quietMotion(),paused=document.querySelector('dialog[open]')||(!glState.visible&&!pipWindow);
      if(paused)dt=0;
      if(!quiet || phase!=='idle')pose.time+=dt;
      const busy=resting || motion.danceStart || motion.bellyPatStart ||
        performance.now()-Math.max(motion.lastFeed,motion.lastPlay,motion.lastHop,motion.lastPet,motion.lastWave??-Infinity)<1450;
      const shorePlay=onLand() && phase!=='idle';
      if(phase==='idle' && (busy || quiet))age=0;
      else if(shorePlay || !resting || (phase==='hopOut' && pose.spring>0) || phase==='leap' || phase==='hopBack' || phase==='return' || (phase==='swim' && (age<.77 || pose.dive>0)))age+=dt;
      if(shorePlay && dt>0){
        // Finish the current hop or roll upright before giving control back.
        if(busy||quiet||requested)ending=true;
        if(ending){
          if(phase==='roam'||phase==='skip'){
            if(!pose.spring)fade=1;
          }else fade=Math.min(1,fade+dt/.49);
          if(fade>=1){
            if(phase==='roam')spot={s:pose.bankS,t:pose.bankT,yaw:pose.yaw};
            enter(requested?'hopOut':'idle');
          }
        }
      }
      if(phase==='idle' && age>delay){
        if(visits>=swimAfter)enter('hopOut');
        else wander(site);
      }
      const period=plan?.beat||.71;
      const inward=(hopBack.length-1)*period;
      if(phase==='roam'||phase==='hopOut'){
        const duration=turnTime+(route.steps.length-1)*route.pace;
        if(age>=duration+(phase==='roam' ? .57 : 0)){
          if(phase==='roam')startPause();
          else enter('leap');
        }
      }
      if(pauses.has(phase) && age>=pauseTime)enter(requested?'hopOut':'idle');
      if(phase==='leap' && age>=1.05)enter('swim');
      if(phase==='swim' && !resting && recall)age+=dt*1.48;
      if(phase==='swim' && age>=plan.duration)enter('return');
      if(phase==='return' && age>=2.68)enter('hopBack');
      if(phase==='hopBack' && age>=inward+turnTime)enter('idle');
      const ice=iceShore(site);
      const absolute=onLand()||phase==='hopOut';
      const coast=(s,t)=>absolute?[s,t]:turn(s,t);
      const shore=(s,t)=>shelf(...coast(s,t),ice,hasHole(site));
      const mean=(s,t)=>shore(s,t)+.385;
      let s=spot.s,t=spot.t,y=mean(s,t),yaw=spot.yaw,pitch=0,roll=0,swim=0,spring=0,arc=0;
      let dive=0,breath=0,inhale=0,descending=0,ascending=0,squash=0;
      let gait='rest',air='surface',gaze=0,look=0,bask=0,rock=0,dream=0;
      const dir=Math.atan2(.86,-.51)-courseAngle();
      if(phase==='skip'){
        const clock=Math.min(habit.bonus,age/habit.pace);
        const beat=shoreHop(bonusSteps[habit.bonus],clock,quiet,habit.height*.85);
        spring=beat.spring;squash=beat.squash;gait=beat.gait;
        y+=beat.rise;pitch=beat.nod;
        roll=.13*spring*(Math.floor(clock)%2?-1:1);
        tap(beat.landed,ice,quiet);
      }else if(pauses.has(phase)){
        ({look,gaze,bask,rock,roll,dream}=pausePose(phase,age,pauseTime,side,fade,habit));
        yaw=spot.yaw*(1-.23*bask)-.39*gaze;
        pitch=.07*look+.185*bask+.025*rock-.064*dream*(1-bask);
        // Support the wider flank halfway through the roll. Lift the chin
        // when upside down and leave room for the tucked front flippers.
        y+=.046*bask+(.115+.455*(girth-1))*sin(roll)**2;
        gait=phase;
      }
      if(phase==='roam'||phase==='hopOut'){
        const {from,to,steps,pace,heading,launch}=route;
        const clock=(age-turnTime)/pace;
        const beat=shoreHop(steps,clock,quiet,habit.height);
        const f=lerp(beat.start,beat.end,beat.flight);
        s=lerp(from.s,to.s,f);t=lerp(from.t,to.t,f);
        const finish=turnTime+(steps.length-1)*pace;
        yaw=angleTo(from.yaw,heading,step01(age/turnTime));
        yaw=angleTo(yaw,to.yaw,step01((age-finish+(launch ? .36 : 0))/(launch ? .36 : .57)));
        gait=clock<0||age>=finish?'turn':beat.gait;
        spring=beat.spring;squash=beat.squash;
        const at=p=>mean(lerp(from.s,to.s,p),lerp(from.t,to.t,p));
        y=lerp(at(beat.start),at(beat.end),beat.flight)+beat.rise;
        const grade=clamp(Math.atan2(at(beat.end)-at(beat.start),.5),-.17,.17);
        pitch=grade*step01(beat.flight)*step01(1-beat.flight)+beat.nod;
        if(launch){
          const takeoff=clamp(Math.atan2(shore(...turn(1.34,0))-shore(...turn(.58,0)),.76),-.17,.17);
          pitch=lerp(pitch,takeoff,step01((age-finish+.36)/.36));
        }
        tap(beat.landed,ice,quiet);
      }
      if(phase==='hopBack'){
        const clock=age/period;
        const beat=shoreHop(hopBack,clock,quiet,habit.height);
        const k=beat.flight;
        s=lerp(beat.start,beat.end,k);t=0;
        const turnBack=step01((age-inward)/turnTime);
        yaw=lerp(dir-PI,-.68,turnBack);
        gait=age>=inward?'turn':beat.gait;
        spring=beat.spring;squash=beat.squash;
        y=lerp(beat.offWater?waterExit:mean(beat.start,0),mean(beat.end,0),k)+beat.rise;
        const grade=v=>clamp(Math.atan2(shore(v-.38,0)-shore(v+.38,0),.76),-.17,.17);
        pitch=lerp(beat.offWater ? .372 : grade(beat.start),grade(beat.end),k)*(1-turnBack)+beat.nod;
        if(beat.offWater){swim=1-step01(k/.36);roll=exitRoll*swim;}
        tap(beat.landed,ice,quiet);
      }
      if(phase==='leap'){
        const k=age/1.05;
        s=.96+2.39*k;t=0;
        arc=4*k*(1-k);
        y=lerp(mean(.96,0),.055+oceanLevel(...toBay(...turn(3.35,0)),pose.time,weather,site),k)+.91*arc;
        const release=clamp(Math.atan2(shore(1.34,0)-shore(.58,0),.76),-.17,.17);
        yaw=dir;pitch=lerp(release,lerp(.28,-.42,step01(k)),step01(k*5));
      }

      let cycle=0,cycleTime=0;
      if(phase==='swim'){
        const {descend,rise}=plan;
        cycle=Math.floor(age/plan.interval);
        cycleTime=age-cycle*plan.interval;
        const course=bayCourse(plan,swimProgress(plan,age));
        s=course.s;t=course.t;yaw=dir-course.turn;swim=1;
        const clock=cycle&&plan.skipSecond?0:cycleTime;
        const down=clamp((clock-descend)/1.36,0,1),up=clamp((clock-rise)/1.49,0,1);
        dive=step01(down)*(1-step01(up));
        descending=sin(down*PI);
        ascending=sin(up*PI);
        const ex=clock-rise-1.02;
        breath=step01((ex+.37)/.82)*(1-step01((ex-.48)/plan.breath));
        inhale=step01(ex/.58)*(1-step01((ex-.57)/.7));
        if(dive>.90)air='under';
        else if(breath>.32)air='breath';
        else if(dive>.015)air=up>0?'rising':'diving';
      }
      if(phase==='return'){
        const a=age/2.68;
        s=3.35-1.52*a;t=plan.side*plan.width*(1-step01(a));
        // Include the angular velocity in the incoming tangent.
        const ease=6*a*(1-a),da=plan.landing*ease;
        yaw=dir-PI-Math.atan2(plan.side*plan.width*ease-(s+.42)*da,1.52+t*da);
        swim=1;
      }
      const [x,z]=toBay(...coast(s,t));
      if(phase==='swim'||phase==='return'){
        const probe=(side,fore)=>oceanLevel(x+cos(yaw)*side+sin(yaw)*fore,z-sin(yaw)*side+cos(yaw)*fore,pose.time,weather,site);
        const nose=probe(0,.66),tail=probe(0,-.66),right=probe(.39,0),left=probe(-.39,0);
        const entry=phase==='swim'?1-step01(age/.65):0;
        const heave=.035*sin(pose.time*5.3)*(resting?0:1);
        const floatY=.055+(nose+tail+right+left)*.25+heave-.26*entry*sin(PI*age/.65);
        y=lerp(y,floatY*(1-.8*dive)-dive*plan.depth+.046*breath,swim);
        const tilt=.094+Math.atan2(nose-tail,1.32)-.51*entry;
        pitch=lerp(pitch,tilt*(1-dive)-.52*descending+.41*ascending+.185*breath,swim);
        // Lift the chin before springing out of the shallows.
        if(phase==='return')pitch=lerp(pitch,.372,step01((age-1.55)/1.13));
        roll=(Math.atan2(right-left,.78)*(1-dive)+.122*plan.side*dive)*swim;
        if(phase==='swim' && emerged===cycle && cycleTime>plan.rise+.51 && !(cycle&&plan.skipSecond)){
          emerged++;
          pose.surface=[x+.78*sin(yaw),z+.78*cos(yaw),pose.time];
          if(state.sound && audio.ctx?.state==='running'){
            audio.noise(.22,1840,.058);
            audio.noise(.41,990,.046,.23);
          }
        }
        // Leave footprints of the actual surface track, never a foam line
        // drawn across the portion of the route travelled underwater.
        if(!resting && y>-.19 && pose.time-lastTrail>.12){
          pose.trail.push([x-.59*sin(yaw),z-.59*cos(yaw),pose.time,yaw]);
          lastTrail=pose.time;
        }
      }
      while(pose.trail.length && pose.time-pose.trail[0][2]>3.1)pose.trail.shift();
      pose.wet=swim?1:Math.max(0,pose.wet-dt*.079);
      const stroke=resting?0:swim*sin(pose.time*5.3)*(1+.24*dive-.67*breath);
      // Keep the muzzle and belly above the slope during landings.
      const ground=(x,z)=>shelf((.86*x-.51*z)/.9997,(.51*x+.86*z)/.9997,ice,hasHole(site));
      if(phase==='roam'||phase==='hopBack'||phase==='hopOut'||(phase==='return'&&age>1.35)||(phase==='leap'&&age<.18)){
        const cp=cos(pitch),sp=sin(pitch),dx=sin(yaw),dz=cos(yaw);
        for(const [along,depth] of underside){
          const bottom=-depth;
          const reach=along*cp-bottom*sp;
          const floor=ground(x+reach*dx,z+reach*dz);
          y=Math.max(y,floor-along*sp-bottom*cp);
        }
      }
      const sleeping=dream>.66?'asleep':'awake';
      if(dom.stage.dataset.rest!==sleeping)dom.stage.dataset.rest=sleeping;
      if(dom.stage.dataset.gait!==gait)dom.stage.dataset.gait=gait;
      if(dom.stage.dataset.air!==air)dom.stage.dataset.air=air;
      Object.assign(pose,{x,y,z,yaw,pitch,roll,swim,stroke,spring,squash,arc,phase,age,
        dream,bankS:s,bankT:t,gaze,look,bask,rock,landings,dive,breath,inhale,descending,ascending});
      return pose;
    }
    return {advance,select,pose};
  })();
