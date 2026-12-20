// End-to-end scene checks. Inspect the actual draw calls in an offline,
// disposable browser and read transformed coordinates from the linked programs.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const file=path.resolve(__dirname,'../index.html'),out=path.join(__dirname,'evidence');
const report={checks:[],errors:[],sha256:{'index.html':require('node:crypto').createHash('sha256').update(fs.readFileSync(file)).digest('hex')}};
const pass=m=>{report.checks.push(m);console.log('PASS',m)};
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,chromiumSandbox:true});
 try{
  const c=await browser.newContext({offline:true,locale:'zh-TW',viewport:{width:1366,height:830},serviceWorkers:'block'});
  const p=await c.newPage();
  p.on('pageerror',e=>report.errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')report.errors.push(m.text())});
  await p.addInitScript(()=>{
    const counters=window.measure={mesh:0,mirror:0,spray:0,trail:0,frames:[],phase:'',path:[],moves:[],contact:[],air:[],shore:[]};
    const draw=WebGLRenderingContext.prototype.drawArrays;
    WebGLRenderingContext.prototype.drawArrays=function(...args){
      const stage=document.querySelector('#stage'),scene=stage.dataset.travel;
      const program=this.getParameter(this.CURRENT_PROGRAM);
      if(this.getParameter(this.FRAMEBUFFER_BINDING)){
        counters.mirror++;
      }else if(this.getUniformLocation(program,'uFur')){
        const read=name=>this.getUniform(program,this.getUniformLocation(program,name));
        const v=Array.from(read('animal'));
        counters.frames.push(performance.now());
        counters.path.push([scene,...v]);
        const {gait,air}=stage.dataset;
        if(scene==='hopOut'||scene==='hopBack'){
          counters.contact.push({scene,gait,v,squash:read('uSquash'),flipper:read('uWaveS')});
        }
        if(['roam','bask','look'].includes(scene)){
          counters.shore.push({scene,gait,v,head:read('uHeadYS'),up:read('frame')[4],
            roll:read('basking'),disabled:document.querySelector('#swimBtn').disabled});
        }
        if(scene==='swim'){
          counters.air.push({air,y:v[1],up:read('frame')[7],head:read('uHeadBob'),chest:read('uBreath')});
        }
        counters.camera=Array.from(read('camF'));
        if(counters.phase!==scene){counters.moves.push(scene);counters.phase=scene;}
      }else if(args[0]===this.POINTS){
        counters.spray=Math.max(counters.spray,args[2]);
      }else if(args[2]>1000)counters.mesh=args[2];
      return draw.apply(this,args);
    };
    const indexed=WebGLRenderingContext.prototype.drawElements;
    WebGLRenderingContext.prototype.drawElements=function(...args){
      const program=this.getParameter(this.CURRENT_PROGRAM);
      const wake=this.getUniformLocation(program,'wake[0]');
      if(wake){
        counters.trail=this.getUniform(program,wake)[2];
        counters.sea=args[1];
      }
      return indexed.apply(this,args);
    };
  });
  const stage=p.locator('#stage');
  const wait=phase=>p.waitForFunction(v=>window.measure.phase===v,phase,{timeout:35000});
  const waitAir=phase=>p.waitForFunction(v=>window.measure.air.at(-1)?.air===v,phase,{timeout:25000});
  const shot=n=>stage.screenshot({path:path.join(out,'swim-'+n+'.png')});
  const data=()=>p.evaluate(()=>window.measure);
  await p.goto(pathToFileURL(file).href);
  await wait('idle');await p.waitForSelector('#loading',{state:'detached'});
  assert.equal(await p.locator('#echoDialog,#echoLaunch,#echoBtn,#echoInvite').count(),0);
  const init=await data();
  assert(init.mirror && init.mesh>5000 && init.sea>5000);
  assert(!await p.isVisible('.terrain'));
  pass('Single WebGL stage renders land, water and reflected geometry with no game overlay');
  // No input before the first excursion.
  const shotFlight=async name=>{
    await p.waitForFunction(()=>document.querySelector('#stage').dataset.gait==='flight');
    await p.waitForTimeout(95);await shot(name);
  };
  await wait('roam');await shotFlight('exploring');
  for(let i=0;i<2;i++){
    await p.waitForFunction(()=>['look','bask'].includes(measure.phase));
    const kind=await p.evaluate(()=>measure.phase);
    await p.waitForTimeout(1150);await shot(kind);
    if(!i)await wait('roam');
  }
  await p.waitForFunction(()=>measure.phase==='hopOut',null,{timeout:62000});
  const beach=await data(),looks=beach.shore.filter(q=>q.scene==='look').map(q=>q.head);
  assert.equal(beach.moves[1],'roam');
  assert(beach.moves.filter(v=>v==='roam').length>=2);
  assert(Math.max(...looks)>.36&&Math.min(...looks)<-.36);
  assert(beach.shore.some(q=>q.roll>.97&&q.up<-.8));
  assert(beach.shore.every(q=>!q.disabled));
  pass('Free roaming, raised head scanning both sides and a belly-up rest before a voluntary swim');
  await shotFlight('hop');
  await wait('leap');await p.waitForTimeout(230);await shot('leap');
  await wait('swim');await p.waitForTimeout(195);await shot('impact');
  await p.waitForTimeout(870);await shot('swim');
  await waitAir('under');await p.waitForTimeout(290);await shot('under');
  await waitAir('breath');await p.waitForTimeout(690);await shot('breath');
  const swimming=await data();
  assert(swimming.spray>20 && swimming.trail>0);
  assert(swimming.path.some(([s,x,y,z])=>s==='swim'&&Math.hypot(x,z)>3.5&&y<-.85));
  const airChanges=swimming.air.map(v=>v.air).filter((v,i,a)=>v!==a[i-1]);
  assert.deepEqual(airChanges.slice(0,5),['surface','diving','under','rising','breath']);
  assert(swimming.air.some(v=>v.air==='under'&&v.y<-.9));
  assert(swimming.air.some(v=>v.air==='breath'&&v.head>.131&&v.chest>1.04&&v.up>.045));
  pass('Submerged centre, raised snout and expanded chest during a full breath');
  assert(swimming.path.some(([s,x,y])=>s==='leap'&&x>1&&y>1.02));
  pass('Unprompted hops, airborne arc, submerged body, impact droplets and trailing wake');
  await wait('return');await wait('hopBack');await shotFlight('land');
  await wait('idle');
  const end=await data();
  assert.deepEqual(end.moves.slice(-6),['hopOut','leap','swim','return','hopBack','idle']);
  assert(end.path.every(row=>row.slice(1).every(Number.isFinite)));
  assert(Math.abs(init.path[0][1]-end.path.at(-1)[1])<.02);
  for(const phase of ['hopOut','hopBack']){
    let jumps=0,ground=null,slip=0,airborne=false,squash=0,stretch=0,apex=0,flipper=0;
    for(const sample of end.contact.filter(e=>e.scene===phase)){
      const [x,y,z]=sample.v;
      if(sample.gait==='flight'){
        if(!airborne)jumps++;
        airborne=true;ground=null;
        apex=Math.max(apex,y);
        stretch=Math.min(stretch,sample.squash);
        flipper=Math.max(flipper,sample.flipper);
      }else{
        airborne=false;
        if(!ground)ground=[x,z];
        slip=Math.max(slip,Math.hypot(x-ground[0],z-ground[1]));
        if(sample.gait==='land')squash=Math.max(squash,sample.squash);
      }
    }
    report[phase]={jumps,slip,apex,squash,stretch,flipper};
    if(phase==='hopOut')assert(jumps>=1&&jumps<=6);else assert.equal(jumps,4);
    assert(slip<.001&&apex>.79&&squash>.09&&stretch<-.032&&flipper>.77,JSON.stringify(report[phase]));
  }
  pass('Hops in both directions show lift, spread flippers, squash at impact and no ground drift');
  const times=end.frames.slice(1).map((v,i)=>v-end.frames[i]).sort((a,b)=>a-b);
  report.frameMs={median:times[Math.floor(times.length*.5)],p95:times[Math.floor(times.length*.95)],samples:times.length};
  pass('Seal comes ashore and returns to the same resting spot automatically');
  const bounds=await stage.boundingBox(),x=bounds.x+bounds.width/2,y=bounds.y+bounds.height/2;
  const drag=async dy=>{await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x,y+dy,{steps:5});await p.mouse.up();await p.waitForTimeout(830)};
  await drag(175);await shot('high');
  assert((await data()).camera[1]<-.52);
  await drag(-175);await shot('low');
  assert((await data()).camera[1]>-.12);
  assert.equal(await p.locator('.terrain').evaluate(el=>el.style.transform),'');
  await p.mouse.dblclick(x,y);await p.waitForTimeout(730);
  assert(Math.abs((await data()).camera[1]-init.camera[1])<.035);
  pass('High and low camera rotations change real rays and reset without moving a picture');

  const choose=id=>p.evaluate(id=>document.querySelector('[data-species="'+id+'-seal"]').click(),id);
  await choose('hawaiian-monk');
  await wait('roam');
  await p.waitForFunction(()=>document.querySelector('#stage').dataset.gait==='flight');
  await p.click('#swimBtn');await wait('swim');await p.waitForTimeout(221);await shot('pacific-impact');
  await waitAir('breath');await p.waitForTimeout(790);await shot('pacific');
  await p.click('#swimBtn');
  await wait('return');await wait('hopBack');
  await choose('ringed');await wait('idle');
  await p.waitForTimeout(385);
  assert.equal((await data()).trail,-100);
  pass('Manual swim, return button and clean trail after changing species');
  await p.setViewportSize({width:390,height:844});
  await p.emulateMedia({reducedMotion:'reduce'});
  await choose('harbor');await p.waitForTimeout(440);await shot('phone');
  await p.click('#swimBtn');await wait('swim');await waitAir('under');await p.waitForTimeout(230);await shot('phone-swimming');
  await choose('baikal');await wait('idle');
  await p.click('#napBtn');await p.waitForTimeout(11800);
  assert.equal((await data()).phase,'idle');
  await p.click('#napBtn');
  assert.equal(await p.locator('#sealCanvas').evaluate(el=>el.getContext('webgl').getError()),0);
  pass('Phone layout, explicit reduced-motion swim, rest and species switch with no GL errors');
  assert.deepEqual(report.errors,[]);
 }catch(e){report.errors.push(e.message);throw e}
 finally{await browser.close();fs.writeFileSync(path.join(out,'swim.json'),JSON.stringify(report,null,2));}
})().catch(e=>{console.error(e);process.exitCode=1});

