// 用法：node check.cjs <SEALO 專案目錄> [結果目錄]。需安裝 playwright 及 Chrome。
// 只讀取指定目錄的三個前端檔案。隔離的測試環境會攔截所有網站請求。
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const root = path.resolve(process.argv[2] || '.');
const output = path.resolve(process.argv[3] || 'sealo-check');
const files = ['page.tpl', 'style.css', 'script.js'];
const assets = Object.fromEntries(files.map(name => [name, fs.readFileSync(path.join(root, name))]));
const url = 'https://sealo.test/';
const report = { sha256: {}, errors: [], checks: [], measurements: {} };
for (const name of files) report.sha256[name] = require('node:crypto').createHash('sha256').update(assets[name]).digest('hex');
fs.mkdirSync(output, { recursive: true });
function check(name, pass, observed) {
  report.checks.push({ name, pass: Boolean(pass), observed });
  console.log(pass ? 'PASS' : 'CHECK', name, JSON.stringify(observed));
}
const save = page => page.evaluate(() => JSON.parse(localStorage.getItem('sealo.pet.v1')));
const shot = (page, name, fullPage = false) => page.screenshot({ path: path.join(output, name + '.png'), fullPage, timeout: 25000 });
const seen = page => page.locator('.stage-badges').innerText();
const stats = page => page.locator('.vital b').allTextContents();
async function context(browser, webgl = false, mobile = false) {
  const ctx = await browser.newContext({
    locale: 'zh-TW', viewport: mobile ? {width:390,height:844} : {width:1366,height:768},
    isMobile: mobile, hasTouch: mobile, serviceWorkers: 'block'
  });
  await ctx.route('**/*', route => {
    const target = route.request().url();
    const name = files.find(f => url + f === target);
    if (!name) return route.abort();
    const type = { 'page.tpl':'text/html', 'style.css':'text/css', 'script.js':'text/javascript' }[name];
    return route.fulfill({ body: assets[name], contentType: type + '; charset=utf-8' });
  });
  ctx.on('page', p => p.on('pageerror', e => report.errors.push(e.message)));
  if (!webgl) await ctx.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(type, ...args) {
      return type.includes('webgl') ? null : original.call(this,type,...args);
    };
  });
  return ctx;
}
async function open(ctx) {
  const p = await ctx.newPage();
  p.setDefaultTimeout(10000);
  await p.goto(url + 'page.tpl');
  await p.waitForSelector('.species-card');
  return p;
}
async function graphics(browser) {
  const ctx = await context(browser, true);
  const p = await open(ctx);
  await p.locator('#loading').waitFor({state:'detached',timeout:30000});
  const info = await p.evaluate(() => {
    const gl = document.querySelector('canvas').getContext('webgl');
    return {program: !!gl?.getParameter(gl.CURRENT_PROGRAM), fallback: !document.querySelector('#fallbackSeal').hidden};
  });
  check('webgl.initial', info.program && !info.fallback, info);
  await shot(p, 'desktop', true);
  if (info.program) {
    const ext = await p.evaluate(() => {
      const gl = document.querySelector('canvas').getContext('webgl');
      const api = gl.getExtension('WEBGL_lose_context');
      if (!api) return false;
      gl.canvas.addEventListener('webglcontextlost', e => { window.loss = true; setTimeout(() => { if (e.defaultPrevented) api.restoreContext(); }, 250); });
      api.loseContext();
      return true;
    });
    if (ext) {
      await p.waitForFunction(() => window.loss, null, {timeout:20000});
      await p.waitForTimeout(3000);
      const after = await p.evaluate(() => {
        const gl = document.querySelector('canvas').getContext('webgl');
        return {lost:gl.isContextLost(), restoredProgram:!!gl.getParameter(gl.CURRENT_PROGRAM), fallback:!!document.querySelector('#fallbackSeal').getClientRects().length,
          label:document.querySelector('.stage-badges').innerText};
      });
      check('webgl.recoverOrFallback', after.fallback || (!after.lost && after.restoredProgram), after);
      await shot(p, 'context-loss');
    }
  }
  await ctx.close();
}
async function workflows(browser) {
  const ctx = await context(browser);
  const p = await open(ctx);
  const click = s => p.locator(s).click();
  const txt = s => p.locator(s).textContent();
  await p.locator('#loading').waitFor({state:'detached'});
  const badges = await seen(p);
  check('fallback.initialLabel', !badges.includes('3D') && await p.isVisible('#fallbackSeal'), badges);
  await click('#soundBtn');
  await p.locator('[data-species="spotted-seal"]').focus();
  await p.keyboard.press('Enter');
  const focus = await p.evaluate(() => document.activeElement.tagName + ':' + document.activeElement.dataset.species);
  check('dex.focusAfterEnter', focus === 'BUTTON:spotted-seal', focus);
  await click('[data-expr="wink"]');
  const scene = {label:await seen(p),hint:await txt('#stageHint'),fallback:await p.isVisible('#fallbackSeal')};
  check('fallback.afterSwitch', !scene.label.includes('3D') && scene.fallback, scene);
  await shot(p,'fallback');
  const before = await stats(p);
  for(const action of ['pet','feed','play','dance','belly','follow']) await click('[data-action="'+action+'"]');
  await p.waitForTimeout(1100);
  const after = await stats(p);
  check('pet.stats', after.join(',') === '100,80,100', {before,after});
  await p.reload();
  const reloaded = await save(p);
  check('storage.singleTab', reloaded.speciesId === 'spotted-seal' && reloaded.expression === 'wink' && !reloaded.follow && !reloaded.sound && (await stats(p)).join() === after.join() && await txt('#foundCount') === '2', reloaded);
  await click('#desktopBtn');
  const entered = await p.isVisible('#exitDesktop');
  await p.keyboard.press('Escape');
  check('desktop.escape', entered && await p.isVisible('#desktopBtn'), {entered});
  const filters = {};
  for (const key of ['arctic','antarctic','temperate','tropical','extinct','all']) {
    await click('[data-filter="'+key+'"]');
    filters[key] = await p.locator('[data-species]').count();
  }
  check('dex.filters', filters.all === 20 && filters.extinct === 1 && Object.values(filters).every(Boolean),filters);
  await click('#libraryBtn');
  const start = await txt('.lib-latin');
  await click('#libNext');
  const next = await txt('.lib-latin');
  await click('#libPrev');
  const back = await txt('.lib-latin');
  const count = await txt('#libReadCount');
  await p.reload();
  await click('#libraryBtn');
  const reopened = await txt('.lib-latin');
  check('library.lastAfterRevisit', reopened === back && start !== next, {start,next,back,reopened,count});
  await p.fill('#libSearch','Phoca vitulina');
  check('library.search', await txt('#libListCount') === '1',await p.locator('#libList small').allTextContents());
  await click('[data-lib="harbor-seal"]');
  await click('[data-lib-pet]');
  check('library.toPet', await p.locator('[data-species="harbor-seal"].active').count() === 1 && !await p.isVisible('#libraryDialog'), await txt('#petSpecies'));
  const translations = {};
  for(const lang of ['zh-Hant','zh-Hans','ja','en']) {
    await p.selectOption('#langSelect',lang);
    await click('#libraryBtn');
    translations[lang] = await p.evaluate(() => {
      const q = s => document.querySelector(s);
      const ids = [...document.querySelectorAll('[data-lib]')].map(b => b.dataset.lib);
      const problems = [];
      for (const id of ids) {
        q('[data-lib="'+id+'"]').click();
        const parts = [...document.querySelectorAll('.lib-section')];
        if (parts.length !== 6 || parts.some(s => !s.querySelector('p,li')?.textContent.trim()) || q('[data-lib-pet]')?.dataset.libPet !== id) problems.push(id);
      }
      return {lang:document.documentElement.lang, articles:ids.length, problems, soundTitle:q('#soundBtn').title};
    });
    await click('#libraryClose');
  }
  check('library.articleSections',Object.entries(translations).every(([k,v]) => v.lang === k && v.articles === 20 && !v.problems.length),translations);
  check('locale.tooltipEnglish',!/[\u3400-\u9fff]/.test(translations.en.soundTitle), translations.en.soundTitle);
  await p.selectOption('#langSelect','zh-Hant');
  await p.evaluate(() => {
    const ids = [...document.querySelectorAll('[data-species]')].map(b => b.dataset.species);
    ids.forEach(id => document.querySelector('[data-species="'+id+'"]').click());
  });
  await p.waitForTimeout(650);
  const award = await txt('#toast');
  const firstAwardShown = await p.locator('#toast').evaluate(t=>t.classList.contains('show') && t.textContent.includes('徽章'));
  await click('[data-species="ringed-seal"]');
  await p.waitForTimeout(650);
  const again = await txt('#toast');
  check('dex.completion',await txt('#foundCount') === '20',await txt('#foundCount'));
  await p.waitForTimeout(4400);
  await click('[data-species="spotted-seal"]');
  await p.waitForTimeout(750);
  check('dex.awardOnlyOnce',firstAwardShown && !(await p.locator('#toast').evaluate(t=>t.classList.contains('show'))), {award,firstAwardShown,visibleAgain:await p.locator('#toast').evaluate(t=>t.classList.contains('show'))});
  await ctx.close();
}
async function storage(browser) {
  const ctx = await context(browser);
  const a = await open(ctx);
  const b = await open(ctx);
  await a.locator('[data-species="spotted-seal"]').click();
  await a.locator('#libraryBtn').click();
  await a.waitForFunction(()=>JSON.parse(localStorage.getItem('sealo.pet.v1'))?.libraryRead.length===1);
  const first = await save(a);
  await b.locator('#soundBtn').click();
  await b.waitForFunction(()=>JSON.parse(localStorage.getItem('sealo.pet.v1'))?.sound===false);
  const last = await save(a);
  await a.reload();
  check('storage.twoTabs', first.collected.length === 2 && first.libraryRead.length === 1 && first.collected.every(id => last.collected.includes(id)) && first.libraryRead.every(id => last.libraryRead.includes(id)) && !last.sound, {first,last,foundAfterReload:await a.locator('#foundCount').textContent()});
  await a.evaluate(() => localStorage.setItem('sealo.pet.v1','{bad'));
  await a.reload();
  check('storage.invalidJSON', await a.locator('#foundCount').textContent() === '1' && await a.locator('.species-card').count() === 20, await stats(a));
  await ctx.close();
}
async function layouts(browser) {
  const ctx = await context(browser,false,true);
  const desktopCtx = await context(browser);
  const phone = await open(ctx);
  const desktop = await open(desktopCtx);
  await phone.locator('#loading').waitFor({state:'detached'});
  const rows = [];
  for (const [width,height] of [[320,568],[360,800],[390,844],[844,390],[768,1024],[1280,720],[1366,768],[1440,900]]) {
    const p = width < 1000 ? phone : desktop;
    await p.setViewportSize({width,height});
    for(const lang of ['zh-Hant','zh-Hans','ja','en']) {
      await p.selectOption('#langSelect',lang);
      await p.evaluate(()=>window.scrollTo(0,0));
      const dims = await p.evaluate(() => {
        const q = s => document.querySelector(s);
        const box = s => q(s).getBoundingClientRect();
        const at = window.innerWidth;
        const right = box('#aboutBtn').right;
        const row = q('#filterRow');
        const chip = q('.filter-chip');
        const visible = Math.max(0,Math.min(box('#filterRow').bottom,box('.filter-chip').bottom) - Math.max(box('#filterRow').top,box('.filter-chip').top));
        return {page:document.documentElement.scrollWidth, innerWidth:at, right:Math.round(right),
          filtersHeight:row.clientHeight, chipHeight:chip.offsetHeight, visibleChipHeight:Math.round(visible),
          over:Math.round(box('#detailCard').bottom - box('.dex').bottom),footerGap:Math.round(box('.footer').top - box('#detailCard').bottom)};
      });
      if (lang === 'en' && (width === 320 || width === 1280)) await shot(p,'home-en-'+width,true);
      await p.locator('#libraryBtn').click();
      const article = await p.locator('#libArticle').evaluate(el => el.clientHeight);
      if (lang === 'zh-Hant' && (width === 844 || width === 390)) await shot(p,'library-'+width);
      await p.locator('#libraryClose').click();
      rows.push({width,height,lang,...dims,article});
    }
  }
  report.measurements.layouts = rows;
  check('layout.topbar',rows.every(r=>r.right <= r.width && r.page <= r.width),rows.filter(r=>r.right>r.width || r.page > r.width).map(r=>[r.width,r.lang,r.right,r.page]));
  check('layout.footer',rows.every(r=>r.footerGap >= 0),rows.filter(r=>r.footerGap<0).map(r=>[r.width,r.lang,r.footerGap]));
  check('layout.filters',rows.every(r=>r.visibleChipHeight >= r.chipHeight), rows.filter(r=>r.visibleChipHeight < r.chipHeight).map(r=>[r.width,r.lang,r.visibleChipHeight,r.chipHeight]));
  await ctx.close();
  await desktopCtx.close();
}
(async () => {
  const browser = await chromium.launch({ channel:'chrome', headless:true, chromiumSandbox:true });
  report.browser = browser.version();
  try {
    for (const fn of [graphics,storage,workflows,layouts]) {
      try { await fn(browser); }
      catch (e) { report.errors.push(fn.name + ': ' + e.message); console.error(fn.name, e.message); }
    }
  } finally {
    await browser.close();
    fs.writeFileSync(path.join(output,'results.json'),JSON.stringify(report,null,2));
    if (report.errors.length || report.checks.some(c => !c.pass)) process.exitCode = 1;
  }
})();
