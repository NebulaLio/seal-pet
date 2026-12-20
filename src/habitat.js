  // Place names come from the same representative sites as the field guide.
  // The weather choices and relief are artistic scenarios, never observations.
  const habitat = (() => {
    const scene = (site,relief,shore,weather,pole='',startDark=false) =>
      ({site,relief,shore,weather:weather.split(' '),pole,startDark});
    const sites = {
      'harbor-seal': scene('Alaska','fjord','slate','clear mist rain','north',true),
      'spotted-seal': scene('Okhotsk','strait','pans','mist clear snow','north'),
      'ringed-seal': scene('Beaufort','hummocks','hole','snow clear drift','north',true),
      'saimaa-ringed-seal': scene('Saimaa','pine','granite','mist clear rain','north'),
      'baikal-seal': scene('Baikal','taiga','glass','clear snow mist'),
      'caspian-seal': scene('North Caspian','steppe','plates','mist snow clear'),
      'ribbon-seal': scene('Bering','range','pack','snow clear mist','north',true),
      'harp-seal': scene('Newfoundland','shelf','pans','clear snow drift','north'),
      'hooded-seal': scene('Davis Strait','bergs','pack','mist clear snow','north',true),
      'bearded-seal': scene('Chukchi','sound','plates','drift mist clear','north'),
      'grey-seal': scene('Britain','cliffs','shingle','rain clear mist'),
      'mediterranean-monk-seal': scene('Aegean','grotto','limestone','clear breeze rain'),
      'hawaiian-monk-seal': scene('Hawaiʻi','volcano','coral','breeze clear rain'),
      'caribbean-monk-seal': scene('Serranilla Bank','cay','sand','clear breeze rain'),
      'northern-elephant-seal': scene('Point Reyes','bluff','dune','mist clear rain'),
      'southern-elephant-seal': scene('South Georgia','glacier','basalt','breeze snow mist','south'),
      'leopard-seal': scene('Heard Island','caldera','basalt','snow mist clear','south'),
      'weddell-seal': scene('McMurdo Sound','massif','fast','clear snow drift','south',true),
      'crabeater-seal': scene('Ross Sea','tabular','pans','drift snow clear','south'),
      'ross-seal': scene('E Weddell Sea','ridges','pack','snow drift clear','south')
    };
    const copy = {
      fjord:['雪峰下的潮間帶礁岩','雪峰下的潮间带礁岩','Tidal rocks below snowy peaks','雪山を望む潮間帯の岩場'],
      strait:['沿岸山地外的碎冰','沿岸山地外的碎冰','Broken ice off a mountainous coast','山あいの海岸と流氷'],
      hummocks:['積雪下的海冰呼吸孔','积雪下的海冰呼吸孔','Breathing hole in snow-covered sea ice','雪に覆われた海氷の呼吸穴'],
      pine:['針葉林環繞的湖岸岩台','针叶林环绕的湖岸岩台','Lakeside rocks and conifers','針葉樹に囲まれた湖畔の岩場'],
      taiga:['冰封湖面的裂紋與氣泡','冰封湖面的裂纹与气泡','Fractures and bubbles in lake ice','凍った湖面の亀裂と気泡'],
      steppe:['冬季淺水區的薄冰','冬季浅水区的薄冰','Winter ice in shallow water','冬の浅瀬を覆う氷'],
      range:['遠山下的春季浮冰','远山下的春季浮冰','Spring floes below distant peaks','山を望む春の流氷'],
      shelf:['大西洋上的雪白冰盤','大西洋上的雪白冰盘','Snowy North Atlantic floes','北大西洋に浮かぶ雪の氷盤'],
      bergs:['冰山之間的漂流海冰','冰山之间的漂流海冰','Drift ice among icebergs','氷山の間を漂う海氷'],
      sound:['大陸棚上的破碎海冰','大陆架上的破碎海冰','Broken ice over the shelf','大陸棚の上の割れた海氷'],
      cliffs:['海崖下的礫石灘','海崖下的砾石滩','Shingle below sea cliffs','海食崖の下の小石浜'],
      grotto:['海蝕洞裡的沙石灘','海蚀洞里的沙石滩','A beach inside a sea cave','海食洞の奥の砂礫浜'],
      volcano:['火山島的淺海沙灘','火山岛的浅海沙滩','Shallows beside a volcanic island','火山島の砂浜と浅瀬'],
      cay:['低平島礁的沙岸','低平岛礁的沙岸','A low, sandy reef island','低いサンゴ礁の島と砂浜'],
      bluff:['太平洋岸的岬角與沙灘','太平洋岸的岬角与沙滩','A Pacific headland and surf beach','太平洋に面した岬と砂浜'],
      glacier:['冰川前的黑礫灘','冰川前的黑砾滩','Dark pebbles below a glacier','氷河のふもとの黒い小石浜'],
      caldera:['火山島的冬季海灘','火山岛的冬季海滩','Winter beach on a volcanic island','火山島の冬の浜辺'],
      massif:['固定海冰上的呼吸孔','固定海冰上的呼吸孔','A breathing hole in fast ice','定着氷に開いた呼吸穴'],
      tabular:['桌狀冰山與碎浮冰','桌状冰山与碎浮冰','Tabular icebergs and floes','卓状氷山と流氷'],
      ridges:['海冰擠壓隆起的冰脊','海冰挤压隆起的冰脊','Pressure ridges in the pack ice','海氷が押し合ってできた氷丘'],
      weather:['模擬天氣','模拟天气','Simulated weather','天気の演出'],
      clear:['晴朗','晴朗','Clear','晴れ'], mist:['薄霧','薄雾','Mist','薄霧'],
      rain:['陣雨','阵雨','Showers','にわか雨'], breeze:['海風','海风','Breeze','海風'],
      snow:['飄雪','飘雪','Snow','小雪'], drift:['風雪','风雪','Blowing snow','地吹雪'],
      south:['南極光','南极光','Austral lights','南極光'],moon:['月夜','月夜','Moonlight','月夜'],
      past:['歷史想像','历史想象','Historical scene','過去の情景'],
      simulation:['模擬天氣，點按切換','模拟天气，点击切换','Simulated weather. Tap to change','天気の演出を切り替え'],
      dark:['切換成夜晚','切换到夜晚','Switch to night','夜に切り替える']
    };
    const local = key => copy[key][LOCALE_ORDER.indexOf(state.lang)];
    const stage=dom.stage, sky=$('.stage-sky'), picture=$('.shore'), tide=$('.tide');
    const weatherBtn=$('#habitatBtn'), skyBtn=$('#auroraBtn');
    const chosenWeather=new Map(), chosenNight=new Map();
    let active, key='', requested=false, light=[1,1,1];

    function schedule() {
      if(glState.started || glState.compiling || !active || requested) return;
      requested=true;
      stage.ownerDocument.defaultView.requestAnimationFrame(()=>{
        requested=false;
        if(glState.started || glState.compiling)return;
        const {id,site,night,weather}=active;
        const w=stage.clientWidth,h=stage.clientHeight;
        if(!w || !h) return;
        // Snap the ratio to avoid repainting every pixel of a window resize.
        const W=clamp(Math.round(w/h*20)*32,352,1920);
        const next=[id,W,night,weather].join('/');
        if(key===next) return;
        const frame=paint(site,W,night,weather);
        // Fade the previous shoreline over the replacement without redrawing
        // either contour during the transition. Drop stale layers on fast taps.
        terrain.querySelector('.leaving')?.remove();
        if(picture.dataset.scene && picture.dataset.scene!==id && picture.complete && !quietMotion() && !state.lowPower && picture.animate){
          const previous=picture.cloneNode(false);
          previous.className='leaving';
          previous.removeAttribute('data-scene');
          terrain.append(previous);
          const fade=previous.animate([{opacity:1},{opacity:0}],{duration:380,easing:'ease-out'});
          fade.onfinish=fade.oncancel=()=>previous.remove();
        }
        picture.src=frame.image;
        picture.dataset.scene=id;
        tide.innerHTML=frame.glints;
        key=next;
        stage.dataset.landscape=next;
      });
    }

    function sync() {
      const id=state.speciesId,site=sites[id];
      const place=FIELD[id].sites.find(p=>p.name.en===site.site);
      const name=place.name[state.lang];
      const night=chosenNight.get(id) ?? site.startDark;
      const weather=site.weather[chosenWeather.get(id)||0];
      const historic=place.mark==='h';
      const label=site.pole==='north'?t('sky'):local(site.pole||'moon');
      const polar=night && !!site.pole;
      const warm=['grotto','volcano','cay'].includes(site.relief);
      const dim=['rain','drift'].includes(weather);
      const mist=weather==='mist';
      const amber=site.relief==='steppe'||site.relief==='bluff';
      active={site,id,night,weather};
      stage.dataset.relief=site.relief;
      stage.dataset.weather=weather;
      stage.classList.toggle('aurora',polar);
      stage.classList.toggle('night',night);
      stage.classList.toggle('historic',historic);
      motion.aurora=polar;
      stage.dataset.temper=personality();
      motion.polarTint=({curious:[.10,1,.84],playful:[1,.52,.79],gentle:[.94,.89,.44]})[personality()];
      journey.select(id);
      light=polar?[1,1,1]:night?[.68,.81,1]:dim?[.87,.92,.99]:warm?[1.085,1.017,.91]:[1,1,1];
      skyBtn.title=night?t('daylight'):site.pole==='north'?t('night'):local('dark');
      skyBtn.setAttribute('aria-label',label);
      skyBtn.setAttribute('aria-pressed',String(night));
      $('span',skyBtn).textContent=label;
      $('#habitatPlace').textContent=(historic?local('past')+' · ':'')+name;
      $('#habitatWeather').textContent=local(weather);
      weatherBtn.title=$('#habitatPlace').textContent+' · '+local(site.relief)+' · '+local(weather)+' · '+local('simulation');
      weatherBtn.setAttribute('aria-label',weatherBtn.title);
      sky.style.setProperty('--firmament',night
        ? (polar?'#081538,#1d4475 29%,#80b5ca 46%':'#101d42,#394e82 26%,#dfab9a 47%')
        : dim?'#49627c,#9eafba 24%,#f0e1d0 45%'
        : mist?'#6e9db2,#c1dadd 27%,#faefdf 45%'
        : warm?'#1f97d2,#79dce9 28%,#fff4cf 46%'
        : amber?'#85b5cb,#f3ccae 32%,#fff0d5 46%'
        : '#4688bb,#92cde3 25%,#fff0d5 46%');
      sky.style.setProperty('--sun',site.relief==='grotto'?'35%':'20%');
      if(sky.dataset.conditions!==weather) {
        sky.dataset.conditions=weather;
        const compact=compactScreen();
        const density=compact?{rain:32,drift:28,snow:20}:{rain:78,drift:68,snow:42};
        const count=density[weather]||0;
        $('.weather-field').innerHTML=Array.from({length:count},(_,i)=>{
          const rain=weather==='rain', drift=weather==='drift';
          const seconds=rain?rand(.65,1.2):drift?rand(2,4):rand(6,13);
          const size=rain?rand(.8,1.7):rand(1.4,4.5);
          return '<i style="left:'+rand(-5,drift?161:120)+'%;top:'+rand(-8,93)+'%;width:'+size+
            'px;height:'+(rain?size*10:size)+'px;opacity:'+rand(.28,.86)+';animation-duration:'+seconds+
            's;animation-delay:-'+rand(0,seconds)+'s"></i>';
        }).join('');
      }
      schedule();
    }
    function setup() {
      skyBtn.onclick=()=>{
        chosenNight.set(active.id,!active.night);
        sync();audio.play('select');
      };
      weatherBtn.onclick=()=>{
        const {id,site}=active;
        chosenWeather.set(id,((chosenWeather.get(id)||0)+1)%site.weather.length);
        sync();audio.play('select');
        say(local('weather')+' · '+local(active.weather)+'　'+local(site.relief),3200);
      };
      if(typeof ResizeObserver==='function') new ResizeObserver(schedule).observe(stage);
      else window.addEventListener('resize',schedule);
    }

    // Paint still relief once per scene. Use a fixed world height and extend
    // the horizontal span, so a phone gets the same coastline without cropping.
    function paint(site,W,night,weather) {
      const H=640,sea=276;
      const {relief:r,shore:g}=site;
      const is=(...types)=>types.includes(r), ground=(...types)=>types.includes(g);
      const warm=is('volcano','grotto','cay');
      const frozen=ground('fast','hole','glass','pans','pack','plates');
      const solid=ground('fast','hole','glass'), surf=ground('dune','coral','sand','limestone','shingle','basalt');
      const rough=weather==='breeze'||weather==='rain'||weather==='drift';
      const mist=weather==='mist', grey=weather==='rain'||weather==='drift';
      const canvas=document.createElement('canvas');
      canvas.width=Math.round(W*1.25);canvas.height=800;
      const c=canvas.getContext('2d');
      c.scale(canvas.width/W,1.25);
      let seed=1;
      for(const letter of r) seed=(seed*31+letter.charCodeAt(0))>>>0;
      const rand=(a=0,b=1)=>{
        seed=(Math.imul(1664525,seed)+1013904223)>>>0;
        return a+(b-a)*seed/4294967296;
      };
      const pick=arr=>arr[Math.floor(rand(0,arr.length))];
      const col=(day,dusk)=>night?dusk:day;
      const frost=col('#fffdf3','#c3edff'), deep=col('#254961','#0a213e');
      const fjord=col('#337989','#144964'),snow=col('#c0e1f4','#77a5d2');
      const grad=(from,to,...colors)=>{
        const m=c.createLinearGradient(0,from,0,to);
        colors.forEach((t,i)=>m.addColorStop(i/(colors.length-1),t));
        return m;
      };
      function path(points,fill,stroke,width=1) {
        c.beginPath();for(const p of points)c.lineTo(p[0],p[1]);
        if(fill){c.closePath();c.fillStyle=fill;c.fill();}
        if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke();}
      }
      const line=(pts,s,w)=>path(pts,null,s,w);
      function oval(x,y,a,b,color) {
        c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fillStyle=color;c.fill();
      }
      const rect=(x,y,w,h,fill)=>{c.fillStyle=fill;c.fillRect(x,y,w,h);};
      const haze=(y,h,alpha)=>{
        c.globalAlpha=alpha;
        rect(0,y-h,W,h,grad(y-h,y,'#cce8ff00',col('#ffeeda','#91cee5')));
        c.globalAlpha=1;
      };
      // Jagged ridge/shore contours with stable large and small forms.
      function ridge(x1,y1,x2,y2,k,depth,points=[]) {
        if(!depth){points.push([x1,y1]);return points;}
        const x=(x1+x2)/2, y=(y1+y2)/2+rand(-k,k);
        ridge(x1,y1,x,y,k*.57,depth-1,points);
        return ridge(x,y,x2,y2,k*.57,depth-1,points);
      }
      function outline(pts,k,depth) {
        const arr=[];
        for(let i=1;i<pts.length;i++) ridge(...pts[i-1],...pts[i],k,depth,arr);
        return arr.concat([pts[pts.length-1]]);
      }
      // Cloud banks with broken, light-catching upper edges.
      const start=seed;
      const n=grey?15:mist?10:night?3:warm?7:5;
      for(let i=0;i<n;i++){
        const x=rand(-W*.2,W),y=rand(grey?38:108,243),w=rand(89,366),h=rand(8,grey?60:32);
        c.globalAlpha=night? .14:grey? .34:.59;
        const base=grad(y-h,y+4,col('#fffef2','#a2c1f0'),grey?'#7d91a1':col('#d5ecf0','#6e91bc'));
        for(let j=0;j<24;j++){
          const t=rand();
          oval(x+t*w,y-rand(0,h*.21),rand(8,w*.2),h*(1-Math.abs(t-.45)*1.64)*rand(.4,1),base);
        }
        oval(x+w/2,y,w*.6,h*.26,base);
      }
      c.globalAlpha=1;seed=start;
      function peak(x,b,w,h,base,shade,cap) {
        const tips=[[x-w,b+2],[x-w*.55,b-h*.39],[x-w*.37,b-h*.52],
          [x,b-h],[x+w*.25,b-h*.72],[x+w*.42,b-h*.67],[x+w,b+2]];
        const edge=outline(tips,h*.066,4);
        path(edge,base);
        c.save();c.clip();
        const foot=x+w*.33;
        path([[x,b-h],...edge.slice(48),[foot,b],[x+w*.13,b-h*.23],[x+w*.19,b-h*.34],
          [x+w*.04,b-h*.54],[x+w*.09,b-h*.59]],shade);
        for(let i=0;i<41;i++){
          const [a,d]=pick(edge),dir=a>x?1:-1;
          const len=rand(.1,1)*(b-d);
          path([[a,d],[a+dir*rand(-.04,.18)*w,d+len*.38],[a+dir*len*.75,d+len],
            [a+dir*len*.23,d+len*.54]],pick(['#f7fffd21','#061c3c22','#ffffff14','#15375330']));
        }
        if(cap){
          const low=b-h*(1-cap);
          const trim=outline([[x-w,low],[x-w*.3,low+h*.06],[x-w*.13,low-h*.1],
            [x+w*.07,low],[x+w*.32,low-h*.07],[x+w,low+h*.17]],h*.074,4);
          path([...trim,[x+w,b-h-8],[x-w,b-h-8]],frost);
          c.clip();
          path([[x,b-h],[x+w,b-h],[x+w,b],[x+w*.26,b],[x+w*.02,b-h*.66],[x+w*.06,b-h*.74]],snow);
          for(let i=0;i<12;i++){
            const a=x+rand(-.41,.49)*w;
            path([[a,low+9],[a+(x-a)*.57,low-rand(.02,.23)*h],[a+w*.043,low+9]],'#355c8b55');
          }
        }
        c.restore();
      }
      function fir(x,y,h,color){
        const w=h*rand(.1,.215);
        rect(x-w*.085,y-h*.55,w*.17,h*.56,color);
        for(let i=1;i<=4;i++){
          const t=y-h+i*h*.231,a=w*i*.24;
          path([[x-a,t],[x-a*.45,t-h*.115],[x-a*.78,t-h*.08],[x,t-h*.31],[x+a*.86,t-h*.06],[x+a*.56,t-h*.078],[x+a,t]],color);
        }
      }
      function wooded(x,dir,w,y,h,size,tone){
        const points=outline([[x,y-h],[x+dir*w*.48,y-h*.69],[x+dir*w*.73,y-h*.28],[x+dir*w,y]],h*.22,5);
        path([...points,[x,y]],tone);
        for(let j=0;j<points.length;j++){
          const [a,b]=points[j];
          fir(a,b+2,rand(.32,1.11)*size*(1-.74*j/points.length),tone);
        }
      }
      function cape(x,dir,w,b,h,grass,face,dark){
        const points=outline([[x,b-h],[x+dir*w*.3,b-h*.88],[x+dir*w*.64,b-h*.48],
          [x+dir*w*.78,b-h*.47],[x+dir*w*.82,b-h*.19],[x+dir*w*.93,b-h*.15],[x+dir*w,b]],h*.052,3);
        path([...points,[x,b]],face);
        c.save();c.clip();
        for(let j=0;j<36;j++){
          const [a,y]=pick(points);
          path([[a,y],[a+dir*w*.064,y+9],[a+dir*rand(-.1,.07)*w,b],[a-dir*w*.03,b]],pick([dark,'#fee8c242','#1c2a3933']));
        }
        path([...points,...points.slice().reverse().map(([a,y])=>[a+dir*w*.04,y+(b-y)*rand(.08,.31)])],grass);
        c.restore();
      }

      function berg(x,y,w,h,table){
        const top=outline([[x,y],[x+w*.07,y-h*.66],[x+w*.17,y-h*.76],
          [x+w*.24,y-h],[x+w*.64,y-h*(table? .98:.51)],[x+w*.88,y-h*(table? .93:.61)],
          [x+w*.96,y-h*.17],[x+w,y]],h*(table? .026:.08),3);
        path(top,grad(y-h,y,col('#e9fbfe','#93d8ef'),col('#80c6e3','#448ac2'),fjord));
        c.save();c.clip();
        for(let j=0;j<39;j++){
          const [a,d]=pick(top);
          path([[a,d],[a+w*.033,d],[a+w*.013,y],[a-w*.023,y]],pick(['#18538e45','#a8f6ff63','#faf0e935']));
        }
        path([...top,...top.slice().reverse().map(([a,d])=>[a-w*.09,d+(y-d)*.25])],frost);
        c.restore();
        rect(x,y-1,w,2,snow);
      }

      // Distant silhouettes, intermediate slopes, then the last strip at sea level.
      if(is('volcano','grotto')){
        for(let j=0;j<4;j++)peak(W*(.07+j*.32),sea,W*.36,rand(42,90),col('#69adba','#46638e'),col('#5995aa','#31466b'));
        haze(sea,100,.49);
        if(is('volcano')){
          peak(.86*W,sea,.39*W,164,col('#5b9874','#33536a'),col('#216571','#203f55'));
          peak(.98*W,sea,.26*W,124,col('#55905b','#1c4550'),col('#2d6050','#1a344d'));
          cape(W,-1,.33*W,sea,63,col('#8bb756','#285764'),col('#686451','#213042'),deep);
        } else {
          cape(0,1,.26*W,sea,94,col('#888e53','#345465'),col('#e8c597','#685b69'),col('#9a795e','#4d4562'));
          cape(W,-1,.4*W,sea,124,col('#899550','#395764'),col('#edd09b','#776479'),col('#c18761','#36365b'));
        }
      } else if(is('bluff','cliffs')){
        const grass=col('#9d9f57','#345061'),face=col('#9a8570','#474362'),dark=col('#544f54','#222942');
        cape(0,1,W*.52,sea,93,grass,face,dark);
        haze(sea,150,.51);
        cape(W,-1,W*.38,sea,is('cliffs')?126:71,grass,face,dark);
        if(is('cliffs')){
          cape(W*.21,-1,W*.08,sea,60,grass,dark,deep);
          cape(W*.13,-1,W*.035,sea,32,grass,dark,deep);
        }else cape(0,1,W*.34,sea,71,grass,face,dark);
      } else if(is('pine','taiga','fjord')){
        if(!is('pine')){
          for(let j=-1;j<=6;j++)peak(W*(j*.19+rand(-.06,.06)),sea,W*rand(.18,.35),rand(55,132),col('#7da1bb','#416395'),col('#66839e','#2a4676'),.36);
          haze(sea,108,.45);
          peak(W*.85,sea,W*.39,is('taiga')?171:132,col('#63849e','#3c5b91'),deep,.39);
          peak(W*.063,sea,W*.31,is('taiga')?94:111,col('#809fb0','#375f83'),deep,.28);
          haze(sea,116,.32);
        }
        const forest=col(is('pine')?'#427d72':'#386078','#183351');
        wooded(0,1,.7*W,sea,44,27,forest);
        wooded(W,-1,.53*W,sea,61,33,forest);
        haze(sea,100,.38);
        wooded(W,-1,.31*W,sea,43,48,col('#25545c','#102844'));
        wooded(0,1,.245*W,sea,26,is('pine')?82:57,col('#214952','#0c253c'));
      } else if(is('cay','steppe')){
        cape(W,-1,.41*W,sea,is('cay')?14:8,col('#939358','#375967'),col('#e4cfaa','#536588'),deep);
      } else if(is('bergs','tabular','shelf','ridges','hummocks')){
        for(let j=0;j<12;j++)berg(W*(j/11-.05),sea,W*rand(.1,.23),rand(7,is('hummocks','ridges')?26:67),is('tabular','shelf'));
        haze(sea,104,.62);
        if(is('bergs','tabular','shelf')){
          berg(.032*W,sea,.28*W,is('shelf')?48:114,is('tabular'));
          berg(.697*W,sea,.34*W,is('tabular')?83:68,is('tabular'));
        }
      } else {
        const tall=is('massif','glacier','caldera');
        const range=is('sound')?43:is('strait')?83:tall?150:112;
        for(let j=0;j<8;j++)peak(W*(j/7),sea,W*.24,rand(.33,.99)*range,col('#7395b3','#486293'),col('#526b8f','#24436a'),tall? .47:.19);
        haze(sea,range,.47);
        if(is('caldera'))peak(.78*W,sea,.44*W,186,deep,col('#476984','#2b4466'),.58);
        else if(tall){
          peak(.906*W,sea,.28*W,152,col('#738899','#535880'),deep,.34);
          peak(.125*W,sea,.28*W,143,col('#647a8b','#455982'),deep,.33);
          berg(.23*W,sea,.42*W,29,true);
        }else if(is('strait'))cape(W,-1,W*.31,sea,51,snow,deep,fjord);
      }
      if(mist || grey || weather==='snow')haze(sea,190,mist? .69:.36);

      // Reflect the actual horizon in broken strips and let warmth, light and
      // wind change the water while preserving the position of the coast.
      const water=night?['#25567d','#156078','#0c304e']:
        warm?['#117d9c','#26c6c5','#96edcb']:
        is('pine')?['#528b91','#82babe','#305e69']:
        frozen?['#679cbd','#1b6081','#2b91a2']:['#57879b','#327a8c','#65afae'];
      rect(0,sea,W,H-sea,grad(sea,435,...water));
      c.globalAlpha=solid? .095:.32;
      for(let j=0;j<120;j+=2){
        const d=rand(-1,1)*(rough?11:5)*(1+j/68);
        c.drawImage(canvas,0,(sea-j-2)*1.25,canvas.width,2.5,d,sea+j,W,2.3);
      }
      c.globalAlpha=1;
      if(night && site.pole){
        const reflection=c.createLinearGradient(0,0,W,0);
        ['#548ad120','#34ffd84a','#7683ed60','#65edff2e','#4bffe347','#6355c15a'].forEach((k,i)=>reflection.addColorStop(i/5,k));
        rect(0,sea,W,218,reflection);
      }
      if (solid) {
        // Continuous lake / landfast ice beneath the distant slopes.
        rect(0,sea,W,184,grad(sea,sea+129,frost,snow,ground('glass')?fjord:snow));
        for(let j=0;j<5;j++){
          const y=sea+7+j*9;
          const fields=outline([[0,y],[W*.25,y+rand(-4,6)],[W*.7,y+rand(-6,6)],[W,y+3]],4,6);
          path([...fields,[W,y+8],[0,y+6]],pick(['#fffef58a','#517fc732','#f2ffff42']));
        }
      }
      const gleams=[];
      const curve=W<700?-.035:0;
      const contour=rand(0,6);
      function margin(x) {
        const t=x/W-.5;
        if(solid)return sea+26+8*Math.sin(t*9+contour)+t*21;
        return H*(.554+curve+Math.pow(t,2)*(surf? .42:.34)
          +.086*t*Math.cos(contour)+.02*Math.sin(11*t+contour)+.01*Math.cos(21*t-contour));
      }
      for(let i=0;!solid && i<W*1.35;i++){
        const x=rand(0,W),y=sea+175*rand()**1.7;
        const w=rand(2,16)*(1+(y-sea)/165);
        const beam=Math.abs(x-W*(is('grotto')? .35:.20))<rand(7,24+(y-sea)*.32) && !grey && !mist && !(night && site.pole);
        c.globalAlpha=beam?rand(.38,.99):rand(.08,.47);
        line([[x-w*.5,y],[x,y-rand(0,rough?2.6:1.1)],[x+w*.5,y]],beam?frost:pick([deep,frost,snow]),rand(.45,1.6));
        if(i%8===0 && y<margin(x)-16 && !solid && x>W*.26 && x<W*.74)gleams.push('M'+Math.round(x)+' '+Math.round(y)+'h'+Math.round(w));
      }
      c.globalAlpha=1;
      if(!solid&&frozen){
        const count=is('ridges')?89:is('sound','tabular','shelf')?40:is('steppe')?53:25;
        for(let i=0;i<count;i++){
          const t=i/count,x=rand(-38,W),y=sea+3+t*t*117,w=rand(17,82)*(.54+t);
          const top=outline([[x,y],[x+w*.3,y-7*t-2],[x+w*.67,y-9*t-2],[x+w,y-2],[x+w*.79,y+3*t],[x+w*.32,y+5*t]],2*t,2);
          path(top.map(([a,b])=>[a,b+6*t]),col('#68adcb','#4980a6'));
          path(top,frost);
          if(is('ridges')&&i%4===0)berg(x,y,w*.81,rand(13,32),false);
        }
      }

      // Rock silhouettes with sunlit planes, undercut facets and wet feet.
      function stone(x,y,w,h,colors,wet=false) {
        const [sun,base,dark]=colors;
        oval(x+w*.08,y,w*.58,h*.17,'#0c274248');
        const l=x-w*.5,a=x-w*rand(.1,.37),b=x+w*rand(.06,.36),e=x+w*.5;
        const pts=[[l,y-h*.15],[l+w*.07,y-h*.63],[a,y-h*.93],[b,y-h],[e-w*.046,y-h*.48],
          [e,y-h*.13],[x+w*.31,y+h*.025],[x-w*.31,y]];
        const center=[x+rand(-.1,.16)*w,y-h*.54];
        path(pts,base);
        path([pts[1],pts[2],pts[3],center,[a,y-h*.4]],sun);
        path([pts[3],pts[4],pts[5],pts[6],center],dark);
        path([pts[0],center,pts[6],pts[7]],'#11284239');
        if(wet){
          oval(x,y+h*.079,w*.64,1.23,'#f0ffffa6');
          rect(x+w*.37,y+3,w*.22,1.3,frost);
        }
      }
      const rocky=night?['#6089a3','#30496c','#18233d']:['#99a6a8','#65747b','#32445a'];
      const lava=night?['#496583','#26375a','#0b1732']:['#686976','#444856','#202938'];
      const ochre=night?['#8b8395','#514665','#272841']:['#efd6a8','#b5916c','#735558'];
      const ice=[frost,snow,col('#6092ba','#34658e')];
      if(!frozen && !is('cay')){
        for(let i=0;i<14;i++){
          const t=i/14,y=sea+8+71*t,x=(i%3?1:0)*W+rand(-.24,.24)*W;
          stone(x,y,rand(16,86)*(.64+t),rand(8,31)*(.74+t),warm?(is('volcano')?lava:ochre):rocky,true);
        }
      }
      // Shallow surf and a continuous foreshore. The centre remains a resting
      // surface, with tide pools, drift ridges, caves and debris at the margins.
      const pts=[];
      for(let x=-45;x<=W+66;x+=18)pts.push([x,margin(x)+rand(-1,1)*(surf?2:7)]);
      const shore=outline(pts,surf?2.2:3.7,2);
      const shift=(points,dy)=>points.map(([a,b])=>[a,b+dy]);
      const bottom=[[W+80,H+5],[-48,H+5]];
      const foam=[];
      // Only draw the animated front of the surf in the open interval
      // between the headlands, where it cannot pass over raised rocks.
      const left=is('volcano')? .018:ground('sand','dune')? .015:.257;
      const right=ground('sand','dune')? .985:.74;
      if(surf) {
        for(let j=0;j<3;j++){
          const wave=shore.map(([a,b])=>[a,b-j*21-4+Math.sin(a*.027+j)*6+rand(-2,2)]);
          line(wave,'#e7fffa36',j===0?22:9);
          line(wave,'#fbfffa9e',j===0?7:2);
          if(j===0)foam.push('M'+wave.filter(([x])=>x>left*W && x<right*W).map(p=>p.map(Math.round).join(',')).join('L'));
          for(let i=0;i<W*.12;i++){
            const [x,y]=pick(wave);
            oval(x,y+rand(-6,6),rand(.5,5.5),rand(.4,1.5),'#ffffffad');
          }
        }
      } else if(!solid) {
        line(shift(shore,-4),frozen?snow:rocky[1],7);
        line(shift(shore,-8),'#dcfaff86',2);
        for(let k=0;k<shore.length;k+=5) {
          const [x,y]=shore[k];
          oval(x,y-10,rand(2,11),rand(.5,1.3),'#e7f8ff80');
        }
      }
      const sands=ground('dune','coral','sand','limestone');
      const surface=night
        ? ground('glass')?['#468eb4','#2c6aa0','#0e335d']
        : frozen?['#89cddd','#85afdc','#476398']:sands?['#9693a9','#bba5a1','#73678b']:['#3c6884','#547997','#293856']
        : ground('glass')?['#96d3e6','#469cc9','#246692']
        : frozen?['#fffef3','#e1f4fe','#95c2e1']
        : ground('dune')?['#ceb18e','#f1d5af','#c19771']
        : ground('coral','sand')?['#e7c895','#ffeac0','#ecb878']
        : ground('limestone')?['#baa287','#edd1a4','#99816d']
        : ground('granite')?['#bcb7a8','#b7b4af','#7b807f']
        : ground('basalt')?['#63626c','#81838a','#4b5159']
        : ['#849295','#a2aaa6','#606f80'];
      path([...shore,...bottom],grad(margin(W*.5),H,...surface));
      c.save();c.clip();
      if(surf){
        line(shore,'#726a704a',73);
        line(shift(shore,24),'#fcf6db51',3);
        line(shore,'#fff7ee',6);
      } else if(solid){
        for(let j=0;j<185;j++){
          const x=rand(-60,W),y=rand(297,376);
          const w=rand(9,163);
          path([[x,y],[x+w*.41,y-rand(.5,6)],[x+w,y+rand(-5,5)],[x+w*.34,y+2]],pick(['#effaff3b','#fff9e94a','#6496c739']));
        }
        if(ground('glass')){
          for(let k=0;k<14;k++){
            const a=rand(-50,W);
            line(outline([[a,sea+20],[a+rand(-153,157),378]],5,4),'#defbff7d',1.4);
          }
        }
      } else if(frozen) {
        line(shore,frost,4);
      }
      const shadow=night?'#0a225331':frozen?'#4d8ebe39':'#3e465430';
      const sheen=night?'#b2eaff4e':'#fffde75c';
      // Long strata and patches of windblown snow or rippled sand.
      for(let i=0;i<W*.26;i++){
        const x=rand(-20,W),y=rand(300,H),w=rand(8,102)*(1+(y-440)/380);
        const h=rand(1,9),d=rand(-.089,.089)*w;
        path([[x,y],[x+w*.42,y-h+d*.5],[x+w,y+d],[x+w*.57,y+d*.56-h*.16]],pick([shadow,sheen,'#ffffff19']));
      }
      function fracture(x,y,dx,dy,weight) {
        const crack=outline([[x,y],[x+dx*.38,y+dy*.41],[x+dx*.65,y+dy*.59],[x+dx,y+dy]],12,3);
        line(shift(crack,weight*1.3),ground('glass')?'#0b497c80':shadow,weight*2.7);
        line(crack,ground('glass')?'#dbfcffd6':sheen,weight);
        const [a,b]=crack[9];
        line(outline([[a,b],[a+dx*.48,b-dy*.61]],9,3),sheen,weight*.83);
      }
      if(frozen||ground('slate','granite')){
        const n=ground('glass')?29:ground('pack','plates')?11:7;
        for(let j=0;j<n;j++){
          const x=rand(-24,W+24),d=x<W/2?1:-1;
          fracture(x,rand(336,670),d*rand(82,ground('glass')?422:257),rand(-116,116),rand(.55,ground('glass')?3.1:2.3));
        }
      }
      // Fine mineral grains and air bubbles give the foreground depth.
      for(let i=0;i<W*(sands?4:2.5);i++){
        const x=rand(0,W),y=rand(328,H),s=rand(.37,2.5)*(y-125)/421;
        oval(x,y,s,s*rand(.25,.8),rand()<.48?shadow:sheen);
      }
      c.restore();
      if(ground('hole','fast')){
        const x=W*.135,y=451,w=Math.min(W*.104,107);
        const opening=Array.from({length:45},(_,j)=>{
          const t=j/45*Math.PI*2;
          return [x+Math.cos(t)*w*rand(.95,1.055),y+Math.sin(t)*w*.31*rand(.9,1.09)];
        });
        path(opening,deep,frost,16);
        path(opening,grad(y-w*.34,y+w*.32,col('#4182b1','#225a82'),deep,'#092640',fjord),snow,6);
        line(opening.slice(0,21),frost,3);
        for(let j=0;j<13;j++)rect(x+rand(-.7,.52)*w,y+rand(-.18,.18)*w,w*rand(.03,.27),1.5,'#90e9ff85');
      }
      if(ground('glass')){
        for(let j=0;j<29;j++){
          const x=rand(0,W),y=rand(355,637);
          for(let k=0;k<6;k++)oval(x+rand(-8,8),y+k*4,rand(2,9),rand(.6,2.8),'#edffff4a');
        }
      }
      if(ground('pans','plates','pack','fast','hole')){
        for(let side=0;side<2;side++){
          const offset=side?W:0,dir=side?-1:1;
          const y=margin(offset)+(side?15:62);
          const height=is('ridges','hummocks')?77:is('steppe')?16:36;
          for(let j=0;j<15;j++){
            const a=rand(0,.24);
            if(ground('hole','fast')&&!side)continue;
            stone(offset+dir*W*a,y+rand(-11,27)-a*119,rand(11,92),rand(6,height)*(1-a*3),ice);
          }
        }
        for(let j=0;j<7;j++){
          const x=(j%2?W:0)+rand(-47,51),y=rand(511,642),d=x<W/2?1:-1;
          const a=outline([[x,y-28],[x+d*110,y-10],[x+d*rand(185,303),y+15]],4,4);
          path([...a,[x,y+9]],shadow);
          line(a,sheen,6);
        }
      }
      if(!frozen) {
        const tones=is('volcano','glacier','caldera')?lava:sands?ochre:rocky;
        for(let j=0;j<(sands?26:117);j++){
          const x=rand(-20,W+20),y=rand(margin(x)+17,H+5);
          if(Math.abs(x/W-.5)<.215 && y<531)continue;
          const s=rand(1,ground('shingle','basalt')?23:11)*(y-135)/395;
          stone(x,y,s*1.51,s*.71,pick([tones,rocky,ochre]));
        }
        if(!ground('dune','sand'))for(let side=0;side<2;side++){
          const x=side?W:0,d=side?-1:1;
          for(let j=0;j<10;j++){
            const a=rand(0,.19), y=margin(x)+rand(-11,62)-a*120;
            if(ground('coral') && !side)continue;
            stone(x+d*W*a,y,rand(34,136),rand(17,87)*(1-a*3),tones);
          }
          for(let j=0;j<8;j++){
            const a=rand(0,.21);
            stone(x+d*W*a,rand(542,651),rand(41,165),rand(14,73)*(1-a*2),tones);
          }
        }
      }

      // Habitat-specific foreground silhouettes.
      function tuft(x,y,size) {
        for(let i=0;i<33;i++){
          const d=rand(-1,1),h=size*rand(.42,1.18)*(1-Math.abs(d)*.46),dx=(d+(rough? .39:.03))*size*.82;
          path([[x-3,y],[x+dx*.21,y-h*.66],[x+dx,y-h],[x+dx*.34,y-h*.62],[x+3,y]],
            pick(night?['#172d46','#30485e','#49746e']:['#5b6938','#7f8e44','#a8ac5a','#daca7c']));
        }
      }
      if(is('bluff','glacier','pine','cliffs','cay','fjord')){
        for(let j=0;j<13;j++){
          const x=(j%2?1:0)*W+rand(-.13,.13)*W;
          tuft(x,rand(541,670),rand(42,123));
        }
      }
      if(is('volcano','cay')){
        const x=is('volcano')?-23:W+4,y=is('volcano')?35:48,dir=is('volcano')?1:-1;
        for(let i=0;i<8;i++){
          const angle=.045+i*.185+rand(.0,.09),len=Math.min(W*.40,is('volcano')?328:248)*rand(.67,1.06);
          const green=pick(night?['#103850','#124156','#0c2d42']:['#115c4e','#257856','#368c5a','#135047']);
          const p=t=>[x+dir*len*t*Math.cos(angle),y+len*(t*Math.sin(angle)-.36*t*(1-t))];
          const spine=[];
          for(let j=0;j<35;j++){
            const t=j/35,[a,b]=p(t),[e,f]=p(t+.07);
            spine.push([a,b]);
            const s=len*(1-t)*rand(.17,.39);
            path([[a,b],[e,f],[e+s*dir*.22,f+s*.42],[e+s*dir*.26,f+s],[a+s*dir*.17,b+s*.43]],green);
          }
          line(spine,green,4);
        }
      }
      if(is('grotto')){
        const arch=outline([[0,578],[.11*W,337],[.138*W,201],[.27*W,118],[.47*W,78],
          [.68*W,109],[.80*W,146],[.91*W,310],[.96*W,493],[W,539]],17,4);
        path([...arch,[W,-5],[0,-5]],grad(0,472,'#16182a',col('#7e5943','#413852'),col('#ab7f59','#2c3855')));
        c.save();c.clip();
        for(let j=0;j<99;j++){
          const [a,b]=pick(arch);
          path([[a,b],[a+rand(-53,67),b+rand(-33,58)],[a+(a-W/2)*.25,b-rand(67,271)]],pick(['#150e164d','#f8cf8b2b','#1c0f2248']));
        }
        line(arch,'#ffdea542',8);c.restore();
      }
      if(is('grotto')){
        const cave=c.createRadialGradient(W*.48,344,W*.175,W*.48,344,W*.59);
        cave.addColorStop(0,'#21173300');cave.addColorStop(1,'#150e28b0');
        rect(0,0,W,H,cave);
      }
      if(grey)rect(0,0,W,H,'#31486326');
      if(mist)haze(sea+30,104,.28);
      const glints='<svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none" fill="none" stroke="#f2fffc" stroke-linecap="round">'+
        (gleams.length?'<path d="'+gleams.join('')+'" stroke-width="2"/>':'')+
        (foam.length?'<path class="wash" d="'+foam[0]+'" stroke-width="5"/>':'')+'</svg>';
      return {image:canvas.toDataURL(),glints};
    }
    const terrain=$('.terrain');
    function greeting(){
      return $('#habitatPlace').textContent+' · '+local(active.site.relief);
    }
    return {setup,sync,schedule,greeting,get current(){return active;},get light(){return light;}};

  })();

