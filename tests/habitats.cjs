// Run from the repository root with Playwright and Chrome. No live profile or external site.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const uri='https://sealo.test/habitats',body=fs.readFileSync(path.join(__dirname,'../index.html'));
const out=path.join(__dirname,'evidence'),errors=[],checks=[];
function pass(label){checks.push(label);console.log('PASS',label)}
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,chromiumSandbox:true});
 try{
  const ctx=await browser.newContext({locale:'zh-TW',viewport:{width:1366,height:830},serviceWorkers:'block'});
  await ctx.route('**/*',route=>route.request().url()===uri?route.fulfill({body,contentType:'text/html;charset=utf-8'}):route.abort());
  const p=await ctx.newPage();p.setDefaultTimeout(16000);
  p.on('pageerror',e=>{console.error(e.message);errors.push(e.message)});
  const stage=p.locator('#stage');
  const wait=async id=>{
    await p.waitForFunction(id=>{
      const stage=document.querySelector('#stage'), img=stage.querySelector('.shore');
      if(stage.hasAttribute('data-scene3d')){
        const [sp,night,weather]=(stage.dataset.world||'').split('/');
        return sp===id && String(stage.classList.contains('night'))===night && stage.dataset.weather===weather;
      }
      const [species,w,night,weather]=(stage.dataset.landscape||'').split('/');
      return species===id && img.complete && img.naturalWidth>0 && img.dataset.scene===id && stage.dataset.weather===weather
        && String(stage.classList.contains('night'))===night && w>0;
    },id);
    if(await p.isVisible('.shore'))await p.locator('.shore').evaluate(el=>el.decode());
  };
  const shot=async name=>stage.screenshot({path:path.join(out,'habitat-'+name+'.png')});
  const choose=async id=>{
    await p.evaluate(v=>document.querySelector('[data-species="'+v+'"]').click(),id);
    await wait(id);
  };
  const boot=async()=>{await p.goto(uri);await p.waitForSelector('#loading',{state:'detached',timeout:30000});};
  await boot();await wait('harbor-seal');
  assert(await p.isVisible('#sealCanvas'));
  const bounds=await stage.boundingBox();
  const cx=bounds.x+bounds.width*.5,cy=bounds.y+bounds.height*.5;
  await p.mouse.move(cx,cy);await p.mouse.down();
  await p.mouse.move(cx+120,cy+40,{steps:4});await p.mouse.up();
  await p.waitForTimeout(550);
  await shot('angle');
  assert.equal(await p.locator('.terrain:visible').count(),0);
  await p.mouse.dblclick(cx,cy);await p.waitForTimeout(600);
  await p.mouse.move(1,1);
  pass('Orbit uses only WebGL and the flat illustration stays hidden');
  const ids=await p.locator('[data-species]').evaluateAll(cards=>cards.map(b=>b.dataset.species));
  assert.equal(ids.length,20);
  const thumbnails=[],reliefs=new Set();
  for(const id of ids){
    if(id!==ids[0])await choose(id);
    await p.waitForTimeout(980);
    assert.equal(await p.locator('#stage.historic').count(),id==='caribbean-monk-seal'?1:0);
    reliefs.add(await stage.getAttribute('data-relief'));
    assert(await p.textContent('#habitatPlace'));
    assert((await p.getAttribute('#habitatBtn','title')).includes('模擬天氣'));
    assert.equal(await p.locator('.leaving,.terrain:visible').count(),0);
    assert.equal(await p.locator('#sealCanvas').evaluate(el=>el.getContext('webgl').getError()),0);
    const short=id.replace(/-seal$/,'');
    const preview=['harbor','hawaiian-monk','mediterranean-monk','baikal','weddell','grey','saimaa-ringed','southern-elephant'].includes(short);
    const image=await stage.screenshot(preview?{path:path.join(out,'habitat-'+short+'.png')}:{});
    thumbnails.push('<img width="352" src="data:image/png;base64,'+image.toString('base64')+'">');
  }
  assert.equal(reliefs.size,20);
  const sheet=await ctx.newPage();
  await sheet.setViewportSize({width:1408,height:924});
  await sheet.setContent('<body style="margin:0;display:grid;grid-template-columns:repeat(4,352px)">'+thumbnails.join(''));
  await sheet.screenshot({path:path.join(out,'habitat-all.png'),fullPage:true});await sheet.close();
  pass('20 different three-dimensional shorelines in WebGL, one marked historical');
  await choose('harbor-seal');
  const readChoices=()=>p.evaluate(()=>{
    const {speciesId,collected,stats,echo,lang}=JSON.parse(localStorage.getItem('sealo.pet.v1'));
    return {speciesId,collected,stats,echo,lang};
  });
  const saved=await readChoices();
  await p.click('#habitatBtn');await wait('harbor-seal');
  await p.click('#auroraBtn');await wait('harbor-seal');
  assert.equal(await stage.getAttribute('data-weather'),'mist');
  assert.deepEqual(await readChoices(),saved);
  await shot('day');
  await p.click('#habitatBtn');await wait('harbor-seal');
  assert(await p.locator('.weather-field i').count()>20);
  await p.click('#powerBtn');
  assert(await p.evaluate(()=>document.querySelector('.weather-field').getAnimations({subtree:true}).every(a=>a.playState!=='running')));
  await p.click('#powerBtn');
  await p.click('#habitatBtn');await wait('harbor-seal');
  await p.click('#habitatBtn');await wait('harbor-seal');
  pass('Weather and sky leave old game data alone. Low power mode stops falling rain');

  assert.equal(await p.locator('#echoDialog,#echoLaunch,#echoBtn,#echoInvite').count(),0);
  await choose('hawaiian-monk-seal');
  assert.equal(await p.locator('.aurora').count(),0);
  await p.click('#auroraBtn');await wait('hawaiian-monk-seal');
  assert(await p.isVisible('.night[data-scene3d] #sealCanvas'));
  assert(!await p.isVisible('.polar-lights'));
  await choose('harbor-seal');
  assert.equal(await stage.getAttribute('data-weather'),'mist');
  assert.equal(await p.getAttribute('#auroraBtn','aria-pressed'),'false');
  pass('Removed old game. Per-species session choices and moonlight are independent');
  await p.addInitScript(()=>{
    const get=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(k,...args){return k.includes('webgl')?null:get.call(this,k,...args)};
  });
  await p.emulateMedia({reducedMotion:'reduce'});
  await p.setViewportSize({width:390,height:844});await boot();
  assert(await p.isVisible('#fallbackSeal'));
  assert.equal(await p.locator('#fallbackIce').count(),0);
  assert(!await p.isVisible('.fallback-note'));
  for(const id of ids){
    await choose(id);
    const conditions=new Set();
    const day=await p.getAttribute('#auroraBtn','aria-pressed');
    for(let i=0;i<3;i++){
      const weather=await stage.getAttribute('data-weather');
      conditions.add(weather);
      if(id.includes('monk'))assert(!['snow','drift'].includes(weather));
      if(i===0 && ['hawaiian-monk-seal','ringed-seal'].includes(id))await shot('phone-'+id);
      await p.click('#habitatBtn');await wait(id);
    }
    assert.equal(conditions.size,3);
    await p.click('#auroraBtn');await wait(id);
    assert.notEqual(await p.getAttribute('#auroraBtn','aria-pressed'),day);
    assert(await p.evaluate(()=>document.querySelector('.stage-sky').getAnimations({subtree:true}).every(a=>a.playState!=='running')));
  }
  pass('60 regional weather combinations, 20 day/night switches, no moving weather with reduced motion in illustrated mode');
  await p.setViewportSize({width:320,height:694});
  for(const lang of ['en','ja','zh-Hans','zh-Hant']){
    await p.selectOption('#langSelect',lang);
    await choose('caribbean-monk-seal');
    const label=await p.getAttribute('#habitatBtn','aria-label');
    assert(label && !label.includes('undefined'));
    assert(await p.evaluate(()=>{
      const place=document.querySelector('#habitatBtn').getBoundingClientRect(),stage=document.querySelector('#stage').getBoundingClientRect();
      const tricks=document.querySelector('.trick-buttons').getBoundingClientRect();
      return place.left>=stage.left && place.right<tricks.left && place.bottom<stage.bottom && document.body.scrollWidth<=innerWidth;
    }));
  }
  await shot('small');
  pass('Four locales at 320 px with separate weather and trick controls');
  assert.deepEqual(errors,[]);
 }catch(e){errors.push(e.message);throw e}
 finally{await browser.close();fs.writeFileSync(path.join(out,'habitats.json'),JSON.stringify({checks,errors},null,2));}
})().catch(e=>{console.error(e);process.exitCode=1});

