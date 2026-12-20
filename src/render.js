  const glState = {
    gl: null,
    program: null,
    uniforms: {},
    dpr: 0,
    maxDpr: 0,
    rafOwner: window,
    started: false, compiling: null,
    raf: 0,
    lastTime: 0,
    frames: 0,
    fpsClock: 0,
    lastQualityCheck: 0, lastBusy: 0, scrollUntil: 0,
    mobile: false, compact: false, limit: 0, nextFrame: 0,
    width: 0,
    height: 0,
    visible: true
  };

  function compileShader(gl, type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  }

  function finishLoading(delay = 0) {
    window.setTimeout(() => {
      dom.loading.classList.add('is-done');
      window.setTimeout(() => {
        if (!dom.loading) return;
        dom.loading.style.display = 'none';
        if (dom.loading.parentNode) dom.loading.remove();
      }, 650);
    }, delay);
  }

  function animateIllustration(action) {
    if (quietMotion()) return;
    const icon = document.querySelector('[data-action="'+action+'"] svg');
    if(icon) icon.animate?.({transform:['scale(1)','scale(1.25) rotate(-10deg)','scale(.95)','none']},{duration:390,easing:'ease-out'});
    if (glState.started) return;
    const seal = $('#fallbackSeal svg > g');
    if (!seal?.animate) return;
    const act=(selector,poses,duration,delay=0)=>{
      const part=selector?seal.querySelector(selector):seal;
      part.getAnimations().forEach(a=>a.cancel());
      part.animate({transform:['none',...poses,action==='dance'&&!selector?'rotate(-360deg)':'none']},{duration,delay,easing:'ease-in-out'});
    };
    const both=(angles,duration)=>{
      for(const [side,sign] of [['l',-1],['r',1]]) act('.flipper-'+side,angles.map(n=>'rotate('+sign*n+'deg)'),duration);
    };
    switch(action){
      case 'pet':
        act('.pup-head',['translateY(8px) rotate(-7deg)','rotate(5deg)'],540);
        for(const eye of ['.left-eye','.right-eye']) act(eye,['scaleY(.08)','scaleY(.09)'],530);
        break;
      case 'reach':
        act('.pup-head',['translateY(-9px) rotate(5deg)','translateY(-19px) rotate(-6deg)'],980);
        seal.querySelector('.pup-jaw').animate({opacity:[0,1,1,0]},{duration:440,delay:427});
        break;
      case 'feed':
        act('.pup-head',['translateY(10px)','translateY(-3px)','translateY(6px)'],460);
        break;
      case 'brace':
        act('', ['translateY(7px) scale(1.04,.94)','translateY(-6px)'],690);
        both([-32,-60],690);break;
      case 'play':
        act('', ['translateY(-22px) rotate(6deg)','scale(1.05,.93)','translateY(-4px)'],670);
        act('.pup-head',['rotate(11deg)','rotate(-6deg)'],520);break;
      case 'dance':
        act('', ['translateY(-16px) rotate(-50deg)','translateY(-34px) rotate(-175deg)','translateY(-14px) rotate(-310deg)'],1190);
        both([-45,-60,-40],1190);break;
      case 'belly':
        both([-20,107,16,107,10,107],1280);
        act('.pup-head',['rotate(-4deg)','translateY(8px)','rotate(4deg)','translateY(6px)'],1280);break;
      case 'wave':
        act('.flipper-r',['rotate(-74deg)','rotate(-118deg)','rotate(-65deg)','rotate(-113deg)','rotate(-65deg)'],1100);
        act('.pup-head',['rotate(-9deg)','rotate(-7deg)'],1000);break;
      case 'hop':
        act('', ['scale(1.08,.88)','translateY(-45px) scale(.95,1.06)','translateY(-55px)','scale(1.06,.93)','translateY(-7px)'],920);
        both([-10,-65,-15],900);break;
    }
  }

  function stageVisible() {
    return !dom.stage.ownerDocument.hidden;
  }

  function updateFallback() {
    const sp = currentSpecies();
    const svg = $('svg',dom.fallback);
    svg.style.setProperty('--fur',sp.bodyHex);
    svg.style.setProperty('--tummy',sp.bellyHex);
    const expr = resting ? 'sleepy' : state.expression;
    dom.fallback.dataset.face = expr;
    dom.fallback.style.setProperty('--tilt','0deg');
    dom.fallback.setAttribute('aria-label', spName(sp) + ' · ' + t('expr.' + expr));
  }

  function renderMode() {
    const three = glState.started;
    const coarse = compactScreen();
    dom.canvas.hidden = !three;
    dom.fallback.hidden = three;
    dom.stage.toggleAttribute('data-scene3d',three);
    $('#swimBtn').hidden=!three;
    if(!three)habitat.schedule();
    dom.fallback.setAttribute('aria-hidden',String(three));
    dom.zeroClipBadge.textContent = t(three ? 'badge.rt3d' : 'badge.2d');
    dom.stageHint.textContent = t(!three ? 'hint.2d' : coarse ? 'hint.mobile' : 'hint.desktop');
    updateFallback();
  }

  function stopFrames() {
    glState.rafOwner.cancelAnimationFrame(glState.raf);
    glState.raf = 0;
    glState.lastTime = glState.frames = glState.fpsClock = 0;
  }

  function startFrames() {
    stopFrames();
    if (!glState.started || (!pipWindow && (!glState.visible || document.hidden || document.querySelector('dialog[open]')))) return;
    glState.rafOwner = dom.stage.ownerDocument.defaultView;
    glState.raf = glState.rafOwner.requestAnimationFrame(renderFrame);
  }

  function fallbackTo2D(message) {
    if (message) console.warn(message);
    stopFrames();
    glState.world = glState.gl = glState.program = null;
    glState.compiling = null;
    glState.started = false;
    glState.width = glState.height = 0;
    renderMode();
    if (dom.loading.isConnected) {
      dom.loadingText.textContent = t('fallback.loading');
      finishLoading();
    }
  }

  function setupRenderer() {
    dom.canvas.addEventListener('webglcontextlost', event => {
      event.preventDefault();
      fallbackTo2D();
    });
    dom.canvas.addEventListener('webglcontextrestored', initGL);
    window.addEventListener('resize', renderMode);
    if(typeof IntersectionObserver==='function'){
      new IntersectionObserver(([entry])=>{
        glState.visible=entry.isIntersecting;
        if(!pipWindow)startFrames();
      }).observe(dom.stage);
    }
    // Stop requesting frames altogether while the scene is covered. Observe
    // the open attribute so native Escape/back actions resume the game too.
    const modalChanges=new MutationObserver(()=>{if(!pipWindow)startFrames()});
    for(const dialog of document.querySelectorAll('dialog')){
      modalChanges.observe(dialog,{attributes:true,attributeFilter:['open']});
    }
    document.addEventListener('visibilitychange',()=>{if(!pipWindow)startFrames()});
    window.addEventListener('scroll',()=>{
      if(glState.compact)glState.scrollUntil=performance.now()+135;
    },{passive:true});
    initGL();
  }

  async function initGL() {
    const canvas = dom.canvas;
    let gl = null;
    try {
      gl = canvas.getContext('webgl', {
        alpha: true,
        antialias: false,
        depth: true,
        stencil: true,
        premultipliedAlpha: false,
        powerPreference: 'default'
      }) || canvas.getContext('experimental-webgl');
    } catch (err) {
      gl = null;
    }
    if (!gl) {
      fallbackTo2D('WebGL unavailable');
      return;
    }

    const session={};
    glState.compiling=session;
    try {
      // The water pass needs both per-pixel depth and a seal silhouette.
      // Use the tinted overlay path when either facility is unavailable.
      const depthOutput=gl.getContextAttributes().stencil && Boolean(gl.getExtension('EXT_frag_depth'));
      const header=depthOutput?'#extension GL_EXT_frag_depth : enable\n#define HAS_DEPTH 1\n':'';
      glState.mobile=compactScreen();
      const profile=glState.mobile?'#define MOBILE_SCENE 1\n':'';
      const parallel=glState.mobile && gl.getExtension('KHR_parallel_shader_compile');
      const programs=linkWorld(gl,header+profile+FRAGMENT_SHADER);
      const pending=Object.values(programs);
      if(parallel){
        const deadline=performance.now()+8000;
        while(performance.now()<deadline && pending.some(p=>!gl.getProgramParameter(p,parallel.COMPLETION_STATUS_KHR))){
          await new Promise(resolve=>window.requestAnimationFrame(resolve));
          if(session!==glState.compiling || gl.isContextLost())return;
        }
      }
      for(const p of pending){
        if(!gl.getProgramParameter(p,gl.LINK_STATUS)){
          const logs=gl.getAttachedShaders(p).map(shader=>gl.getShaderInfoLog(shader));
          throw Error([gl.getProgramInfoLog(p),...logs].filter(Boolean).join('\n')||'Shader link failed');
        }
      }
      const program=programs.seal;
      gl.useProgram(program);

      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
        -1, -1,
        3, -1,
        -1, 3
      ]), gl.STATIC_DRAW);
      const pos = gl.getAttribLocation(program, 'aPosition');
      gl.enableVertexAttribArray(pos);
      gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

      gl.enable(gl.DEPTH_TEST);
      gl.disable(gl.CULL_FACE);
      glState.world=makeWorld(gl,programs,buffer,depthOutput);
      gl.disable(gl.BLEND);
      gl.clearColor(0, 0, 0, 0);

      const names = [
        'uTime', 'uLight', 'uAurora', 'uPolarTint', 'uPointer', 'uPet', 'uExcite',
        'uWave', 'uSpinC', 'uSpinS', 'uBounce', 'uSquash', 'uEyeOpen',
        'uMouth', 'uFollow', 'uFur', 'uBelly', 'uAccent', 'uPattern',
        'uGirth', 'uSnout', 'uEye', 'uWhisker', 'uTrunk', 'uHood',
        'uFaceDark', 'uSmile', 'uBlushAmt', 'uBrowAngry', 'uBrowRaise', 'uWink',
        'uRockC', 'uRockS', 'uBreath', 'uHeadYC', 'uHeadYS', 'uHeadZC', 'uHeadZS',
        'uGesture', 'uHeadBob', 'uTailC', 'uTailS', 'uWaveC', 'uWaveS', 'uWaveC2', 'uWaveS2'
      ];
      const uniforms = {};
      names.forEach((name) => {
        uniforms[name] = gl.getUniformLocation(program, name);
      });

      glState.gl = gl;
      glState.program = program;
      glState.uniforms = uniforms;
      glState.compiling = null;
      glState.started = true;
      resizeGL();
      updateMotion(performance.now(), 0.016);
      glState.world.render(journey.pose,0,0);
      if (gl.isContextLost()) return fallbackTo2D();
      renderMode();
      startFrames();
      if (dom.loading.isConnected) finishLoading(220);
    } catch (err) {
      console.error(err);
      fallbackTo2D('Unable to initialise the seal shader.');
    }
  }

  // Limit the drawing buffer, not the CSS size of the stage or its controls.
  // In landscape a DPR cap alone is still too costly for a phone or tablet.
  function resizeGL() {
    const gl = glState.gl;
    if (!gl) return;
    const w = Math.max(1, dom.stage.clientWidth);
    const h = Math.max(1, dom.stage.clientHeight);
    const host = dom.stage.ownerDocument.defaultView;
    const compact = glState.mobile || host.innerWidth<=720;
    const maxPixels = state.lowPower ? 104000 : 218000;
    const cap = Math.min(host.devicePixelRatio || 1, compact
      ? Math.min(state.lowPower ? .80 : 1.12, Math.sqrt(maxPixels/(w*h)))
      : state.lowPower ? 1 : 1.55);
    if (glState.maxDpr !== cap || glState.compact!==compact || glState.eco!==state.lowPower) {
      glState.compact=compact;
      glState.eco=state.lowPower;
      glState.maxDpr=cap;
      glState.dpr=compact ? Math.min(1,cap) : cap;
      glState.frames=glState.fpsClock=glState.lastQualityCheck=0;
      glState.lastBusy=performance.now();
    }
    const pixelW = Math.max(1, Math.round(w * glState.dpr));
    const pixelH = Math.max(1, Math.round(h * glState.dpr));
    if (glState.width === pixelW && glState.height === pixelH) return;
    glState.width = pixelW;
    glState.height = pixelH;
    dom.canvas.width = pixelW;
    dom.canvas.height = pixelH;
    gl.viewport(0, 0, pixelW, pixelH);
  }

  function adaptResolution(now,elapsed,fpsLimit) {
    const s=glState;
    if (elapsed<=0 || elapsed>.4 || fpsLimit<60 || dom.loading.isConnected) {
      s.frames=s.fpsClock=0;
      return;
    }
    s.frames++;
    s.fpsClock+=elapsed;
    const mobile=s.compact;
    if(s.fpsClock<(mobile?1.15:3))return;
    const fps=s.frames/s.fpsClock;
    s.frames=s.fpsClock=0;
    const max=s.maxDpr;
    // Lower quickly on a slow GPU. Require sustained spare time before
    // stepping back up so resizing buffers doesn't become a source of jank.
    let next=s.dpr;
    if(mobile){
      const min=max*.58;
      if(fps<32) next=Math.max(min,s.dpr*(fps<21 ? .73 : .87));
      else if(fps<43) next=Math.max(min,s.dpr*.94);
      if(fps<53)s.lastBusy=now;
      else if(now-s.lastBusy>5200 && now-s.lastQualityCheck>5100) next=Math.min(max,s.dpr+.07);
    }else if(now-s.lastQualityCheck>=5000){
      next=clamp(s.dpr+(fps<34 ? -.14 : fps>53 ? .08 : 0),Math.min(max,.75),max);
    }
    if(Math.abs(next-s.dpr)>.009){
      s.dpr=next;s.lastQualityCheck=now;
      resizeGL();
    }
  }

  function updateMotion(now, dt) {
    const still = quietMotion();
    const q = journey.advance(dt,habitat.current.weather,habitat.current.site,visual.current.girth);
    const seconds = still ? 0 : now * 0.001;

    motion.petPulse *= Math.exp(-dt * 2.1);
    motion.excite *= Math.exp(-dt * 1.5);
    motion.wave *= Math.exp(-dt * 2.0);
    motion.mouth *= Math.exp(-dt * 3.4);
    motion.squash *= Math.exp(-dt * 6.0);

    if (!still && now > motion.nextBlink && now - motion.blinkStart > 320) {
      motion.blinkStart = now;
      motion.nextBlink = now + rand(3200, 6200);
    }
    let blinkOpen = 1;
    const blinkAge = now - motion.blinkStart;
    if (blinkAge < 190) {
      const p = blinkAge / 190;
      blinkOpen = 1 - Math.sin(p * Math.PI) * 0.94;
    }

    let bounce = 0;
    if (!still && motion.bounceStart) {
      const age = (now - motion.bounceStart) / 1000;
      if (age < 0.78) {
        bounce = Math.abs(Math.sin(age / 0.78 * Math.PI * 1.5)) * 0.085 * (1 - age / 0.78);
      } else {
        motion.bounceStart = 0;
      }
    }

    let spinAngle = 0;
    if (!still && motion.danceStart) {
      const age = (now - motion.danceStart) / 1000;
      const duration = 1.35;
      if (age < duration) {
        spinAngle = (.5 - .5*Math.cos(Math.PI*age/duration)) * Math.PI * 2;
      } else {
        motion.danceStart = 0;
      }
    }

    const pointerEase = 1 - Math.exp(-dt * 7);
    pointerSmooth.x = lerp(pointerSmooth.x, pointerTarget.x, pointerEase);
    pointerSmooth.y = lerp(pointerSmooth.y, pointerTarget.y, pointerEase);
    orbit.x = lerp(orbit.x, orbitTarget.x, 1 - Math.exp(-dt * 10));
    orbit.y = lerp(orbit.y, orbitTarget.y, 1 - Math.exp(-dt * 10));
    zoom = lerp(zoom, zoomTarget, 1 - Math.exp(-dt * 9));
    /* Tween expression floats toward the selected preset. */
    const exprTarget = resting ? EXPRESSIONS.sleepy : EXPRESSIONS[state.expression] || EXPRESSIONS.happy;
    const exprEase = 1 - Math.exp(-dt * 6);
    for (const key of Object.keys(exprState)) {
      exprState[key] = lerp(exprState[key], exprTarget[key], exprEase);
    }

    const envelope = (start,duration)=>{
      const t=(now-start)/duration;
      return still || t<=0 || t>=1 ? 0 : Math.sin(Math.PI*t);
    };
    const chew=envelope(motion.lastFeed+780,510);
    const reach=envelope(motion.lastFeed+170,710);
    const brace=envelope(motion.lastPlay,630);
    const bump=envelope(motion.lastPlay+610,490);
    const nuzzle=envelope(motion.lastPet,700);
    const hello=envelope(motion.lastWave,1180);
    const flight=still ? -1 : (now-motion.lastHop-160)/570;
    const hop=flight>0 && flight<1 ? 4*flight*(1-flight) : 0;
    const land=envelope(motion.lastHop,190)+envelope(motion.lastHop+710,200);
    let pat=0, lift=0;
    if (!still && motion.bellyPatStart) {
      const t=(now-motion.bellyPatStart)/1330;
      if(t<1 && t>=0){
        lift=Math.min(1,Math.sin(t*Math.PI)*2.6);
        pat=lift*Math.pow(Math.sin(t*Math.PI*3),2);
      } else motion.bellyPatStart=0;
    }
    const rockAngle=pat*.14+hello*.18-.1*nuzzle;
    const follow = state.follow && !still && !resting ? 1-q.dream : 0;
    const headYaw = q.gaze+pointerSmooth.x*.105*follow*(1-q.look)+Math.sin(seconds*.58)*.015-.22*nuzzle+.16*bump;
    const headTilt = .225*q.gaze+.064*q.rock-pointerSmooth.y*.055*follow+Math.sin(seconds*.71+1.2)*.012+.22*hello-.18*pat;
    const headBob = -.142*q.dream*(1-q.bask)+.056*q.look-.121*q.bask+.012*q.rock+(personality()==='curious' ? .018 : .010)*Math.sin(seconds*1.35)
      + motion.excite*.016*Math.sin(seconds*7.4) +.102*reach +.031*chew*Math.sin((now-motion.lastFeed)*.033)
      -.054*brace+.08*bump-.038*nuzzle+.034*pat;
    const tailAngle = .14*q.rock+.39*q.stroke+.26*q.arc+.18*q.spring+(personality()==='playful' ? .13 : .075)*Math.sin(seconds*1.55)+motion.excite*.20*Math.sin(seconds*8.2)+.24*hop;
    const flap=still?0:.79*q.spring-.82*q.squash-1.41*q.bask+.16*q.rock;
    const waveAngle = .24+flap-.34*q.swim+.44*q.stroke+.68*q.arc + (still ? 0 : motion.wave*.92) + .92*hop + .65*brace;
    const waveAngle2 = -.20-flap+.34*q.swim-.44*q.stroke-.68*q.arc - (still ? 0 : motion.wave*.30) - .92*hop - .65*brace - hello*(1.36+.52*Math.cos((now-motion.lastWave)*.019));
    bounce+=.19*hop+.065*bump+.012*lift;
    const tired = state.stats.energy < 40 && state.expression === 'happy';
    const eyeOpen = resting ? 0.06 : lerp(clamp(
      blinkOpen * (1-.77*q.bask) * (1-.75*q.inhale) * (1-2.8*Math.max(0,q.squash)) * (1 - motion.petPulse * 0.94) * (1 - motion.excite * 0.08) * exprState.eyeFactor + exprState.eyesWide,
      0.06, 1.35
    ),.035,q.dream);
    const mouth = (1-q.dream)*clamp(Math.max(motion.mouth, exprState.mouthOpen,reach,chew*(.5+.5*Math.cos((now-motion.lastFeed)*.033))), 0, 1);
    const breath = 1 + lerp(.012*Math.sin(seconds*1.5),.042*Math.sin(q.time*1.24),q.dream)+.069*q.inhale+.03*q.rock;
    const spinC = Math.cos(spinAngle);
    const spinS = Math.sin(spinAngle);
    const rockC = Math.cos(rockAngle);
    const rockS = Math.sin(rockAngle);

    const gl = glState.gl;
    if (!gl) return;
    const u = glState.uniforms;
    glState.lift=bounce; glState.spin=spinAngle;
    gl.uniform1f(u.uTime, seconds);
    gl.uniform1f(u.uAurora, motion.aurora ? (still || state.lowPower ? 1 : 2) : 0);
    gl.uniform3fv(u.uLight,habitat.light);
    gl.uniform3fv(u.uPolarTint,motion.polarTint);
    gl.uniform2f(u.uPointer, pointerSmooth.x, pointerSmooth.y);
    gl.uniform1f(u.uPet, motion.petPulse);
    gl.uniform1f(u.uExcite, motion.excite);
    gl.uniform1f(u.uWave, motion.wave);
    gl.uniform1f(u.uSpinC, spinC);
    gl.uniform1f(u.uSpinS, spinS);
    gl.uniform1f(u.uRockC, rockC);
    gl.uniform1f(u.uRockS, rockS);
    gl.uniform1f(u.uBounce, bounce);
    gl.uniform1f(u.uSquash, still ? 0 : motion.squash+q.squash+.105*land+.06*brace+.042*pat);
    gl.uniform3f(u.uGesture, lift, pat, .22*reach-.17*bump+.11*hop+.158*q.breath+.074*q.spring+.11*q.look-.24*q.bask-.136*q.dream*(1-q.bask));
    gl.uniform1f(u.uEyeOpen, tired ? eyeOpen * 0.60 : eyeOpen);
    gl.uniform1f(u.uMouth, mouth);
    gl.uniform1f(u.uFollow, follow);
    gl.uniform3f(u.uFur, visual.current.fur[0], visual.current.fur[1], visual.current.fur[2]);
    gl.uniform3f(u.uBelly, visual.current.belly[0], visual.current.belly[1], visual.current.belly[2]);
    gl.uniform3f(u.uAccent, visual.current.accent[0], visual.current.accent[1], visual.current.accent[2]);
    gl.uniform1i(u.uPattern, visual.pattern);
    gl.uniform1f(u.uGirth, visual.current.girth);
    gl.uniform1f(u.uSnout, visual.current.snout);
    gl.uniform1f(u.uEye, visual.current.eye);
    gl.uniform1f(u.uWhisker, visual.current.whisker);
    gl.uniform1f(u.uTrunk, visual.current.trunk);
    gl.uniform1f(u.uHood, visual.current.hood);
    gl.uniform1f(u.uFaceDark, visual.current.faceDark);
    gl.uniform1f(u.uSmile, exprState.smile+.21*q.spring+.47*q.bask);
    gl.uniform1f(u.uBlushAmt, exprState.blush+.25*q.bask);
    gl.uniform1f(u.uBrowAngry, exprState.angry);
    gl.uniform1f(u.uBrowRaise, exprState.browRaise);
    gl.uniform1f(u.uWink, exprState.wink);
    gl.uniform1f(u.uBreath, breath);
    gl.uniform1f(u.uHeadYC, Math.cos(headYaw));
    gl.uniform1f(u.uHeadYS, Math.sin(headYaw));
    gl.uniform1f(u.uHeadZC, Math.cos(headTilt));
    gl.uniform1f(u.uHeadZS, Math.sin(headTilt));
    gl.uniform1f(u.uHeadBob, headBob+.034*q.stroke+.058*q.swim+.072*q.breath+.036*q.inhale+.029*q.spring-.15*q.squash);
    gl.uniform1f(u.uTailC, Math.cos(tailAngle));
    gl.uniform1f(u.uTailS, Math.sin(tailAngle));
    gl.uniform1f(u.uWaveC, Math.cos(waveAngle));
    gl.uniform1f(u.uWaveS, Math.sin(waveAngle));
    gl.uniform1f(u.uWaveC2, Math.cos(waveAngle2));
    gl.uniform1f(u.uWaveS2, Math.sin(waveAngle2));
  }

  function updateVisualTween(dt) {
    const ease = 1 - Math.exp(-dt * 5.2);
    const cur = visual.current;
    const target = visual.target;
    for (const key of ['fur', 'belly', 'accent']) {
      for (let i = 0; i < 3; i += 1) cur[key][i] = lerp(cur[key][i], target[key][i], ease);
    }
    for (const key of ['girth', 'snout', 'eye', 'whisker', 'trunk', 'hood', 'faceDark']) {
      cur[key] = lerp(cur[key], target[key], ease);
    }
  }

  function renderFrame(stamp) {
    const s=glState;
    if (!s.started) return;
    s.raf=s.rafOwner.requestAnimationFrame(renderFrame);
    if (!stageVisible()) {
      s.lastTime=s.nextFrame=0;
      return;
    }
    // Use the display's clock for pacing even when a late callback arrives.
    // Keep simulation deltas in real seconds and don't catch up after a pause.
    const now=performance.now();
    const fpsLimit=quietMotion()?12:state.lowPower||resting?20:
      s.compact && (now<s.scrollUntil || journey.pose.dream>.7)?30:60;
    const interval=1000/fpsLimit;
    if(s.lastTime && s.limit===fpsLimit && stamp<s.nextFrame-.8)return;
    const elapsed=s.lastTime? (stamp-s.lastTime)/1000 : 0;
    s.nextFrame=(!s.lastTime || s.limit!==fpsLimit || stamp-s.nextFrame>=interval)
      ? stamp+interval : s.nextFrame+interval;
    s.limit=fpsLimit;
    s.lastTime=stamp;
    const dt=clamp(elapsed || .016,.001,.16);
    updateVisualTween(dt);
    updateMotion(now,dt);
    if (!s.gl || s.gl.isContextLost()) return;
    // Resizing clears the buffer. Do it before this frame's draw.
    adaptResolution(stamp,elapsed,fpsLimit);
    s.world.render(journey.pose,s.lift,s.spin);
  }
