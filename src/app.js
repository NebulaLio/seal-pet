/* =========================================================
   SEALO · 小海豹基地
   Vanilla JS + WebGL SDF seal. No dependencies, no assets.
   ========================================================= */
(() => {
  'use strict';

// @include species
// @include field
// @include coast
// @include atlas
  const PATTERN_IDS = {
    plain: 0,
    'fine-spots': 1,
    spots: 2,
    rings: 3,
    ribbons: 4,
    harp: 5,
    leopard: 6,
    blotches: 7,
    mottled: 8,
    scars: 9
  };
  const SHAPES = {
    compact: { girth: 1.02, snout: 0.94, eye: 1.0 },
    slender: { girth: 0.94, snout: 1.04, eye: 0.99 },
    robust: { girth: 1.10, snout: 0.98, eye: 0.97 },
    'long-snout': { girth: 1.03, snout: 1.20, eye: 0.95 },
    huge: { girth: 1.16, snout: 1.15, eye: 0.92 },
    'big-eyes': { girth: 0.94, snout: 0.88, eye: 1.28 }
  };
  const STATUS = {
    LC: { label: '無危', color: '#58a98f', labels: { 'zh-Hant': '無危', 'zh-Hans': '无危', en: 'Least Concern', ja: '低懸念' } },
    NT: { label: '近危', color: '#c79a35', labels: { 'zh-Hant': '近危', 'zh-Hans': '近危', en: 'Near Threatened', ja: '準絶滅危惧' } },
    VU: { label: '易危', color: '#dd8a3c', labels: { 'zh-Hant': '易危', 'zh-Hans': '易危', en: 'Vulnerable', ja: '危急' } },
    EN: { label: '瀕危', color: '#dd6553', labels: { 'zh-Hant': '瀕危', 'zh-Hans': '濒危', en: 'Endangered', ja: '絶滅危惧' } },
    CR: { label: '極危', color: '#a93d4a', labels: { 'zh-Hant': '極危', 'zh-Hans': '极危', en: 'Critically Endangered', ja: '近絶滅' } },
    EX: { label: '已滅絕', color: '#858b88', labels: { 'zh-Hant': '已滅絕', 'zh-Hans': '已灭绝', en: 'Extinct', ja: '絶滅' } }
  };
  const ZONES = {
    arctic: { 'zh-Hant': '北極', 'zh-Hans': '北极', en: 'Arctic', ja: '北極' },
    antarctic: { 'zh-Hant': '南極', 'zh-Hans': '南极', en: 'Antarctic', ja: '南極' },
    temperate: { 'zh-Hant': '溫帶', 'zh-Hans': '温带', en: 'Temperate', ja: '温帯' },
    tropical: { 'zh-Hant': '熱帶', 'zh-Hans': '热带', en: 'Tropical', ja: '熱帯' }
  };

  function zoneLabel(habitat) {
    return (ZONES[habitat] && ZONES[habitat][state.lang]) || habitat || '';
  }

  /* ---------------------------------------------------------
     2. Utilities
     --------------------------------------------------------- */
  let pipWindow = null;
  const $ = (sel, root = document) => root.querySelector(sel) || (root === document ? pipWindow?.document.querySelector(sel) : null);
  const $$ = (sel, root = document) => {
    const results = Array.from(root.querySelectorAll(sel));
    if (root === document && pipWindow) results.push(...pipWindow.document.querySelectorAll(sel));
    return results;
  };
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const rand = (min, max) => min + Math.random() * (max - min);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  function hexToRgb(hex) {
    const h = hex.replace('#', '');
    return [
      parseInt(h.slice(0, 2), 16) / 255,
      parseInt(h.slice(2, 4), 16) / 255,
      parseInt(h.slice(4, 6), 16) / 255
    ];
  }

  function rgbToCss(rgb) {
    return `rgb(${Math.round(rgb[0] * 255)}, ${Math.round(rgb[1] * 255)}, ${Math.round(rgb[2] * 255)})`;
  }

  function formatName(sp) {
    return spName(sp);
  }

  /* ---------------------------------------------------------
     2b. Localization
     --------------------------------------------------------- */
// @include text
// @include labels
// @include routines
  const petName = id => t(({'ribbon-seal':'pet.ribbon','northern-elephant-seal':'pet.daifuku'})[id] || 'brand.petname');
  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N['zh-Hant'][key] || key;
  }

  function fmt(key, vars) {
    let s = t(key);
    if (vars) {
      for (const k of Object.keys(vars)) s = s.split('{' + k + '}').join(vars[k]);
    }
    return s;
  }

  function lines(key) {
    const value = (LINES[state.lang] && LINES[state.lang][key]) || LINES['zh-Hant'][key];
    const choices = Array.isArray(value) ? value : value ? [value] : [];
    if (!['hello','pet','switch','followOff'].includes(key)) return choices;
    return choices.map(s=>s.replace(t('brand.petname'),petName(state.speciesId)));
  }

  function spName(sp) {
    return (sp.names && sp.names[state.lang]) || (sp.names && sp.names.en) || sp.en || sp.zh || '';
  }

  function spEn(sp) {
    return (sp.names && sp.names.en) || sp.en || '';
  }

  function spInfo(sp) { return profile(sp); }

  function applyI18n() {
    $$('[data-atlas]').forEach(el=>el.textContent=ax(el.dataset.atlas));
    document.documentElement.lang = state.lang;
    if (pipWindow) pipWindow.document.documentElement.lang = state.lang;
    document.title = 'SEALO · ' + t('brand.sub');
    $$('[data-i18n]').forEach((el) => {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    $$('[data-i18n-html]').forEach((el) => {
      el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });
    $$('[data-i18n-title]').forEach((el) => {
      el.title = t(el.getAttribute('data-i18n-title'));
    });
    $$('[data-i18n-aria]').forEach((el) => {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    $$('[data-i18n-placeholder]').forEach((el) => {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });
  }

  /* ---------------------------------------------------------
     3. State
     --------------------------------------------------------- */
// @include store
  function currentSpecies() {
    return SPECIES_BY_ID.get(state.speciesId) || SPECIES[0];
  }

  /* ---------------------------------------------------------
     4. Audio: tiny synthesized seal chirps
     --------------------------------------------------------- */
  class SealAudio {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.noiseBuffer = null;
      this.enabled = state.sound;
      this.flashTimer = 0;
    }

    ensure() {
      if (!this.enabled) return false;
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        try {
          this.ctx = new AC();
          this.master = this.ctx.createGain();
          this.master.gain.value = 0.34;
          this.master.connect(this.ctx.destination);
          this.makeNoise();
        } catch (err) {
          return false;
        }
      }
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return true;
    }

    makeNoise() {
      if (!this.ctx) return;
      const frames = Math.floor(this.ctx.sampleRate * 1.1);
      const buffer = this.ctx.createBuffer(1, frames, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < frames; i += 1) data[i] = Math.random() * 2 - 1;
      this.noiseBuffer = buffer;
    }

    tone(freq, dur = 0.12, opts = {}) {
      if (!this.ensure()) return;
      const {
        type = 'sine',
        gain = 0.1,
        slide = null,
        delay = 0,
        attack = 0.008
      } = opts;
      const t0 = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(40, freq), t0);
      if (slide) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, slide), t0 + dur * 0.92);
      }
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(gain, t0 + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g);
      g.connect(this.master);
      osc.start(t0);
      osc.stop(t0 + dur + 0.03);
    }

    noise(dur = 0.15, freq = 1200, gain = 0.05, delay = 0) {
      if (!this.ensure() || !this.noiseBuffer) return;
      const t0 = this.ctx.currentTime + delay;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(freq, t0);
      filter.Q.value = 0.9;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(gain, t0 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(filter);
      filter.connect(g);
      g.connect(this.master);
      src.start(t0);
      src.stop(t0 + dur + 0.02);
    }

    play(name) {
      if (!this.enabled || !this.ensure()) return;
      switch (name) {
        case 'pet':
          this.tone(rand(610, 760), 0.14, { type: 'sine', gain: 0.13, slide: rand(880, 1040) });
          this.tone(rand(980, 1160), 0.09, { type: 'triangle', gain: 0.045, slide: 820, delay: 0.06 });
          break;
        case 'feed':
          this.noise(0.12, 1500, 0.055);
          this.tone(180, 0.13, { type: 'triangle', gain: 0.075, slide: 120, delay: 0.04 });
          this.tone(520, 0.1, { type: 'sine', gain: 0.06, slide: 780, delay: 0.16 });
          break;
        case 'play':
          this.tone(520, 0.1, { type: 'sine', gain: 0.1, slide: 840 });
          this.noise(0.2, 900, 0.04, 0.13);
          this.tone(760, 0.12, { type: 'triangle', gain: 0.055, slide: 940, delay: 0.25 });
          break;
        case 'dance': {
          const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
          notes.forEach((n, i) => {
            this.tone(n, 0.16, { type: i % 2 ? 'triangle' : 'sine', gain: 0.075, delay: i * 0.085 });
          });
          this.tone(1568, 0.22, { type: 'sine', gain: 0.04, delay: 0.48 });
          break;
        }
        case 'select':
          this.tone(560, 0.07, { type: 'triangle', gain: 0.055, slide: 700 });
          this.tone(840, 0.08, { type: 'sine', gain: 0.035, slide: 980, delay: 0.055 });
          break;
        case 'sparkle':
          this.tone(1480, 0.1, { type: 'sine', gain: 0.04, slide: 1900 });
          this.tone(2100, 0.13, { type: 'sine', gain: 0.026, delay: 0.05 });
          break;
        case 'pop':
          this.tone(220, 0.08, { type: 'sine', gain: 0.065, slide: 480 });
          this.noise(0.05, 2400, 0.022);
          break;
        case 'nom':
          this.noise(0.07, 1250, 0.045);
          this.noise(0.08, 950, 0.04, 0.1);
          this.tone(160, 0.1, { type: 'triangle', gain: 0.05, slide: 110, delay: 0.09 });
          break;
        case 'splash':
          this.noise(0.28, 700, 0.055);
          this.tone(420, 0.25, { type: 'sine', gain: 0.045, slide: 180 });
          break;
        case 'pat':
          this.tone(300, 0.08, { type: 'triangle', gain: 0.08, slide: 150 });
          this.tone(340, 0.08, { type: 'triangle', gain: 0.08, slide: 160, delay: 0.12 });
          this.tone(240, 0.12, { type: 'sine', gain: 0.07, slide: 120, delay: 0.24 });
          this.noise(0.08, 500, 0.03, 0.1);
          break;
        case 'yawn':
          this.tone(260, 0.42, { type: 'sine', gain: 0.055, slide: 170 });
          break;
        default:
          break;
      }
      this.flash();
    }

    flash() {
      document.body.classList.add('sfx-live');
      window.clearTimeout(this.flashTimer);
      this.flashTimer = window.setTimeout(() => {
        document.body.classList.remove('sfx-live');
      }, 520);
    }

    setEnabled(value) {
      this.enabled = Boolean(value);
      if (this.enabled) {
        this.ensure();
        this.play('select');
      }
    }
  }

  const audio = new SealAudio();

  /* ---------------------------------------------------------
     5. DOM references
     --------------------------------------------------------- */
  const dom = {
    stage: $('#stage'),
    canvas: $('#sealCanvas'),
    fallback: $('#fallbackSeal'),
    loading: $('#loading'),
    loadingText: $('#loadingText'),
    speech: $('#speech'),
    speechText: $('#speechText'),
    fx: $('#fxLayer'),
    stageStars: $('#stageStars'),
    petName: $('#petName'),
    petSpecies: $('#petSpecies'),
    zeroClipBadge: $('#zeroClipBadge'),
    stageHint: $('#stageHint'),
    soundBtn: $('#soundBtn'),
    soundLabel: $('#soundLabel'),
    desktopBtn: $('#desktopBtn'),
    exitDesktop: $('#exitDesktop'),
    aboutBtn: $('#aboutBtn'),
    aboutDialog: $('#aboutDialog'),
    dialogClose: $('#dialogClose'),
    speciesGrid: $('#speciesGrid'),
    filterRow: $('#filterRow'),
    detailCard: $('#detailCard'),
    foundCount: $('#foundCount'),
    moodBar: $('#moodBar'),
    fullBar: $('#fullBar'),
    energyBar: $('#energyBar'),
    moodValue: $('#moodValue'),
    fullValue: $('#fullValue'),
    energyValue: $('#energyValue'),
    followBtn: $('#followBtn'),
    followState: $('#followState'),
    langSelect: $('#langSelect'),
    exprRow: $('#exprRow'),
    libraryBtn: $('#libraryBtn'),
    libraryDialog: $('#libraryDialog'),
    libraryClose: $('#libraryClose'),
    libSearch: $('#libSearch'),
    libList: $('#libList'),
    libListCount: $('#libListCount'),
    libArticle: $('#libArticle'),
    libReadCount: $('#libReadCount'),
    libProgressBar: $('#libProgressBar'),
    libPrev: $('#libPrev'),
    libNext: $('#libNext'),
    toast: $('#toast')
  };

  /* ---------------------------------------------------------
     6. Visual state shared with WebGL
     --------------------------------------------------------- */
  const visual = {
    pattern: PATTERN_IDS[currentSpecies().pattern] || 0,
    current: {
      fur: hexToRgb(currentSpecies().bodyHex),
      belly: hexToRgb(currentSpecies().bellyHex),
      accent: hexToRgb(currentSpecies().accentHex),
      girth: 1.02,
      snout: 0.94,
      eye: 1,
      whisker: 1,
      trunk: 0,
      hood: 0,
      faceDark: 0.08
    },
    target: null
  };
  visual.target = structuredCloneSafe(visual.current);

  const motion = {
    petPulse: 0,
    excite: 0,
    wave: 0,
    mouth: 0,
    bounceStart: 0,
    squash: 0,
    danceStart: 0,
    bellyPatStart: 0,
    blinkStart: 0,
    nextBlink: performance.now() + 4200,
    lastWave: -2000, lastHop: -2000,
    lastPet: -Infinity,
    lastFeed: -2000,
    lastPlay: -Infinity,
    lastDance: -Infinity,
    lastBelly: -Infinity,
    spinAngle: 0
  };

  /* Expression presets (floats tweened and pushed to the shader). */
  const EXPRESSIONS = {
    neutral: { smile: 0.0, blush: 0.08, eyesWide: 0.0, browRaise: 0.0, angry: 0.0, wink: 0.0, mouthOpen: 0.0, eyeFactor: 1.0 },
    happy: { smile: 1.0, blush: 0.45, eyesWide: 0.0, browRaise: 0.15, angry: 0.0, wink: 0.0, mouthOpen: 0.1, eyeFactor: 0.88 },
    sleepy: { smile: 0.1, blush: 0.1, eyesWide: -0.08, browRaise: -0.35, angry: 0.0, wink: 0.0, mouthOpen: 0.14, eyeFactor: 0.5 },
    surprised: { smile: 0.0, blush: 0.0, eyesWide: 0.3, browRaise: 0.7, angry: 0.0, wink: 0.0, mouthOpen: 0.85, eyeFactor: 1.0 },
    wink: { smile: 0.75, blush: 0.35, eyesWide: 0.0, browRaise: 0.1, angry: 0.0, wink: 1.0, mouthOpen: 0.05, eyeFactor: 0.9 },
    grumpy: { smile: -0.85, blush: 0.0, eyesWide: -0.05, browRaise: -0.05, angry: 1.0, wink: 0.0, mouthOpen: 0.08, eyeFactor: 0.85 },
    blush: { smile: 0.85, blush: 1.0, eyesWide: 0.0, browRaise: 0.12, angry: 0.0, wink: 0.0, mouthOpen: 0.22, eyeFactor: 0.85 }
  };
  const EXPRESSION_ORDER = expressionKeys;
  const exprState = { smile: 0.0, blush: 0.08, eyesWide: 0.0, browRaise: 0.0, angry: 0.0, wink: 0.0, mouthOpen: 0.0, eyeFactor: 1.0 };

  let filter = 'all';
  let libraryQuery = '';
  let libraryCurrentId = null;
  let speechTimer = 0;
  let toastTimer = 0;
  let pointerTarget = { x: 0, y: 0 };
  let pointerSmooth = { x: 0, y: 0 };
  let orbit = { x: 0, y: 0 };
  let orbitTarget = { x: 0, y: 0 };
  let zoom = 1;
  let zoomTarget = 1;

  /* ---------------------------------------------------------
     7. UI render
     --------------------------------------------------------- */
  function statusInfo(code) {
    return STATUS[code] || STATUS.LC;
  }

  function statusLabel(code) {
    const st = STATUS[code] || STATUS.LC;
    return (st.labels && st.labels[state.lang]) || st.label || code;
  }

  function miniSealMarkup(sp) {
    const {bodyHex:fur,bellyHex:belly,accentHex:ink,pattern,id}=sp;
    const trunk=id.includes('elephant'), dark=id==='harp-seal', whiskers=id==='bearded-seal';
    const eye=id==='ross-seal'?3.7:2.8;
    const snout=trunk||id==='grey-seal'||id==='leopard-seal'?4:0;
    let markings='';
    if(pattern==='rings') markings='<path d="M14 26a3 3 0 1 0 .01 0M21 21a3 3 0 1 0 .01 0M29 24a2 2 0 1 0 .01 0" fill="none" stroke="#fff7df" stroke-width="1.6"/>';
    else if(pattern==='ribbons') markings='<path d="M15 22q5 6 1 14M27 17q8 6 2 18M10 27l4 8" fill="none" stroke="#fff2cd" stroke-width="4"/>';
    else if(dark) markings='<path d="M13 28q10 -14 24 -7l-6 7q-10 -5 -18 0" fill="#425164"/>';
    else if(pattern==='scars') markings='<path d="m13 30 5-6m1 4 6-7m1 6 5-6" stroke="#fff5df" stroke-width="1.5"/>';
    else if(pattern!=='plain') markings=[[14,28],[19,24],[23,29],[24,20],[30,24],[18,32]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${(pattern==='fine-spots'?1.1:1.9)+i%2*.35}" fill="${ink}"/>`).join('');
    return `<svg viewBox="0 0 60 48" aria-hidden="true" focusable="false">
      <ellipse cx="28" cy="41" rx="22" ry="3" fill="#12394e" opacity=".13"/>
      <g stroke="#233e49" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
      <path fill="${fur}" d="M13 33C6 34 1 31 2 26q0-3 6 0-4-8 0-9 4 0 7 8C19 17 27 17 31 17c2-10 11-15 20-9 11 8 3 24-6 29-10 6-25 5-32-4Z"/>
      <path fill="${belly}" stroke="none" d="M12 31Q29 37 39 25L49 29C42 42 19 43 12 31"/>
      <g stroke="none">${markings}</g>
      <path d="M29 31q-5 6-1 9t11-8" fill="${fur}"/>
      ${dark?'<ellipse cx="43" cy="18" rx="12" ry="10" fill="#525b65" stroke="none"/>':''}
      ${id==='hooded-seal'?'<ellipse cx="45" cy="10" rx="7" ry="6" fill="#596372"/>':''}
      ${[37,50].map(x=>`<circle cx="${x}" cy="17" r="${eye}" fill="#112831" stroke="none"/><circle cx="${x-.7}" cy="16" r="1" fill="white" stroke="none"/>`).join('')}
      <ellipse cx="44" cy="${23+snout/2}" rx="8" ry="${5.5+snout/2}" fill="${belly}" stroke="none"/>
      <path d="M41 21q3-2 6 0-3 5-6 0" fill="#172c32"/>
      ${trunk?'<path d="M41 21q3 4 1 9t6 0q2-8-2-10" fill="#826c64"/>':'<path d="M40 24q2 3 4-1 2 4 4 1" fill="none"/>'}
      <path d="M38 22l-8 -1m8 3-8 2m20-4 8-1m-8 3 8 2${whiskers?'M39 25l-8 6m9-5-6 7m16-8 7 7m-8-5 4 6':''}" stroke="${whiskers?'#fff6dc':'#375059'}" stroke-width="${whiskers?1.8:1}"/>
      </g></svg>`;
  }

  function renderSpeciesGrid() {
    const focusId = document.activeElement?.dataset.species;
    const items = SPECIES.filter((sp) => {
      if (filter === 'all') return true;
      if (filter === 'extinct') return sp.extinct;
      return sp.habitat === filter;
    });
    dom.speciesGrid.innerHTML = items.map((sp) => {
      const st = statusInfo(sp.iucn);
      const active = sp.id === state.speciesId;
      const found = state.collected.includes(sp.id);
      const name = spName(sp);
      return `<button class="species-card${active ? ' active' : ''}${sp.extinct ? ' is-extinct' : ''}"
        type="button" data-species="${sp.id}" title="${name} · ${spEn(sp)}"
        aria-pressed="${active}">
        <span class="seal-mini">${miniSealMarkup(sp)}</span>
        <span class="card-text">
          <b>${name}${found ? ` <span class="found-tick" aria-label="${t('found.aria')}">✓</span>` : ''}</b>
          <small>${sp.scientific}</small>
        </span>
        <span class="status-dot" style="--status:${st.color}" title="${sp.iucn} ${statusLabel(sp.iucn)}"></span>
      </button>`;
    }).join('');

    if (focusId) dom.speciesGrid.querySelector('[data-species="'+focusId+'"]')?.focus({preventScroll:true});
    if (!items.length) {
      dom.speciesGrid.innerHTML = `<p class="empty-dex">${t('dex.empty')}</p>`;
    }
  }

  function renderDetail() {
    const sp = currentSpecies();
    const st = statusInfo(sp.iucn);
    const info = spInfo(sp);
    const name = spName(sp);
    const zone = zoneLabel(sp.habitat);
    const label = sp.extinct ? t('extinct.label') : fmt('detail.pet', { name });
    dom.detailCard.classList.toggle('is-extinct', Boolean(sp.extinct));
    dom.detailCard.innerHTML = `
      <div class="detail-top">
        <span class="detail-seal">${miniSealMarkup(sp)}</span>
        <div class="detail-titles">
          <h2>${name}<span class="iucn-pill" style="--status:${st.color}" title="IUCN：${sp.iucn} ${statusLabel(sp.iucn)}">${sp.iucn}</span></h2>
          <span class="latin">${sp.scientific}</span>
          <span class="en">${spEn(sp)} · ${zone}${sp.extinct ? ` · ${t('filter.extinct')}` : ''}</span>
        </div>
      </div>
      <p class="detail-blurb">${info.blurb || ''}</p>
      <div class="detail-stats">
        <div class="detail-stat"><span>${t('detail.stat.region')}</span><b title="${info.region || ''}">${info.region || ''}</b></div>
        <div class="detail-stat"><span>${t('detail.stat.length')}</span><b>${sp.length}</b></div>
        <div class="detail-stat"><span>${t('detail.stat.weight')}</span><b>${sp.weight}</b></div>
        <div class="detail-stat"><span>${t('detail.stat.diet')}</span><b title="${info.diet || ''}">${info.diet || ''}</b></div>
      </div>
      <p class="detail-fact"><b>${t('detail.fact')}</b><br>${info.fact || ''}</p>
      <div class="detail-actions">
        <button class="detail-btn" type="button" data-detail-action="pet">${label}</button>
        <button class="detail-btn light" type="button" data-detail-action="compare">${t('compare')}</button>
        <button class="detail-btn light" type="button" data-detail-action="read">${t('open.article')}</button>
        <button class="detail-btn light" type="button" data-detail-action="random">${t('detail.random')}</button>
        ${sp.extinct ? `<span class="extinct-note">${t('extinct.note')}</span>` : ''}
      </div>`;
  }

  function renderAll() {
    renderSpeciesGrid();
    renderDetail();
    updateNameplate();
    updateVitals();
    updateProgress();
    syncSoundUI();
    syncFollowUI();
  }

  function renderLangOptions() {
    if (!dom.langSelect) return;
    dom.langSelect.innerHTML = LOCALE_ORDER.map((code) => {
      return `<option value="${code}"${code === state.lang ? ' selected' : ''}>${LOCALES[code]}</option>`;
    }).join('');
    dom.langSelect.setAttribute('aria-label', t('lang.aria'));
  }

  function renderExpressions() {
    if (!dom.exprRow) return;
    const label = `<span class="expr-label" data-i18n="expr.label">${t('expr.label')}</span>`;
    const buttons = EXPRESSION_ORDER.map((key) => {
      const active = state.expression === key ? ' active' : '';
      const labelText = t('expr.' + key);
      const emoji = { neutral: '😐', happy: '😊', sleepy: '😴', surprised: '😲', wink: '😉', grumpy: '😠', blush: '🥰' }[key] || '😊';
      return `<button class="expr-btn${active}" type="button" data-expr="${key}" aria-pressed="${state.expression === key}" title="${labelText}">
        <span class="expr-emoji" aria-hidden="true">${emoji}</span>
        <span class="expr-label-text">${labelText}</span>
      </button>`;
    }).join('');
    dom.exprRow.innerHTML = label + buttons;
  }

  function syncExpressionUI() {
    if (!dom.exprRow) return;
    $$('.expr-btn', dom.exprRow).forEach((btn) => {
      const active = btn.getAttribute('data-expr') === state.expression;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function setExpression(key) {
    if (!EXPRESSIONS[key]) return;
    commit({expression:key});
    wake();
    updateFallback();
    syncExpressionUI();
    audio.play('select');
  }

  function setLanguage(code) {
    if (!LOCALES[code]) return;
    commit({lang:code});
    translatePage();
    audio.play('select');
  }

  function translatePage() {
    applyI18n();
    renderLangOptions();
    renderSpeciesGrid();
    renderDetail();
    updateNameplate();
    updateProgress();
    syncSoundUI();
    syncFollowUI();
    renderExpressions();
    syncExpressionUI();
    renderMode();
    updateCompanion();
    habitat.sync();
    dom.speech.classList.add('hidden');
    if (dom.libraryDialog.open) renderLibraryArticle(libraryCurrentId, false);
    if (pipWindow) dom.exitDesktop.textContent = t('float.return');
    if ($('#journal').open) renderJournal();
  }

  function syncFromOtherTab(previous) {
    if (previous.speciesId !== state.speciesId) applySpeciesVisual(currentSpecies(),false);
    if (previous.lang !== state.lang) translatePage();
    else {
      if (previous.speciesId !== state.speciesId || previous.collected.length !== state.collected.length) {
        renderSpeciesGrid();
        renderDetail();
        updateNameplate();
        updateProgress();
      }
      syncExpressionUI();
      syncSoundUI();
      syncFollowUI();
      updateCompanion();
      if (dom.libraryDialog.open) { renderLibraryList(); syncBookmark(); }
      if ($('#journal').open && JSON.stringify([previous.notes,previous.libraryRead,previous.bookmarks,previous.collected,previous.observation]) !== JSON.stringify([state.notes,state.libraryRead,state.bookmarks,state.collected,state.observation])) renderJournal();
    }
    if(previous.speciesId!==state.speciesId) {
      dom.speech.classList.add('hidden');
      habitat.sync();
    }
    updateLibraryRead();
    updateVitals();
    updateFallback();
  }

  /* ---------------------------------------------------------
     7b. Seal Library
     --------------------------------------------------------- */
  function getLibraryList() {
    const q = libraryQuery.trim().toLowerCase();
    if (!q) return SPECIES;
    return SPECIES.filter((sp) => {
      const names = sp.names ? Object.values(sp.names) : [];
      return [sp.scientific, spEn(sp), ...names, profile(sp).region,...FIELD[sp.id].sites.flatMap(site=>Object.values(site.name))].some((value) => String(value || '').toLowerCase().includes(q));
    });
  }

  function updateLibraryRead() {
    if (!dom.libReadCount) return;
    const read = state.libraryRead.length;
    dom.libReadCount.textContent = String(read);
    if (dom.libProgressBar) dom.libProgressBar.style.width = `${(read / SPECIES.length) * 100}%`;
  }

  function updateLibraryNav() {
    if (!dom.libPrev || !dom.libNext) return;
    const list = getLibraryList();
    const idx = list.findIndex((sp) => sp.id === libraryCurrentId);
    dom.libPrev.disabled = idx <= 0;
    dom.libNext.disabled = idx < 0 || idx >= list.length - 1;
  }

  function renderLibraryList() {
    if (!dom.libList) return;
    const focusId = document.activeElement?.dataset.lib;
    const list = getLibraryList();
    if (dom.libListCount) dom.libListCount.textContent = String(list.length);
    if (!list.length) {
      dom.libList.innerHTML = `<p class="library-empty">${t('library.empty')}</p>`;
      updateLibraryNav();
      return;
    }
    dom.libList.innerHTML = list.map((sp) => {
      const active = sp.id === libraryCurrentId;
      const read = state.libraryRead.includes(sp.id);
      const st = statusInfo(sp.iucn);
      return `<button class="library-item${active ? ' active' : ''}${read ? ' read' : ''}" type="button" data-lib="${sp.id}" aria-pressed="${active}">
        <span class="library-item-seal">${miniSealMarkup(sp)}</span>
        <span class="library-item-text">
          <b>${spName(sp)}</b>
          <small>${sp.scientific}</small>
        </span>
        <span class="library-item-state" style="--status:${st.color}" title="${sp.iucn} ${statusLabel(sp.iucn)}">${read ? '✓' : ''}</span>
      </button>`;
    }).join('');
    if (focusId) dom.libList.querySelector('[data-lib="'+focusId+'"]')?.focus({preventScroll:true});
    updateLibraryNav();
    window.requestAnimationFrame(() => {
      const active = dom.libList.querySelector('.library-item.active');
      if (active) active.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
  }

  function renderLibraryArticle(id, record = true) {
    const sp = SPECIES_BY_ID.get(id);
    if (!sp || !dom.libArticle) return;
    libraryCurrentId = id;
    if (record) commit({read:id});
    const article = profile(sp);
    const info = spInfo(sp);
    const st = statusInfo(sp.iucn);
    const idx = SPECIES.findIndex((s) => s.id === id) + 1;
    const section = (key, text) => text
      ? `<section class="lib-section"><h4>${t('library.section.' + key)}</h4><p>${text}</p></section>`
      : '';
    dom.libArticle.innerHTML = `
      <div class="lib-article-inner">
        <header class="lib-article-head">
          <span class="lib-article-seal">${miniSealMarkup(sp)}</span>
          <div class="lib-article-title">
            <p class="eyebrow">SEAL LIBRARY · ${String(idx).padStart(2, '0')}</p>
            <h3>${spName(sp)}</h3>
            <p class="lib-latin">${sp.scientific}</p>
            <p class="lib-en">${spEn(sp)}</p>
            <div class="lib-tags">
              <span class="iucn-pill" style="--status:${st.color}" title="IUCN：${statusLabel(sp.iucn)}">${sp.iucn}</span>
              <span class="lib-tag">${zoneLabel(sp.habitat)}</span>
              ${sp.extinct ? `<span class="lib-tag lib-tag-extinct">${t('filter.extinct')}</span>` : ''}
              <button class="link-refs" type="button" data-scroll="refs">${ax('sources')} ↓</button>
            </div>
          </div>
        </header>

        ${worldMap(sp)}
        <div class="evidence" tabindex="-1">
          <h4>${ax('moves')}</h4>
          <div><b>${ax(sp.extinct?'h':'season')}</b><p>${info.season}</p></div>
          <div><b>${ax(FIELD[id].kind)}</b><p>${info.history}</p></div>
          ${studyBlock(sp)}
        </div>
        ${section('overview', info.region)}
        ${section('appearance', article.appearance)}
        ${section('behavior', article.behavior)}
        ${section('foraging', article.diet)}
        ${section('conservation', article.conservation)}
        <section class="lib-section"><h4>${ax('body')}</h4><p>${t('detail.stat.length')}　${sp.length}　 · 　${t('detail.stat.weight')}　${sp.weight}</p></section>
        ${referenceList(sp)}
        <div class="lib-article-actions">
          <button class="detail-btn" type="button" data-lib-pet="${sp.id}">${t('library.pet')}</button>

        </div>
      </div>`;

    dom.libArticle.scrollTop = 0;
    syncBookmark();
    if (id === 'saimaa-ringed-seal') {
      const source = document.createElement('a');
      source.className = 'population-source';
      source.target = '_blank';
      source.rel = 'noopener noreferrer';
      source.href = 'https://www.metsa.fi/tiedotteet/saimaannorpan-kannassa-maltillista-kasvua-takana-vaikeat-pesimaolosuhteet-edessa-yha-lauhemmat-talvet/';
      source.textContent = fmt('population',{year:2026,n:545}) + ' · Metsähallitus ↗';
      $$('.lib-section', dom.libArticle)[4].appendChild(source);
    }
    syncReadingTask();
    updateLibraryRead();
    renderLibraryList();
  }

  function selectLibraryArticle(id) {
    if (!SPECIES_BY_ID.has(id)) return;
    audio.play('select');
    renderLibraryArticle(id);
  }

  function libraryStep(direction) {
    const list = getLibraryList();
    const idx = list.findIndex((sp) => sp.id === libraryCurrentId);
    if (idx < 0) return;
    const next = list[idx + direction];
    if (next) {
      audio.play('select');
      renderLibraryArticle(next.id);
    }
  }

  function openLibrary(id) {
    if (!dom.libraryDialog) return;
    libraryQuery = '';
    if (dom.libSearch) dom.libSearch.value = '';
    const start = id || state.libraryLast || state.speciesId || SPECIES[0].id;
    libraryCurrentId = SPECIES_BY_ID.has(start) ? start : SPECIES[0].id;
    if (typeof dom.libraryDialog.showModal === 'function') {
      if (!dom.libraryDialog.open) dom.libraryDialog.showModal();
    } else {
      dom.libraryDialog.setAttribute('open', '');
    }
    renderLibraryArticle(libraryCurrentId);
    updateLibraryRead();
    if (dom.libraryClose) dom.libraryClose.focus({preventScroll:true});
    audio.play('select');
  }

  function closeLibrary() {
    if (!dom.libraryDialog) return;
    if (typeof dom.libraryDialog.close === 'function') {
      if (dom.libraryDialog.open) dom.libraryDialog.close();
    } else {
      dom.libraryDialog.removeAttribute('open');
    }
  }

  function updateNameplate() {
    const sp = currentSpecies();
    dom.petSpecies.textContent = spName(sp);
    const habit=petRoutines[sp.id],language=LOCALE_ORDER.indexOf(state.lang);
    $('#habitName').textContent=habit.names[language];
    $('#habitTitle').textContent=habit.names[language];
    $('#habitLine').textContent=habit.lines[language];
    $('#petProfile').title=t('habit.label')+' · '+habit.names[language];
    dom.stage.dataset.habit=habit.style;
    dom.petName.textContent = petName(sp.id)+(sp.extinct?' · '+t('extinct.label'):'');
    $('.vitals').setAttribute('aria-label',t('vitals.aria').replace(t('brand.petname'),petName(sp.id)));
    $('#pipPlaceholder b').textContent=t('float.active').replace(t('brand.petname'),petName(sp.id));
    renderMode();
  }

  function updateProgress() {
    const found = state.collected.length;
    dom.foundCount.textContent = String(found);
    dom.foundCount.parentElement.classList.toggle('complete', found === SPECIES.length);
    dom.foundCount.parentElement.title = found === SPECIES.length
      ? t('toast.all20')
      : `${t('dex.progress.title')} ${found} / ${SPECIES.length}`;
  }

  function updateVitals() {
    const s = state.stats;
    dom.moodBar.style.width = `${clamp(s.mood, 0, 100)}%`;
    dom.fullBar.style.width = `${clamp(s.full, 0, 100)}%`;
    dom.energyBar.style.width = `${clamp(s.energy, 0, 100)}%`;
    dom.moodValue.textContent = String(Math.round(s.mood));
    dom.fullValue.textContent = String(Math.round(s.full));
    dom.energyValue.textContent = String(Math.round(s.energy));
  }

  function syncSoundUI() {
    document.body.classList.toggle('muted', !state.sound);
    dom.soundBtn.setAttribute('aria-pressed', String(state.sound));
    dom.soundBtn.setAttribute('aria-label', state.sound ? t('sound.aria.on') : t('sound.aria.off'));
    dom.soundLabel.textContent = state.sound ? t('sound.on') : t('sound.off');
    audio.enabled = state.sound;
    if (audio.master) audio.master.gain.value=state.sound ? .34 : 0;
    dom.soundBtn.title = dom.soundBtn.getAttribute('aria-label');
  }

  function syncFollowUI() {
    dom.followBtn.classList.toggle('is-active', state.follow);
    dom.followBtn.setAttribute('aria-pressed', String(state.follow));
    dom.followState.textContent = state.follow ? t('follow.on') : t('follow.off');
  }

  function showToast(text, duration = 2500) {
    dom.toast.textContent = text;
    dom.toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => dom.toast.classList.remove('show'), duration);
  }

  function say(text, hold = 3800) {
    dom.speechText.textContent = text;
    dom.speech.classList.remove('hidden');
    dom.speech.classList.remove('pop');
    void dom.speech.offsetWidth;
    dom.speech.classList.add('pop');
    window.clearTimeout(speechTimer);
    speechTimer = window.setTimeout(() => {
      dom.speech.classList.add('hidden');
    },hold);
  }

  /* ---------------------------------------------------------
     8. Species selection
     --------------------------------------------------------- */
  function applySpeciesVisual(sp, instant = false) {
    const shape = SHAPES[sp.bodyShape] || SHAPES.compact;
    const isElephant = sp.id.includes('elephant-seal');
    const target = {
      fur: hexToRgb(sp.bodyHex),
      belly: hexToRgb(sp.bellyHex),
      accent: hexToRgb(sp.accentHex),
      girth: shape.girth,
      snout: shape.snout,
      eye: sp.id === 'ross-seal' ? 1.30 : shape.eye,
      whisker: sp.id === 'bearded-seal' ? 1.55 : 1,
      trunk: isElephant ? 1 : 0,
      hood: sp.id === 'hooded-seal' ? 1 : 0,
      faceDark: sp.id === 'harp-seal' ? 0.80 : sp.id === 'mediterranean-monk-seal' ? 0.26 : 0.06
    };
    visual.target = target;
    visual.pattern = PATTERN_IDS[sp.pattern] || 0;
    // Discrete anatomy should never carry over to a different species.
    visual.current.trunk=target.trunk;
    visual.current.hood=target.hood;
    if (instant || quietMotion()) {
      visual.current = structuredCloneSafe(target);
    }
  }

  function selectSpecies(id, options = {}) {
    const sp = SPECIES_BY_ID.get(id);
    if (!sp) return;
    const changed = state.speciesId !== id;
    const newFriend = !state.collected.includes(id);
    if (changed) wake();
    commit({select:id});
    habitat.sync();
    const name = spName(sp);
    if (newFriend && state.collected.length < SPECIES.length) {
      showToast(fmt('toast.newfriend', { name }), 2600);
      audio.play('sparkle');
      spawnSparkles(12, true);
    }
    updateCompanion();
    applySpeciesVisual(sp, false);
    renderSpeciesGrid();
    renderDetail();
    updateNameplate();
    updateProgress();
    if (changed && !options.silent) {
      audio.play('select');
      spawnPoof();
      say(habitat.greeting());

    }
    if (options.say) say(options.say);
    if (!dom.speciesGrid.querySelector('.active')) {
      filter = 'all';
      $$('.filter-chip').forEach(item=>{
        item.classList.toggle('active', item.dataset.filter === filter);
        item.setAttribute('aria-pressed',String(item.dataset.filter === filter));
      });
      renderSpeciesGrid();
    }
  }

  function randomSpecies() {
    const others = SPECIES.filter((s) => s.id !== state.speciesId);
    selectSpecies(pick(others).id);
  }

  /* ---------------------------------------------------------
     9. Stats & actions
     --------------------------------------------------------- */
  function addStat(key, amount, label, showFloat = true) {
    const before = state.stats[key];
    commit({changes:{[key]:amount}});
    updateVitals();
    const delta = Math.round(state.stats[key] - before);
    if (delta > 0 && showFloat) {
      floatPlus(`${label} +${delta}`);
    }
  }

  function petSeal() {
    const now = performance.now();
    if (now - motion.lastPet < 180) return;
    motion.lastPet = now;
    wake();
    motion.petPulse = 1;
    motion.wave = Math.max(motion.wave, 0.55);
    motion.mouth = Math.max(motion.mouth, 0.65);
    motion.bounceStart = now;
    motion.squash = 0.06;
    animateIllustration('pet');
    audio.play('pet');
    spawnHearts(rand(3, 6));
    spawnSparkles(5);
    addStat('mood', 7, t('vital.mood'));
    addStat('energy', 2, t('vital.energy'), false);
    if (!finishObservation()) say(pick(lines('pet')));
  }

  function feedSeal() {
    const now = performance.now();
    if (now - motion.lastFeed < 800) return;
    motion.lastFeed = now;
    wake();
    dom.speech.classList.add('hidden');
    animateIllustration('reach');
    spawnFish();
  }

  function playSeal() {
    const now = performance.now();
    if (now - motion.lastPlay < 1000) return;
    motion.lastPlay = now;
    wake();
    audio.play('play');
    dom.speech.classList.add('hidden');
    animateIllustration('brace');
    spawnSnowball();
  }

  function danceSeal() {
    const now = performance.now();
    if (now - motion.lastDance < 1500) return;
    motion.lastDance = now;
    wake();
    motion.danceStart = now;
    motion.excite = 1;
    motion.wave = 1;
    animateIllustration('dance');
    audio.play('dance');
    spawnSparkles(18, true);
    spawnHearts(2);
    addStat('mood', 8, t('vital.mood'));
    addStat('energy', 3, t('vital.energy'), false);
    say(pick(lines('dance')));
  }

  function bellyPatSeal() {
    const now = performance.now();
    if (now - motion.lastBelly < 1300) return;
    motion.lastBelly = now;
    wake();
    motion.bellyPatStart = now;
    motion.bounceStart = now;
    motion.squash = 0.05;
    motion.excite = Math.max(motion.excite, 0.7);
    animateIllustration('belly');
    audio.play('pat');
    spawnPats();
    spawnHearts(2);
    addStat('mood', 7, t('vital.mood'));
    addStat('energy', 1, t('vital.energy'), false);
    say(pick(lines('belly')));
  }

  function toggleFollow() {
    commit({follow:!state.follow});
    if (!state.follow) {
      dom.fallback.style.removeProperty('--tilt');
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    }
    syncFollowUI();
    audio.play('select');
    say(state.follow ? lines('followOn')[0] : lines('followOff')[0]);
  }

  function toggleSound() {
    commit({sound:!state.sound});
    syncSoundUI();
    audio.setEnabled(state.sound);
    if (state.sound) {
      say(lines('soundOn')[0]);
    }
  }

  /* ---------------------------------------------------------
     10. Particle feedback
     --------------------------------------------------------- */
  function anchorPoint() {
    const w = dom.stage.clientWidth;
    const h = dom.stage.clientHeight;
    return { x: w * 0.52, y: h * 0.43, w, h };
  }

  function spawnHearts(count = 4) {
    if (quietMotion()) return;
    const a = anchorPoint();
    for (let i = 0; i < count; i += 1) {
      const el = document.createElement('span');
      el.className = `fx-heart${Math.random() > 0.72 ? ' soft' : ''}`;
      el.textContent = '♥';
      el.style.left = `${a.x + rand(-70, 70)}px`;
      el.style.top = `${a.y + rand(-22, 22)}px`;
      el.style.setProperty('--heart-size', `${rand(16, 29)}px`);
      el.style.setProperty('--heart-drift', `${rand(-26, 26)}px`);
      el.style.setProperty('--heart-rise', `${rand(70, 150)}px`);
      el.style.setProperty('--heart-time', `${rand(1.1, 1.7)}s`);
      dom.fx.appendChild(el);
      window.setTimeout(() => el.remove(), 1900);
    }
  }

  function spawnSparkles(count = 8, wide = false) {
    if (quietMotion()) return;
    const a = anchorPoint();
    for (let i = 0; i < count; i += 1) {
      const el = document.createElement('span');
      el.className = 'fx-spark';
      const x = wide ? a.x + rand(-a.w * 0.33, a.w * 0.33) : a.x + rand(-90, 90);
      const y = wide ? a.y + rand(-a.h * 0.28, a.h * 0.25) : a.y + rand(-55, 55);
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.setProperty('--spark-size', `${rand(5, 11)}px`);
      el.style.setProperty('--spark-time', `${rand(0.7, 1.2)}s`);
      dom.fx.appendChild(el);
      window.setTimeout(() => el.remove(), 1400);
    }
  }

  function spawnPoof() {
    if (quietMotion()) return;
    const a = anchorPoint();
    const ring = document.createElement('span');
    ring.className = 'fx-ring';
    ring.style.left = `${a.x}px`;
    ring.style.top = `${a.y}px`;
    dom.fx.appendChild(ring);
    window.setTimeout(() => ring.remove(), 900);
    spawnSparkles(9, true);
  }

  function floatPlus(text) {
    if (quietMotion()) return;
    const a = anchorPoint();
    const el = document.createElement('span');
    el.className = 'fx-plus';
    el.textContent = text;
    el.style.left = `${a.x + rand(-30, 60)}px`;
    el.style.top = `${a.y + rand(-5, 30)}px`;
    dom.fx.appendChild(el);
    window.setTimeout(() => el.remove(), 1400);
  }

  const PAW_SVG = `<svg viewBox="0 0 32 32" aria-hidden="true">
    <g fill="#fffdf6" stroke="rgba(18,59,71,.14)" stroke-width=".8">
      <ellipse cx="16" cy="19" rx="8" ry="6.6"/>
      <circle cx="8" cy="11.5" r="2.7"/>
      <circle cx="16" cy="9" r="2.9"/>
      <circle cx="24" cy="11.5" r="2.7"/>
    </g>
  </svg>`;

  function spawnPats() {
    if (quietMotion()) return;
    const a = anchorPoint();
    const baseX = a.x;
    const baseY = a.y + a.h * 0.17;
    for (let i = 0; i < 3; i += 1) {
      const el = document.createElement('span');
      el.className = 'fx-pat';
      el.innerHTML = PAW_SVG;
      el.style.left = `${baseX + rand(-46, 46)}px`;
      el.style.top = `${baseY + rand(-10, 12)}px`;
      el.style.setProperty('--pat-delay', `${.06+i*.43}s`);
      dom.fx.appendChild(el);
      window.setTimeout(() => el.remove(), 1800);
    }
  }

  const FISH_SVG = `<svg viewBox="0 0 90 52" role="img" aria-label="小魚">
    <path d="M68 25c-8-12-22-17-38-12-8 2-14 7-17 13 3 7 10 12 19 14 15 4 28-2 36-15Z" fill="#ff9a68"/>
    <path d="M69 25c7-5 14-7 17-4 2 3-2 7-6 10 5 5 8 10 5 12-4 2-10-2-16-8Z" fill="#ff7b5c"/>
    <path d="M22 17c-1-8 3-12 9-12-1 5 1 9 5 12Z" fill="#ffc47c"/>
    <path d="M23 34c-4 6-2 11 3 13 1-5 4-8 8-9Z" fill="#ffc47c"/>
    <path d="M31 25c8 6 19 7 29 2-8 11-22 13-31 5Z" fill="#ffd3a4" opacity=".8"/>
    <circle cx="25" cy="21" r="2.6" fill="#343130"/>
    <circle cx="24.2" cy="20.2" r=".9" fill="#fff"/>
    <path d="M16 28q5 4 8 0" fill="none" stroke="#d95f49" stroke-width="1.4" stroke-linecap="round" opacity=".65"/>
    <circle cx="13" cy="11" r="3.2" fill="none" stroke="#fff" stroke-width="1.4" opacity=".55"/>
    <circle cx="7" cy="5" r="1.8" fill="none" stroke="#fff" stroke-width="1.2" opacity=".4"/>
  </svg>`;

  // Project the muzzle using the same framing as the ray-march camera.
  function catchPoint(nose=false) {
    const {w,h}=anchorPoint();
    if (!glState.started) {
      const el=$('.pup-jaw',dom.fallback).getBoundingClientRect(), rect=dom.stage.getBoundingClientRect();
      return {x:el.left+el.width/2-rect.left, y:el.top+el.height/2-rect.top-(nose?el.height:0)};
    }
    return glState.world.muzzle(w,h,nose);
  }

  function launchTreat(isFish) {
    const finish=isFish?fishCaught:snowballHit;
    if (quietMotion()) return finish();
    const {w,h}=anchorPoint();
    const end=catchPoint(!isFish);
    const el=document.createElement('div');
    el.className=isFish?'fx-fish':'fx-snowball';
    if (isFish) el.innerHTML=FISH_SVG;
    dom.fx.appendChild(el);
    const right=end.x<w*.48;
    const x0=right?w*.91:w*.09, y0=h*.70;
    const frames=Array.from({length:25},(_,i)=>{
      const t=i/24, dx=end.x-x0, dy=end.y-y0;
      const arc=(isFish?.28:.36)*h;
      const x=x0+dx*t, y=y0+dy*t-4*t*(1-t)*arc;
      const angle=isFish?Math.atan((dy+4*arc*(2*t-1))/dx)*57.3:340*t;
      const size=isFish ? .94+.18*Math.sin(t*Math.PI)-.79*Math.pow(t,10) : .95-t*.26;
      return {transform:`translate(${x}px,${y}px) translate(-50%,-50%) rotate(${angle}deg) scale(${isFish&&right?-size:size},${size})`,opacity:Math.min(1,t*9)};
    });
    if (!el.animate) { el.remove(); return finish(); }
    const anim=el.animate(frames,{duration:isFish?790:625,easing:'linear'});
    // Track a moving muzzle through an orbit or a swim, even mid-throw.
    const origin={...end};
    const track=()=>{
      if(!el.isConnected || anim.playState==='finished')return;
      const current=catchPoint(!isFish);
      const progress=anim.effect.getComputedTiming().progress||0;
      el.style.left=(current.x-origin.x)*progress+'px';
      el.style.top=(current.y-origin.y)*progress+'px';
      end.x=current.x;end.y=current.y;
      el.ownerDocument.defaultView.requestAnimationFrame(track);
    };
    if(glState.started)track();
    anim.oncancel=()=>el.remove();
    anim.onfinish=()=>{
      el.remove();
      finish();
      if(isFish || quietMotion()) return;
      const rebound=el.cloneNode();
      rebound.style.left=rebound.style.top='0px';
      dom.fx.appendChild(rebound);
      const back=Array.from({length:17},(_,i)=>{
        const t=i/16;
        const x=end.x+(right?1:-1)*w*.25*t, y=end.y+h*(.98*t*t-.81*t);
        return {transform:`translate(${x}px,${y}px) translate(-50%,-50%) scale(${.69-.28*t})`,opacity:Math.min(1,(1-t)*5)};
      });
      const toss=rebound.animate(back,{duration:550});
      toss.onfinish=toss.oncancel=()=>rebound.remove();
    };
  }
  function spawnFish(){launchTreat(true);}
  function spawnSnowball(){launchTreat(false);}

  function fishCaught() {
    motion.mouth = 1;
    motion.excite = Math.max(motion.excite, 0.9);
    motion.wave = Math.max(motion.wave, 0.55);
    motion.bounceStart = performance.now();
    animateIllustration('feed');
    audio.play('nom');
    spawnHearts(3);
    const wasHungry = state.stats.full < 40;
    addStat('full', 16, t('vital.full'));
    addStat('mood', 3, t('vital.mood'), false);
    say(wasHungry ? t('fed') : pick(lines('feed')));
    updateCompanion();
  }

  function snowballHit() {
    motion.wave = 1;
    motion.excite = 1;
    motion.bounceStart = performance.now();
    motion.squash = 0.08;
    animateIllustration('play');
    audio.play('splash');
    spawnSparkles(12);
    spawnHearts(2);
    addStat('energy', 6, t('vital.energy'));
    addStat('mood', 5, t('vital.mood'), false);
    say(pick(lines('play')));
    if (quietMotion()) return;
    const a = anchorPoint();
    const pile = document.createElement('span');
    pile.className = 'fx-snowpile';
    pile.style.left = `${a.x - 45}px`;
    pile.style.top = `${a.y + 48}px`;
    dom.fx.appendChild(pile);
    window.setTimeout(() => pile.remove(), 1000);
  }

  /* ---------------------------------------------------------
     11. Stage decoration
     --------------------------------------------------------- */
  function buildStageDecor() {
    // Bake both curtains once. A single animated transform per layer keeps them
    // independent of the WebGL frame rate and visible in illustration mode.
    function curtain(front) {
      const gradient=front?'polarMint':'polarViolet';
      const rays=[], hem=[];
      const heightAt=x=>front
        ? 176 + 49*Math.sin(x*.009+.65) + 27*Math.sin(x*.016-1.3) + 14*Math.sin(x*.029+.1)
        : 123 + 62*Math.sin(x*.007-1.35) + 35*Math.sin(x*.014+.9);
      for(let x=-130;x<=1130;x+=5) {
        const base=heightAt(x);
        const brightness=.52+.19*Math.sin(x*.042)+.12*Math.cos(x*.085)+.1*Math.sin(x*1.86);
        const rise=142+44*Math.cos(x*.032+.5)+32*Math.sin(x*.143)+(front?0:35);
        const lean=.13*(x-500)+14*Math.sin(x*.019);
        const end=base.toFixed(1);
        const next=heightAt(x+5).toFixed(1);
        // Adjacent rays share a wavy lower edge and feather out towards the zenith.
        rays.push('<path opacity="'+brightness.toFixed(2)+'" d="M'+x+' '+end+'L'+(x+5.8)+' '+next+
          'l'+(lean+1).toFixed(1)+' -'+rise.toFixed(1)+'h-8Z"/>');
        hem.push(x+','+end);
      }
      return '<g class="'+(front?'polar-front':'polar-back')+'"><g fill="url(#'+gradient+')">'+rays.join('')+
        '</g><polyline points="'+hem.join(' ')+'" fill="none" opacity=".45" stroke-width="4" stroke="currentColor"/></g>';
    }
    $('.polar-lights',dom.stage).innerHTML =
      '<svg viewBox="0 0 1000 500" preserveAspectRatio="none" focusable="false"><defs>'+
      '<linearGradient id="polarMint" x2="0" y2="1"><stop stop-color="#566aff" stop-opacity="0"/>'+
      '<stop offset=".46" stop-color="var(--beam)" stop-opacity=".20"/><stop offset=".93" stop-color="var(--beam)"/>'+
      '<stop offset="1" stop-color="#ecfff5"/></linearGradient>'+
      '<linearGradient id="polarViolet" x2="0" y2="1"><stop stop-color="#bd64ff" stop-opacity="0"/>'+
      '<stop offset=".72" stop-color="#9b6afb" stop-opacity=".63"/><stop offset="1" stop-color="#c9a5ff"/></linearGradient>'+
      '</defs>'+curtain(false)+curtain(true)+'</svg>';
    const stars = [];
    for (let i = 0; i < 20; i += 1) {
      stars.push(`<span class="stage-star" style="left:${rand(6, 94)}%;top:${rand(4, 80)}%;animation-delay:${rand(-4, 0)}s"></span>`);
    }
    dom.stageStars.innerHTML = stars.join('');

  }

  /* ---------------------------------------------------------
     12. WebGL renderer
     --------------------------------------------------------- */
// @include ocean
// @include shaders
// @include render
// @include companion
  const compactScreen=()=>window.innerWidth<=720 || window.matchMedia('(pointer: coarse)').matches;
// @include habitat
// @include journey
// @include land
// @include world
  function setupStageInteraction() {
    const stage = dom.stage;
    let pointerDown = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastY = 0;
    let activePointer = null;

    stage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button,#habitCard') || !e.isPrimary) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      pointerDown = true;
      moved = false;
      activePointer = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      lastX = e.clientX;
      lastY = e.clientY;
      dom.canvas.classList.add('dragging');
      if (e.pointerType !== 'touch' && stage.setPointerCapture) {
        try { stage.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      }
      if (state.sound) audio.ensure();
    });

    stage.addEventListener('pointermove', (e) => {
      const rect = stage.getBoundingClientRect();
      const nx = clamp(((e.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
      const ny = clamp(-(((e.clientY - rect.top) / rect.height) * 2 - 1), -1, 1);
      pointerTarget.x = nx;
      pointerTarget.y = ny;
      if (!glState.started && state.follow && !quietMotion()) dom.fallback.style.setProperty('--tilt', (nx*4)+'deg');

      if (!pointerDown || activePointer !== e.pointerId) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > 6) moved = true;
      if (glState.started && moved) {
        orbitTarget.x = clamp(orbitTarget.x - dx * 0.0055, -0.94, 0.94);
        // Let vertical touch gestures keep their native page-scroll behaviour.
        if(e.pointerType!=='touch')orbitTarget.y = clamp(orbitTarget.y + dy * 0.0045, -0.09, 0.56);
      }
    });

    const endPointer = (e) => {
      if (!pointerDown || activePointer !== e.pointerId) return;
      pointerDown = false;
      dom.canvas.classList.remove('dragging');
      if (activePointer !== null && stage.releasePointerCapture) {
        try { stage.releasePointerCapture(activePointer); } catch (err) { /* ignore */ }
      }
      activePointer = null;
      if (!moved) {
        petSeal();
      }
    };

    stage.addEventListener('pointerup', endPointer);
    stage.addEventListener('pointercancel', (e) => {
      if (activePointer !== e.pointerId) return;
      pointerDown = false;
      dom.canvas.classList.remove('dragging');
      activePointer = null;
    });

    stage.addEventListener('pointerleave', (e) => {
      if (!pointerDown && e.pointerType === 'mouse') {
        dom.fallback.style.removeProperty('--tilt');
        pointerTarget.x = 0;
        pointerTarget.y = 0;
      }
    });

    stage.addEventListener('wheel', (e) => {
      if (!glState.started || e.ctrlKey) return;
      e.preventDefault();
      zoomTarget = clamp(zoomTarget - e.deltaY * 0.0012, 0.82, 1.24);
    }, { passive: false });

    stage.addEventListener('dblclick', (e) => {
      if (e.target.closest('button')) return;
      orbitTarget.x = 0;
      orbitTarget.y = 0;
      zoomTarget = 1;
    });
  }

  /* ---------------------------------------------------------
     14. UI events
     --------------------------------------------------------- */
  function setupUI() {
    const toggle=$('#petProfile'),card=$('#habitCard');
    function displayHabit(open){
      card.hidden=!open;
      toggle.setAttribute('aria-expanded',String(open));
    }
    toggle.addEventListener('click',()=>displayHabit(card.hidden));
    function closeOutside(e){
      if(!card.hidden&&!toggle.contains(e.target)&&!card.contains(e.target))displayHabit(false);
    }
    document.addEventListener('pointerdown',closeOutside);
    document.addEventListener('focusin',closeOutside);
    dom.stage.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&!card.hidden){
        displayHabit(false);toggle.focus();e.stopPropagation();
      }
    });
    $$('[data-trick]').forEach(btn=>btn.addEventListener('click',()=>{
      const action=btn.dataset.trick, key=action==='wave'?'lastWave':'lastHop';
      const now=performance.now();
      if(now-motion[key]<1100) return;
      motion[key]=now;
      wake();
      animateIllustration(action);
      audio.play(action==='wave'?'pet':'play');
      if(action==='hop') spawnSparkles(7);
      else spawnHearts(2);
      say(ax(action)+'！',1500);
    }));
    dom.speciesGrid.addEventListener('click', (e) => {
      const card = e.target.closest('[data-species]');
      if (!card) return;
      selectSpecies(card.getAttribute('data-species'));
    });

    dom.filterRow.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-filter]');
      if (!chip) return;
      filter = chip.getAttribute('data-filter');
      $$('.filter-chip', dom.filterRow).forEach((el) => {
        el.classList.toggle('active', el === chip);
        el.setAttribute('aria-pressed',String(el === chip));
      });
      audio.play('select');
      renderSpeciesGrid();
    });

    $$('.action-btn[data-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.getAttribute('data-action');
        if (action === 'pet') petSeal();
        if (action === 'feed') feedSeal();
        if (action === 'play') playSeal();
        if (action === 'dance') danceSeal();
        if (action === 'belly') bellyPatSeal();
        if (action === 'follow') toggleFollow();
      });
    });

    if (dom.exprRow) {
      dom.exprRow.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-expr]');
        if (!btn) return;
        setExpression(btn.getAttribute('data-expr'));
      });
    }

    if (dom.langSelect) {
      dom.langSelect.addEventListener('change', () => {
        setLanguage(dom.langSelect.value);
      });
    }

    $('#quickLibrary').addEventListener('click',()=>openLibrary());
    if (dom.libraryBtn) {
      dom.libraryBtn.addEventListener('click', () => openLibrary());
    }
    if (dom.libraryClose) {
      dom.libraryClose.addEventListener('click', closeLibrary);
    }
    if (dom.libraryDialog) {
      dom.libraryDialog.addEventListener('click', (e) => {
        if (e.target === dom.libraryDialog) closeLibrary();
      });
    }
    if (dom.libSearch) {
      dom.libSearch.addEventListener('input', () => {
        libraryQuery = dom.libSearch.value;
        renderLibraryList();
      });
    }
    if (dom.libList) {
      dom.libList.addEventListener('click', (e) => {
        const item = e.target.closest('[data-lib]');
        if (item) selectLibraryArticle(item.getAttribute('data-lib'));
      });
    }
    if (dom.libArticle) {
      dom.libArticle.addEventListener('click',atlasClick);
      dom.libArticle.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-lib-pet]');
        if (!btn) return;
        selectSpecies(btn.getAttribute('data-lib-pet'));
        closeLibrary();
      });
    }
    if (dom.libPrev) {
      dom.libPrev.addEventListener('click', () => libraryStep(-1));
    }
    if (dom.libNext) {
      dom.libNext.addEventListener('click', () => libraryStep(1));
    }

    dom.detailCard.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-detail-action]');
      if (!btn) return;
      const action = btn.getAttribute('data-detail-action');
      if (action === 'pet') petSeal();
      if (action === 'compare') openJournal('compare');
      if (action === 'read') openLibrary(state.speciesId);
      if (action === 'random') { randomSpecies(); $('[data-detail-action="random"]').focus({preventScroll:true}); }
    });

    dom.soundBtn.addEventListener('click', toggleSound);

    dom.desktopBtn.addEventListener('click', enterDesktopMode);
    dom.exitDesktop.addEventListener('click', () => pipWindow ? returnFromPip() : exitDesktopMode());

    dom.aboutBtn.addEventListener('click', openAbout);
    dom.dialogClose.addEventListener('click', closeAbout);
    dom.aboutDialog.addEventListener('click', (e) => {
      if (e.target === dom.aboutDialog) closeAbout();
    });

    document.addEventListener('keydown', (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || $('#journal').open) return;
      if (e.target.matches('input, textarea, select, [contenteditable="true"]')) return;
      if (dom.aboutDialog.open && e.key !== 'Escape') return;
      if (dom.libraryDialog && dom.libraryDialog.open && e.key !== 'Escape') return;
      if (e.key !== 'Escape' && e.target.closest('button, a, [role="button"]')) return;
      if (e.code === 'Space') {
        e.preventDefault();
        petSeal();
      } else if (e.key === 'f' || e.key === 'F') {
        feedSeal();
      } else if (e.key === 'p' || e.key === 'P') {
        playSeal();
      } else if (e.key === 'd' || e.key === 'D') {
        danceSeal();
      } else if (e.key === 'b' || e.key === 'B') {
        bellyPatSeal();
      } else if (e.key === 'Escape') {
        if (dom.aboutDialog.open) closeAbout();
        else if (document.body.classList.contains('desktop-mode')) exitDesktopMode();
      }
    });

    window.addEventListener('resize', () => {
      resizeGL();
    });

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(() => resizeGL());
      ro.observe(dom.stage);
    }

    document.addEventListener('visibilitychange', () => {
      glState.lastTime = 0;
      if (!document.hidden) { refreshFromStorage(); updateCompanion(); }
    });
    document.addEventListener('pointerdown', () => {
      if (state.sound) audio.ensure();
    }, { once:true });
    window.setInterval(() => {
      if (!stageVisible()) return;
      if (resting) return;
      commit({tick:Date.now()});
      updateVitals();
      updateCompanion();
      if (!document.querySelector('dialog[open]') && !quietMotion() && dom.speech.classList.contains('hidden')) {
        if(journey.pose.dream>.35)return;
        say(careHint() || petRoutines[state.speciesId].lines[LOCALE_ORDER.indexOf(state.lang)]);
      }
    },45000);
  }

  function closeAbout() {
    if (typeof dom.aboutDialog.close === 'function') {
      dom.aboutDialog.close();
    } else {
      dom.aboutDialog.removeAttribute('open');
    }
  }

  function openAbout() {
    audio.play('select');
    if (typeof dom.aboutDialog.showModal === 'function') {
      if (!dom.aboutDialog.open) dom.aboutDialog.showModal();
    } else {
      dom.aboutDialog.setAttribute('open', '');
    }
  }

  function enterDesktopMode() {
    document.body.classList.add('desktop-mode');
    dom.exitDesktop.hidden = false;
    audio.play('select');
    say(lines('desktop')[0], 4200);
    window.setTimeout(resizeGL,80);
    showToast(t('toast.desktop'), 3000);
  }

  function exitDesktopMode() {
    document.body.classList.remove('desktop-mode');
    dom.exitDesktop.hidden = true;
    window.setTimeout(resizeGL, 80);
    audio.play('select');
  }

  /* ---------------------------------------------------------
     15. Boot
     --------------------------------------------------------- */
  function boot() {
    const sp = currentSpecies();
    applySpeciesVisual(sp, true);
    buildStageDecor();
    habitat.setup();
    applyI18n();
    renderLangOptions();
    renderExpressions();
    syncExpressionUI();
    habitat.sync();
    setupCompanion();
    renderAll();
    updateLibraryRead();
    setupUI();
    setupStageInteraction();
    setupRenderer();

    dom.speech.classList.add('hidden');
    window.setTimeout(() => {
      if (speechTimer || document.querySelector('dialog[open]')) return;
      if (careHint()) say(careHint());
      else if (state.collected.length === SPECIES.length) {
        say(lines('all20')[0], 5000);
      } else {
        say(lines('hello')[0], 5000);
      }
    }, 1600);

  }

  boot();
})();


