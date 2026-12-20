// Seeded simulation exercises the same route, wave and ground samplers as
// the single-file game. The browser suite checks their WebGL counterparts.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict'),crypto=require('node:crypto');
const dev=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(dev,f),'utf8');
const report={checks:[],errors:[],sha256:{}};
for(const file of ['src/routines.js','src/journey.js','src/ocean.js','src/habitat.js'])
  report.sha256[file]=crypto.createHash('sha256').update(read(file)).digest('hex');
const button={querySelector:()=>({})},dom={stage:{dataset:{}}};
const ctx={dom,$:()=>button,t:k=>k,wake(){},audio:{play(){}},state:{sound:false},
  performance:{now:()=>30000},resting:false,quietMotion:()=>false,glState:{visible:true},
  document:{querySelector:()=>null},motion:{lastFeed:0,lastPlay:0,lastPet:0,lastHop:0}};
const coast=read('src/habitat.js');
const {journey,sites,shelf,iceShore,hasHole,petRoutines}=vm.runInNewContext([
  'let seed=315291; Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);',
  'const clamp=(x,l,h)=>Math.max(l,Math.min(h,x)),lerp=(a,b,t)=>a+t*(b-a),rand=(l,h)=>lerp(l,h,Math.random());',
  coast.slice(coast.indexOf('const scene ='),coast.indexOf('const copy =')),
  read('src/ocean.js').split('const oceanWaves=')[0],read('src/routines.js'),read('src/journey.js'),
  '({journey,sites,shelf,iceShore,hasHole,petRoutines})'
].join('\n'),ctx);
const pass=m=>{report.checks.push(m);console.log('PASS',m)};
const local=(x,z)=>[(.86*x-.51*z)/.9997,(.51*x+.86*z)/.9997];
const signatures=new Set(),sides=new Set(),hopCounts=new Set();
let routes=0,jumps=0,maxSlip=0,minPeak=Infinity,deepest=0,breastClearance=Infinity;
const pos=p=>[p.x,p.y,p.z];
const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
try{
  assert.equal(Object.keys(sites).length,20);
  assert.deepEqual(Object.keys(petRoutines).sort(),Object.keys(sites).sort());
  for(const key of ['names','lines'])for(let lang=0;lang<4;lang++){
    const words=Object.values(petRoutines).map(h=>h[key][lang]);
    assert(words.every(w=>w&&w.trim()));
    assert.equal(new Set(words).size,20);
  }
  pass('Twenty different names and descriptions per locale, mapped to all twenty habitats');
  for(const [id,site] of Object.entries(sites)){
    journey.select(id);
    for(const weather of site.weather)for(const dt of [1/50,1/12,.16]){
      const advance=()=>journey.advance(dt,weather,site);
      const home=pos(advance());
      button.onclick();
      const states=[],air=[];
      let launch,landing,previous=null,last=null,grounded=null,peak=0,count=0,furthest=0,endT=0,minY=0,wet=false,numBreaths=0;
      for(let i=0;i<Math.ceil(52/dt);i++){
        const q=advance(),{phase}=q,{gait,air:level}=dom.stage.dataset;
        if(phase!==states.at(-1))states.push(phase);
        assert([...pos(q),q.yaw,q.pitch,q.roll,q.spring,q.squash,q.stroke].every(Number.isFinite));
        if(phase==='idle')break;
        if(previous)assert(distance(previous,pos(q))<.13+5*dt,'discontinuous '+id+' '+phase);
        previous=pos(q);
        if(phase==='hopOut'||phase==='hopBack'){
          if(gait==='flight'){
            peak=Math.max(peak,q.spring);
            grounded=null;
          }else{
            if(peak>0){
              minPeak=Math.min(minPeak,peak);
              peak=0;
              jumps++;count++;
            }
            const xy=[q.x,q.z];
            if(grounded)maxSlip=Math.max(maxSlip,distance(grounded,xy));
            grounded=xy;
          }
        }else grounded=null;
        if(phase==='return'||phase==='hopBack'){
          // Independent point near the front of the chest between contacts.
          const a=.44,b=-.297;
          const d=a*Math.cos(q.pitch)-b*Math.sin(q.pitch);
          const height=q.y+a*Math.sin(q.pitch)+b*Math.cos(q.pitch);
          const h=shelf(...local(q.x+d*Math.sin(q.yaw),q.z+d*Math.cos(q.yaw)),iceShore(site),hasHole(site));
          breastClearance=Math.min(breastClearance,height-h);
        }
        if(phase==='leap'&&launch===undefined)launch=q.yaw;
        if(phase==='hopBack'&&landing===undefined)landing=q.yaw+Math.PI;
        if(phase==='swim'){
          if(level!==air.at(-1))air.push(level);
          const [s,t]=local(q.x,q.z);
          assert(s>3.13&&s<6.13&&Math.abs(t)<2.64,'channel '+s+' '+t);
          endT=t;furthest=Math.max(furthest,s);minY=Math.min(minY,q.y);
          if(level==='under'&&last==='under'){
            assert(q.trail.every(pt=>pt[2]<q.time-dt*.5),'fresh surface wake while underwater');
            wet=true;
          }
          if(q.surface[2]===q.time)numBreaths++;
          last=level;
        }
      }
      assert(count>=6&&count<=9);hopCounts.add(count);
      assert.deepEqual(states,['hopOut','leap','swim','return','hopBack','idle']);
      assert([1,2].includes(numBreaths));
      const chance=petRoutines[id].second;
      if(chance===1||chance===0)assert.equal(numBreaths,1+chance);
      const cycle=['diving','under','rising','breath','surface'];
      assert.deepEqual(air,['surface',...Array(numBreaths).fill(cycle).flat()],id+' '+air);
      assert(Math.abs(launch-landing)>.078&&Math.abs(launch-landing)<.163);
      assert(wet&&minY<-.90);
      assert(distance(home,pos(journey.pose))<1e-6);
      sides.add(Math.sign(endT));
      signatures.add([furthest,endT,minY].map(n=>n.toFixed(2)).join('/'));
      deepest=Math.min(deepest,minY);
      routes++;
    }
  }
  assert.equal(routes,180);
  pass('180 round trips across 20 habitats, all 60 weather options and three frame intervals');
  console.log({jumps,maxSlip,minPeak,breastClearance});
  assert(breastClearance>=-.012);
  pass('Raised chest clears the bank during the jump out of the shallows');
  assert(hopCounts.size>=3&&hopCounts.has(6)&&hopCounts.has(8));
  assert(maxSlip<1e-8&&minPeak>.76);
  pass('Variable outbound hops, one jump ashore and three homeward hops with zero ground travel');
  assert(sides.size===2&&signatures.size>165);
  pass('Both turning directions, varied tracks, continuous travel in the channel, different landing angles and exact return home');
  pass('One or two full dive and breath cycles per trip, no new surface wake while underwater');
  Object.assign(report,{routes,jumps,maxSlip,minPeak,breastClearance,deepest,tracks:signatures.size});
  const site=sites['harbor-seal'],tick=()=>journey.advance(.05,'clear',site);
  journey.select('harbor-seal');
  ctx.quietMotion=()=>true;
  for(let i=0;i<800;i++)assert.equal(tick().phase,'idle');
  button.onclick();
  for(let i=0;i<260&&dom.stage.dataset.air!=='under';i++)tick();
  assert.equal(dom.stage.dataset.air,'under');
  const saved=pos(journey.pose);
  ctx.document.querySelector=()=>true;
  for(let i=0;i<40;i++)assert(distance(saved,pos(tick()))<1e-8);
  ctx.document.querySelector=()=>null;
  ctx.resting=true;
  for(let i=0;i<220;i++)tick();
  assert(journey.pose.dive===0&&journey.pose.y>-.19);
  ctx.resting=false;
  button.onclick();
  for(let i=0;i<320;i++)tick();
  assert.equal(journey.pose.phase,'idle');
  pass('Manual start in reduced motion, modal pause, surface safely for rest, then recall');
  // An open library can suspend a frame in the middle of a bounce.
  // A held frame must not replay the landing cue or advance the trip.
  let taps=0,flights=0,flying=false;
  ctx.audio.ctx={state:'running'};
  ctx.audio.tone=()=>taps++;
  ctx.audio.noise=()=>{};
  ctx.state.sound=true;
  ctx.quietMotion=()=>false;
  button.onclick();
  for(let i=0;i<600;i++){
    const q=tick();
    if(q.phase==='idle')break;
    if(dom.stage.dataset.gait==='flight'&&!flying)flights++;
    flying=dom.stage.dataset.gait==='flight';
    if(dom.stage.dataset.gait==='land'){
      const frozen=pos(q);
      ctx.document.querySelector=()=>true;
      for(let j=0;j<4;j++)assert(distance(frozen,pos(tick()))<1e-8);
      ctx.document.querySelector=()=>null;
    }
  }
  assert.equal(taps,flights);
  button.onclick();
  for(let i=0;i<60&&dom.stage.dataset.gait!=='flight';i++)tick();
  assert.equal(dom.stage.dataset.gait,'flight');
  journey.select('ringed-seal');
  const reset=journey.advance(.05,'snow',sites['ringed-seal']);
  assert.equal(reset.phase,'idle');
  assert.equal(reset.spring,0);assert.equal(reset.squash,0);
  assert.equal(reset.trail.length,0);assert.equal(taps,flights);
  pass('One soft tap per landing, even after pausing, and a clean reset on species change');
  button.onclick();
  const ringed=()=>journey.advance(.03,'snow',sites['ringed-seal']);
  for(let i=0;i<680&&dom.stage.dataset.air!=='breath';i++)ringed();
  assert.equal(dom.stage.dataset.air,'breath');
  button.onclick();
  let remainingDepth=journey.pose.dive;
  for(let i=0;i<600&&journey.pose.phase!=='idle';i++){
    const q=ringed();
    assert(q.dive<=remainingDepth,'unexpected second dive after recall');
    remainingDepth=q.dive;
  }
  assert.equal(journey.pose.phase,'idle');
  pass('Recall during the first breath cancels the second dive and brings the seal home');
  // Let each pet choose when to leave land and what to do first. Vary time
  // steps and body widths, including low power and both ice-hole habitats.
  const sizes=[.94,1.02,1.16],distances=new Set(),sequences=new Set();
  const stats=report.statistics={};
  let rounds=0,stops=0,minimumFloor=Infinity,maxWander=0;
  for(const [id,site] of Object.entries(sites)){
    journey.select(id);
    const habit=petRoutines[id],m=stats[id]={shoreHops:0,bonusHops:0,secondsAsleep:0,secondsSwimming:0,dives:0,stops:0};
    for(let run=0;run<3;run++){
      const dt=[.025,.08,.16][run],seq=[];
      let last=null,visits=0,peakRoll=0,gmin=0,gmax=0,sawWater=false,firstSpot=null;
      for(let frame=0;frame<155/dt;frame++){
        const q=journey.advance(dt,site.weather[run],site,sizes[run]);
        if(seq.at(-1)!==q.phase)seq.push(q.phase);
        assert([...pos(q),q.gaze,q.bask,q.roll,q.dream].every(Number.isFinite));
        if(q.phase==='swim'){
          sawWater=true;
          m.secondsSwimming+=dt;
          if(q.surface[2]===q.time)m.dives++;
        }
        assert.equal(dom.stage.dataset.rest,q.dream>.66?'asleep':'awake');
        if(q.dream>.66)m.secondsAsleep+=dt;
        if(q.phase==='idle'&&sawWater)break;
        const dry=['roam','idle','look','bask','doze','snooze','skip'].includes(q.phase);
        if(last&&dry&&last.dry){
          assert(distance(last.v,pos(q))<.12+5*dt,'shore discontinuity '+id+' '+q.phase);
          if(dom.stage.dataset.gait!=='flight'&&last.gait!=='flight')
            assert(Math.hypot(q.x-last.v[0],q.z-last.v[2])<1e-7);
        }
        if(dry){
          assert(!button.disabled);
          if(q.spring>0&&last?.gait!=='flight'){
            m.shoreHops++;
            if(q.phase==='skip')m.bonusHops++;
          }
          if(last?.phase==='skip'&&q.phase!=='skip')assert.equal(last.landings,habit.bonus);
          const [s,t]=local(q.x,q.z);
          const h=shelf(s,t,iceShore(site),hasHole(site));
          minimumFloor=Math.min(minimumFloor,h);
          assert(h>.20&&Math.abs(t)<1.37&&s<.11);
          if(hasHole(site))assert(Math.hypot(s+1.82,t+.84)>1);
          peakRoll=Math.max(peakRoll,Math.abs(q.roll));
          gmin=Math.min(gmin,q.gaze);gmax=Math.max(gmax,q.gaze);
          if(q.phase==='roam'&&last?.phase!=='roam')visits++;
          if(['look','bask','doze','snooze','skip'].includes(q.phase)&&last?.phase!==q.phase){
            stops++;distances.add([s,t].map(n=>n.toFixed(2)).join(','));
            if(!firstSpot)firstSpot=pos(q);
            else maxWander=Math.max(maxWander,distance(firstSpot,pos(q)));
          }
        }
        last={landings:q.landings,phase:q.phase,dry,v:pos(q),gait:dom.stage.dataset.gait};
      }
      assert(sawWater&&journey.pose.phase==='idle');
      m.stops+=visits;
      if(run===0&&habit.first==='swim'){
        assert.equal(visits,0);assert.equal(seq[1],'hopOut');
      }else{
        assert(visits>=habit.visits[0]&&visits<=habit.visits[1],id+' '+visits);
        if(run===0){
          assert.equal(seq[1],'roam');assert.equal(seq[2],habit.first,id);
          if(['snooze','doze'].includes(habit.first))assert(m.secondsAsleep>3);
          if(habit.first==='skip')assert(m.bonusHops>=habit.bonus);
        }
      }
      if(seq.includes('bask')||seq.includes('doze'))assert(peakRoll>2.5);
      if(seq.includes('look'))assert(gmin<-.36&&gmax>.36);
      sequences.add(seq.join('/'));rounds++;
    }
    m.secondsSwimming=+m.secondsSwimming.toFixed(2);
    m.secondsAsleep=+m.secondsAsleep.toFixed(2);
  }
  assert(sequences.size>5&&distances.size>98&&maxWander>1.7);
  Object.assign(report,{rounds,stops,locations:distances.size,minimumFloor,maxWander,sequences:sequences.size});
  pass('60 autonomous trips across all species with varied dry landings, head turns, rolls and eventual swimming');
  const spotted=stats['spotted-seal'],northern=stats['northern-elephant-seal'];
  assert(northern.secondsAsleep>35&&stats['hawaiian-monk-seal'].secondsAsleep>6);
  assert(spotted.shoreHops>2*northern.shoreHops&&spotted.bonusHops%3===0);
  assert(stats['ribbon-seal'].shoreHops>2*northern.shoreHops);
  for(const swimmer of ['ringed-seal','southern-elephant-seal']){
    assert.equal(stats[swimmer].dives,6);
    assert(stats[swimmer].secondsSwimming>1.65*stats['harbor-seal'].secondsSwimming);
  }
  pass('Distinct time budgets for resting, hopping and swimming, including extra hops and dives');
  const examples={roam:'harbor',look:'harbor',bask:'harbor',doze:'hawaiian-monk',snooze:'northern-elephant',skip:'spotted'};
  for(const [interrupt,kind] of Object.entries(examples)){
    const id=kind+'-seal',tick=()=>journey.advance(.05,'clear',sites[id]);
    journey.select(id);
    for(let i=0;i<890;i++){
      const q=tick();
      if(q.phase===interrupt&&(q.spring>.45||q.bask>.9||q.look>.9||q.dream>.9))break;
    }
    assert.equal(journey.pose.phase,interrupt);
    const before=pos(journey.pose);
    ctx.document.querySelector=()=>true;
    for(let i=0;i<24;i++)assert(distance(before,pos(tick()))<1e-9);
    ctx.document.querySelector=()=>null;
    button.onclick();
    let prev=before;
    for(let i=0;i<18&&journey.pose.phase!=='hopOut';i++){
      const move=pos(tick());assert(distance(prev,move)<.28);
      prev=move;
    }
    assert.equal(journey.pose.phase,'hopOut');
    assert.equal(journey.pose.roll,0);
    journey.select('ringed-seal');tick();
  }
  pass('Manual swim during a hop, a pause, a bonus hop, either nap or a belly roll leaves the current spot without teleporting');
  for(const reason of ['pet','nap','quiet']){
    journey.select('harbor-seal');
    for(let i=0;i<890;i++)if(tick().bask>.96)break;
    assert.equal(journey.pose.phase,'bask');
    ctx.resting=reason==='nap';
    ctx.quietMotion=()=>reason==='quiet';
    ctx.motion.lastPet=reason==='pet'?30000:0;
    for(let i=0;i<190;i++)tick();
    assert.equal(journey.pose.phase,'idle');
    assert.equal(journey.pose.roll,0);
    ctx.resting=false;ctx.quietMotion=()=>false;ctx.motion.lastPet=0;
    journey.select('ringed-seal');tick();
  }
  pass('Petting, sleeping or changing the reduced motion setting ends basking upright');
}catch(err){report.errors.push(err.message);throw err;}
finally{fs.writeFileSync(path.join(__dirname,'evidence','locomotion.json'),JSON.stringify(report,null,2));}
