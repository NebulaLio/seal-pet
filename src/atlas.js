  // All labels and articles have an explicit translation, including evidence limits.
  const atlasWords = {
    study:['研究紀錄','研究记录','Field record','調査記録'],
    wave:['揮揮鰭','挥挥鳍','Wave','バイバイ'],hop:['蹦一下','蹦一下','Hop','ぴょん'],
    map:['分布地圖','分布地图','Range map','分布図'],
    browse:['按海域找海豹','按海域找海豹','Explore regions','地域で探す'],
    key:['地點為區域示意，並非分布邊界或精確座標。','地点为区域示意，并非分布边界或精确坐标。','Regional examples only. No range boundaries or exact fixes.','代表地点の概略図。分布の境界や正確な位置ではありません。'],
    r:['代表地點','代表地点','Example','代表地'],h:['歷史分布','历史分布','Former range','過去の分布'],t:['追蹤紀錄','追踪记录','Tracking','追跡'],v:['零星紀錄','零星记录','Occasional','稀な記録'],
    season:['季節活動','季节活动','Seasonal movements','季節の移動'],
    gen:['遺傳推論','遗传推断','Genetic inference','遺伝的推定'],track:['衛星追蹤','卫星追踪','Satellite tracking','衛星追跡'],
    geo:['地理隔離','地理隔离','Geographic isolation','地理的隔離'],arch:['考古紀錄','考古记录','Archaeology','考古記録'],
    ancient:['古 DNA','古 DNA','Ancient DNA','古代DNA'],spatial:['分布證據','分布证据','Range evidence','分布の証拠'],
    return:['重新定居','重新定居','Recolonisation','再定着'],range:['分布變遷','分布变迁','Range change','分布の変化'],
    extinct:['最後目擊','最后目击','Last sighting','最後の目撃'],sight:['目擊紀錄','目击记录','Sightings','目撃記録'],drift:['海冰漂移','海冰漂移','Ice drift','流氷'],
    moves:['遷徙與歷史','迁徙与历史','Movements & history','移動と歴史'],sources:['查閱來源','查阅来源','References','出典'],
    body:['體型參考','体型参考','Size guide','体格の目安'],
    sizes:['成體概數，因性別、地區與季節而異。♂ 表示雄獸，≤ 表示來源列出的可達值，— 表示未列可靠數字。','成体概数，因性别、地区与季节而异。♂ 表示雄兽，≤ 表示来源列出的可达值，— 表示未列可靠数字。','Approximate adult sizes vary by sex, area and season. ♂ male, ≤ reported upper value, — no figure shown.','成獣の目安。性別・地域・季節で異なる。♂ 雄、≤ 資料の上限値、— 記載なし。'],
    regions:['北太平洋|北大西洋|北極海|歐亞湖海|地中海|夏威夷|加勒比海|南大洋','北太平洋|北大西洋|北冰洋|欧亚湖海|地中海|夏威夷|加勒比海|南大洋','N Pacific|N Atlantic|Arctic|Eurasia|Mediterranean|Hawaiʻi|Caribbean|Southern Ocean','北太平洋|北大西洋|北極海|ユーラシア|地中海|ハワイ|カリブ海|南大洋'],
    note:['選取區域查看代表物種。歷史紀錄另標示。','选取区域查看代表物种。历史记录另标示。','Pick a region for examples. Historic records are marked.','地域を選択。過去の記録は別に表示。'],
    guide:['世界分布與遷徙史','世界分布与迁徙史','World atlas & journeys','世界分布と移動史'],
    open:['探索 20 種海豹的足跡','探索 20 种海豹的足迹','Explore 20 species','20種の足跡をたどる'],
    status:['保育等級沿用館藏評估，另附紅色名錄查詢。','保护等级沿用馆藏评估，另附红色名录查询。','Archived status. Check the Red List for revisions.','保全区分は収録時点。最新情報はレッドリストへ。']
  };
  function ax(key){ return atlasWords[key][['zh-Hant','zh-Hans','en','ja'].indexOf(state.lang)]; }
  function profile(sp){
    const [region,appearance,behavior,diet,conservation,season,history]=FIELD[sp.id].texts[state.lang];
    return {region,appearance,behavior,diet,conservation,season,history,fact:appearance,blurb:behavior};
  }
  const oceans=[
    [-147,47,'harbor spotted ribbon bearded ringed northern-elephant'],
    [-36,51,'harbor grey harp hooded mediterranean-monk'],
    [10,78,'ringed bearded harp spotted ribbon'],
    [72,51,'saimaa-ringed baikal caspian ringed'],
    [20,36,'mediterranean-monk'],[-163,22,'hawaiian-monk'],[-80,17,'caribbean-monk'],
    [16,-58,'southern-elephant leopard weddell crabeater ross']
  ];
  const graticule = Array.from({length:11},(_,i)=>'M'+(i+1)*60+' 0v360').join('')+
    'M0 60H720M0 120H720M0 240H720M0 300H720';
  function worldMap(sp,region=-1,point=0){
    const all=region>=0, field=FIELD[sp.id], names=ax('regions').split('|');
    // Keep the Bering Strait contiguous and leave the geodetic positions intact.
    const offset=!all && ['spotted-seal','bearded-seal','ribbon-seal','ringed-seal','hawaiian-monk-seal','northern-elephant-seal'].includes(sp.id) ? 300 : 0;
    const px=lon=>((lon+180)*2-offset+720)%720;
    const markerPos=(lon,lat)=>'left:'+px(lon)/7.2+'%;top:'+((90-lat)/1.8)+'%';
    const points=all ? oceans.map(([lon,lat],i)=>({lon,lat,mark:i===6?'h':'r',name:{[state.lang]:names[i]}})):field.sites;
    const selected=all?region:point;
    const locations=points.map(({lon,lat,mark,name},i)=>{
      const label=name[state.lang];
      return '<button type="button" class="map-dot '+mark+'" data-point="'+i+'" aria-pressed="'+(i===selected)+'" style="'+markerPos(lon,lat)+'" title="'+label+'" aria-label="'+label+' · '+ax(mark)+'"></button>';
    }).join('');
    const chips=points.map(({name,mark},i)=>'<button type="button" data-point="'+i+'" class="'+mark+'" aria-pressed="'+(i===selected)+'"><i></i>'+name[state.lang]+'</button>').join('');
    const results=all?oceans[region][2].split(' ').map(id=>{
      const s=SPECIES_BY_ID.get(id+'-seal');
      return '<button type="button" data-jump="'+s.id+'">'+miniSealMarkup(s)+spName(s)+(s.extinct?' · EX':'')+'</button>';
    }).join(''):'';
    const site=points[selected],x=px(site.lon),y=(90-site.lat)*2;
    const lx=Math.max(126,Math.min(594,x+(x<360?66:-66)));
    const ly=y<180?Math.min(244,y+99):Math.max(104,y-99);
    return `<div class="atlas" data-group="${region}">
      <div class="atlas-tabs"><button type="button" data-map="one" aria-pressed="${!all}">${ax('map')}</button><button type="button" data-map="all" aria-pressed="${all}">${ax('browse')}</button>
      <button type="button" data-scroll="evidence">${ax('moves')} ↓</button></div>
      <div class="map-water">
        <svg viewBox="0 0 720 360" aria-hidden="true">
          <path d="${graticule}" stroke="#dbffff" opacity=".14" stroke-width=".8"/>
          <path d="M0 180H720" stroke="#e1ebf4" opacity=".42" stroke-dasharray="6 6"/>
          <defs><path id="world-shore" d="${coastPath}" fill-rule="evenodd"/></defs>
          <g transform="translate(${-offset} 0)" fill="#b1d5c5" stroke="#e3f2d8" stroke-width=".85">
            <use href="#world-shore"/>${offset?'<use href="#world-shore" x="720"/>':''}
          </g>
          <path d="M${x} ${y} L${lx} ${ly}" stroke="#184559" stroke-width="3" opacity=".72"/>
          <path d="M${x} ${y} L${lx} ${ly}" stroke="#ffeac0" stroke-width="1.3"/>
          <g transform="translate(672 274)" fill="#f8efce"><circle r="16" fill="none" stroke="currentColor" opacity=".54"/><path d="M0 -21L5 9L0 5L-5 9Z"/><text y="-26" text-anchor="middle" font-size="11">N</text></g>
        </svg>
        ${locations}
        <span class="map-tag" aria-live="polite" style="left:${lx/7.2}%;top:${ly/3.6}%">${site.name[state.lang]}</span>
      </div>
      <div class="site-picks">${chips}</div>
      <div class="map-caption"><b class="${site.mark}">${ax(site.mark)}</b> ${all?ax('note'):ax('key')}</div>
      ${all?'<div class="ocean-links">'+results+'</div>':''}
    </div>`;
  }
  function studyBlock(sp){
    const {refs,study}=FIELD[sp.id];
    if(!study) return '';
    const [title,href]=refs[study.source];
    return '<div><b>'+ax('study')+'<small>'+study.date+'</small></b><p>'+study.body[state.lang]+
      ' <a href="'+href+'" target="_blank" rel="noopener noreferrer">'+title+' ↗</a></p></div>';
  }
  function referenceList(sp){
    const link=([name,url])=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+name+' ↗</a>';
    const links=FIELD[sp.id].refs.map(link).join('');
    return `<aside class="refs" tabindex="-1"><b>${ax('sources')}</b><div>${links}</div>
      <small>${ax('sizes')} ${ax('status')}</small>
      <div>${link(['SMM · 2026','https://marinemammalscience.org/science-and-publications/list-marine-mammal-species-subspecies/'])}
      ${link(['IUCN Red List','https://www.iucnredlist.org/search?query='+encodeURIComponent(sp.scientific)+'&searchType=species'])}
      ${link(['Natural Earth · 1:110m','https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/'])}</div></aside>`;
  }
  function atlasClick(e){
    const b=e.target.closest('button');
    if(!b) return;
    const {jump,map,point,scroll}=b.dataset;
    if(jump){
      libraryQuery=dom.libSearch.value='';
      selectLibraryArticle(jump);
      dom.libArticle.querySelector('[data-map="one"]').focus({preventScroll:true});
      return;
    }
    if(scroll){
      const section=dom.libArticle.querySelector('.'+scroll);
      section.focus({preventScroll:true});
      section.scrollIntoView({block:'start',behavior:quietMotion()?'instant':'smooth'});
      return;
    }
    if(!map && point===undefined) return;
    const atlas=b.closest('.atlas'), sp=SPECIES_BY_ID.get(libraryCurrentId);
    let r=Number(atlas.dataset.group), idx=0;
    if(map==='all') r=oceans.findIndex(o=>o[2].split(' ').includes(sp.id.slice(0,-5)));
    else if(map==='one') r=-1;
    else if(r>=0) r=Number(point);
    else idx=Number(point);
    const selector=map?'[data-map="'+map+'"]':(b.classList.contains('map-dot')?'.map-dot':'.site-picks button')+'[data-point="'+point+'"]';
    atlas.outerHTML=worldMap(sp,r,idx);
    dom.libArticle.querySelector(selector)?.focus({preventScroll:true});
  }
