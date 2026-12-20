// Run with Node + Playwright + Chrome, using a temporary browser profile.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const uri = 'https://sealo.test/game';
const body = fs.readFileSync(path.resolve(__dirname,'..',process.argv[2]||'index.html'));
const dir = path.join(__dirname,'evidence');
fs.mkdirSync(dir,{recursive:true});
const log = {checks:[],errors:[]};
const key='sealo.pet.v1';
const state=async p=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
const snap=(p,name,fullPage=false)=>p.screenshot({path:path.join(dir,name+'.png'),fullPage});
function pass(name) { console.log('PASS',name); log.checks.push(name); }
async function context(browser, options={}) {
  const c=await browser.newContext({locale:'zh-CN',viewport:{width:1366,height:768},...options});
  await c.route('**/*',r=>r.request().url()===uri ? r.fulfill({body,contentType:'text/html; charset=utf-8'}) : r.abort());
  c.on('page',p=>p.on('pageerror', e=>log.errors.push(e.message)));
  return c;
}
async function launch(c,gl=false) {
  const p=await c.newPage();
  p.setDefaultTimeout(6000);
  if(!gl) await p.addInitScript(()=>{
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(k,...args) {
      return k.includes('webgl') ? null : get.call(this,k,...args);
    };
  });
  await p.goto(uri);
  await p.locator('#loading').waitFor({state:'detached',timeout:30000});
  return p;
}
async function days(browser) {
  const c=await context(browser,{viewport:{width:360,height:800},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  const p=await launch(c);
  await p.click('[data-detail-action=compare]');
  await p.selectOption('[data-side="1"]','northern-elephant-seal');
  assert.equal(await p.locator('.compare-row').count(),7);
  assert.equal(await p.locator('.compare-seal i').last().textContent(),'Mirounga angustirostris');
  await snap(p,'compare');
  await p.locator('#journalClose').click();
  pass('two-species comparison');
  await p.click('#powerBtn');
  await p.click('#soundBtn');
  const ids=['ringed-seal','ribbon-seal','northern-elephant-seal'];
  const base=Date.UTC(2026,5,8,12);
  for(let n=0;n<3;n++) {
    const tick=base+n*86400000;
    await p.clock.setFixedTime(new Date(tick));
    await p.reload();
    await p.locator('#loading').waitFor({state:'detached'});
    const id=ids[await p.evaluate(()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000%3;})];
    await p.click('#dailyBtn');
    if(n===0) await snap(p,'quiz');
    await p.click('[data-answer="'+ids.find(s=>s!==id)+'"]');
    assert(await p.isVisible('#journal .tried'));
    await p.click('[data-answer="'+id+'"]');
    await p.waitForSelector('#confirmReading:visible');
    assert.equal(await p.getAttribute('[data-lib-pet]','data-lib-pet'),id);
    if(!n) {
      await p.click('#bookmark');
      await snap(p,'clue');
      await p.click('#libraryClose');
      await p.reload();
      await p.click('#dailyBtn');
      assert.equal(await p.getAttribute('#bookmark','aria-pressed'),'true');
      assert.equal(await p.getAttribute('#powerBtn','aria-pressed'),'true');
      pass('resume task with bookmark and power preference');
    }
    await p.click('#confirmReading');
    assert.equal(await p.getAttribute('.species-card.active','data-species'),id);
    await p.click('[data-action="pet"]');
    await p.waitForFunction(n=>document.querySelector('#noteCount').textContent===String(n+1),n);
    await p.waitForTimeout(240);
    await p.click('[data-action="pet"]');
    await p.click('#dailyBtn');
    assert.equal(await p.locator('#journal .field-notes').first().locator('.field-card').count(),n+1);
    await p.click('#journalClose');
    assert.equal(Object.keys((await state(p)).notes).length,n+1);
    pass('daily observation and single reward '+id);
  }
  await p.click('#journalBtn');
  await snap(p,'notes');
  const [download] = await Promise.all([p.waitForEvent('download'),p.click('[data-export]')]);
  const file=await download.path();
  assert.equal(Object.keys(JSON.parse(fs.readFileSync(file,'utf8')).notes).length,3);
  const alt=await context(browser);
  const a=await launch(alt);
  await a.click('#journalBtn');
  await a.setInputFiles('#loadCollection', file);
  await a.waitForFunction(()=>document.querySelector('#noteCount').textContent==='3');
  assert.equal((await state(a)).bookmarks.length,1);
  await a.setInputFiles('#loadCollection',{name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{}')});
  await a.waitForFunction(()=>document.querySelector('#backupResult').textContent.includes('有效'));
  assert.equal(Object.keys((await state(a)).notes).length,3);
  pass('export and merge collection, reject malformed data');
  await alt.close();
  await p.click('#journalClose');
  await p.click('[data-action=feed]');
  assert.equal(await p.locator('.fx-fish').count(),0);
  assert.equal(await p.textContent('#fullValue'),'80');
  pass('reduced motion feeding');
  await p.click('#napBtn');
  await p.waitForFunction(()=>document.querySelector('#energyValue').textContent==='100',null,{timeout:15000});
  await p.waitForSelector('#napBtn[aria-pressed="false"]');
  pass('nap restores energy');
  await c.close();
}
async function storage(browser) {
  const c=await context(browser);
  const a=await launch(c);
  await a.evaluate(k=>localStorage.setItem(k,JSON.stringify({speciesId:'harp-seal',sound:false,lang:'en',expression:'wink',collected:['harp-seal','fake','harp-seal'],libraryRead:['harp-seal'],stats:{full:30,energy:52,mood:60}})),key);
  await a.reload();
  const b=await launch(c);
  assert.equal(await b.textContent('#foundCount'),'1');
  assert.equal(await b.getAttribute('#soundBtn','aria-pressed'),'false');
  assert.equal(await b.getAttribute('[data-expr=wink]','aria-pressed'),'true');
  pass('old v1 storage and validation');
  const picks=['harbor-seal','spotted-seal','ross-seal','hooded-seal','ringed-seal','ribbon-seal'];
  for(let i=0;i<picks.length;i+=2) {
    await Promise.all([a,b].map((p,j)=>p.evaluate(id=>document.querySelector('[data-species="'+id+'"]').click(),picks[i+j])));
  }
  for(const p of [a,b]) {
    await p.waitForFunction(()=>document.querySelector('#foundCount').textContent==='7');
    assert.equal((await state(p)).collected.length,7);
  }
  pass('simultaneous updates in two isolated game tabs');
  await a.click('#libraryBtn');
  await a.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).libraryRead.length>=2,key);
  await b.click('#soundBtn');
  await b.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).sound,key);
  await a.reload();
  assert.equal((await state(a)).libraryRead.length,2);
  pass('same-file tab sync preserves read history');
  await c.close();
  const blocked=await context(browser);
  await blocked.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('storage blocked');}}));
  const p=await launch(blocked);
  assert(await p.isVisible('#storageNotice'));
  await p.click('[data-species="spotted-seal"]');
  assert.equal(await p.textContent('#foundCount'),'2');
  pass('storage blocked falls back to session');
  await blocked.close();
}
async function saves(browser) {
  const c=await context(browser,{locale:'zh-TW'});
  const p=await launch(c);
  const old={speciesId:'ribbon-seal',expression:'blush',sound:false,lang:'zh-Hant',follow:false,lowPower:true,
    collected:['harbor-seal','ribbon-seal'],libraryLast:'harbor-seal',libraryRead:['harbor-seal'],bookmarks:['harbor-seal'],
    stats:{mood:57,energy:84,full:71},notes:{'2026-02-15':'ribbon-seal'},observation:{date:'2026-02-19',step:2},
    echo:{wins:{'ribbon-seal':'2026-02-16'},songs:{'ribbon-seal':'2010'},aurora:false,skyChosen:true}};
  await p.evaluate(([k,v])=>localStorage.setItem(k,JSON.stringify(v)),[key,old]);
  await p.reload();
  await p.waitForSelector('#loading',{state:'detached'});
  assert(await p.isVisible('.pet-column .aurora .polar-lights'));
  assert(!await p.isVisible('#echoDialog'));
  assert.deepEqual(await state(p),old);
  assert.equal(await p.textContent('#petName'),'緞帶');
  assert.equal(await p.textContent('#moodValue'),'57');
  assert.equal(await p.locator('#echoDialog,#echoBtn,#echoLaunch,#echoInvite').count(),0);
  assert(!await p.isVisible('#swimBtn'));
  await p.click('#habitatBtn');
  const saved=await state(p);
  for(const k of Object.keys(old)) if(k!=='echo') assert.deepEqual(saved[k],old[k]);
  for(const k of Object.keys(old.echo)) assert.deepEqual(saved.echo[k],old.echo[k]);
  pass('old daytime save opens with aurora, preserving all saved fields and Echo songs');
  await p.click('#journalBtn');
  const [backup]=await Promise.all([p.waitForEvent('download'),p.click('[data-full]')]);
  const filename=await backup.path();
  const full=JSON.parse(fs.readFileSync(filename,'utf8'));
  assert.equal(full.format,'sealo.save.1');
  // Changing weather doesn't write to localStorage. The old partial save
  // only receives missing v1 defaults when exported or next committed.
  assert.deepEqual(saved,old);
  assert.deepEqual(full.state,{...saved,lastTick:0,echo:{...saved.echo,invited:''}});
  await snap(p,'full-save');
  await p.click('#journalClose');
  await p.click('[data-species=spotted-seal]');
  await p.click('#soundBtn');
  await p.click('#journalBtn');
  const newer=await state(p);
  await p.setInputFiles('#loadSave',{name:'incomplete.json',mimeType:'application/json',buffer:Buffer.from('{"format":"sealo.collection.1"}')});
  await p.waitForFunction(()=>document.querySelector('#backupResult').textContent.includes('完整'));
  assert.deepEqual(await state(p),newer);
  p.once('dialog',d=>d.dismiss());
  await p.setInputFiles('#loadSave',filename);
  await p.waitForTimeout(150);
  assert.deepEqual(await state(p),newer);
  pass('export full game, reject partial data and cancel restore without any changes');
  p.once('dialog',d=>d.accept());
  const [before]=await Promise.all([p.waitForEvent('download'),p.setInputFiles('#loadSave',filename)]);
  assert.deepEqual(JSON.parse(fs.readFileSync(await before.path(),'utf8')).state,newer);
  await p.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).speciesId==='ribbon-seal',key);
  const result=await state(p);
  assert(result.collected.includes('spotted-seal'));
  for(const k of Object.keys(full.state)) if(k!=='collected') assert.deepEqual(result[k],full.state[k]);
  assert.equal(await p.textContent('#petName'),'緞帶');
  assert.equal(await p.getAttribute('#soundBtn','aria-pressed'),'false');
  pass('pre-restore download, original stats, preferences, quest and merged new discoveries');
  const alt=await context(browser,{locale:'zh-TW'});
  const a=await launch(alt);
  await a.click('[data-species=spotted-seal]');
  await a.click('#journalBtn');
  const local=await state(a);
  await a.setInputFiles('#loadCollection',filename);
  await a.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).echo.songs['ribbon-seal']==='2010',key);
  const merged=await state(a);
  assert.deepEqual(merged.stats,local.stats);
  assert.equal(merged.speciesId,local.speciesId);
  assert.equal(merged.sound,local.sound);
  assert(merged.collected.includes('ribbon-seal'));
  pass('merge only the collection from a full backup without replacing pet or settings');
  a.once('dialog',d=>d.accept());
  await Promise.all([a.waitForEvent('download'),a.setInputFiles('#loadSave',{
    name:'SEALO-index-backup.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(old))
  })]);
  await a.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).speciesId==='ribbon-seal',key);
  const recovered=await state(a);
  assert.deepEqual(recovered.stats,old.stats);
  assert.deepEqual(recovered.observation,old.observation);
  assert.deepEqual(recovered.echo.songs,old.echo.songs);
  assert.equal(recovered.sound,old.sound);
  assert(recovered.collected.includes('spotted-seal'));
  pass('recover raw sealo.pet.v1 from a former entry in a separate profile');
  await alt.close();
  await c.close();
}
async function windows(browser) {
  const c=await context(browser);
  const p=await launch(c,true);
  assert(await p.isVisible('#sealCanvas'));
  await snap(p,'home',true);
  for(let i=0;i<3;i++) {
    await p.evaluate(()=>{window.lossExt=document.querySelector('canvas').getContext('webgl').getExtension('WEBGL_lose_context');window.lossExt.loseContext();});
    await p.waitForSelector('#fallbackSeal:visible',{timeout:20000});
    if(!i) await p.click('[data-species="spotted-seal"]');
    assert(!(await p.innerText('.stage-badges')).includes('3D'));
    await p.evaluate(()=>window.lossExt.restoreContext());
    await p.waitForSelector('#sealCanvas:visible',{timeout:20000});
    assert.equal(await p.textContent('#petSpecies'),'斑海豹');
  }
  pass('three WebGL losses and recoveries with preserved pet');
  assert(await p.isVisible('#pipBtn'));
  await p.click('#pipBtn');
  await p.waitForSelector('#pipPlaceholder:visible',{timeout:10000});
  const view=()=>p.evaluate(()=>documentPictureInPicture.window.document.querySelector('canvas').getBoundingClientRect().width);
  await p.waitForFunction(()=>documentPictureInPicture.window?.document.querySelector('.action-btn'));
  await p.waitForFunction(()=>documentPictureInPicture.window?.document.styleSheets.length>0);
  assert(await view()>0);
  const popup=c.pages().find(other=>other!==p);
  if(popup) {
    await popup.setViewportSize({width:420,height:475});
    await popup.waitForTimeout(550);
    assert(await popup.isVisible('canvas'));
    await snap(popup,'popout');
  }
  await p.evaluate(()=>documentPictureInPicture.window.document.querySelector('[data-action="pet"]').click());
  await p.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).stats.mood>82,key);
  await p.click('#bringBack');
  await p.waitForSelector('.pet-column canvas:visible');
  await p.click('#pipBtn');
  await p.waitForSelector('#pipPlaceholder:visible');
  await p.evaluate(()=>documentPictureInPicture.window.close());
  await p.waitForSelector('.pet-column canvas:visible');
  await p.click('#journalBtn');
  await p.click('#journalClose');
  await p.setViewportSize({width:390,height:844});
  await p.waitForTimeout(1000);
  await snap(p,'phone',true);
  pass('floating window interaction and two ways to restore');
  await c.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true,chromiumSandbox:true});
  try {
    for(const fn of [saves,storage,days,windows]) {
      try {await fn(browser);} catch(e){console.error(e);log.errors.push(String(e));}
    }
  } finally {
    await browser.close();
    console.log(log);
    fs.writeFileSync(path.join(dir,'features.json'),JSON.stringify(log,null,2));
    if(log.errors.length) process.exitCode=1;
  }
})();
