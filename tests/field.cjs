// Data integrity and offline source index. No external requests.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const load=name=>fs.readFileSync(path.resolve(__dirname,'../src',name+'.js'),'utf8');
const {SPECIES,FIELD,oceans,atlasWords}=vm.runInNewContext(['species','field','atlas'].map(load).join('\n')+';({SPECIES,FIELD,oceans,atlasWords})');
const langs=['zh-Hant','zh-Hans','en','ja'];
const checkText=s=>assert(typeof s==='string' && s.trim().length && !/[<>\uFFFD]/.test(s), s);
const cited=new Set(), names=new Set();
let sites=0;
const rows=[];
assert.equal(SPECIES.length,20);
assert.equal(SPECIES.filter(s=>s.extinct).length,1);
assert.equal(Object.keys(FIELD).length,20);
const ids=new Set(oceans.flatMap(o=>o[2].split(' ').map(s=>s+'-seal')));
assert.equal(ids.size,20);
for(const s of SPECIES){
 const f=FIELD[s.id];
 assert(f && ids.has(s.id) && atlasWords[f.kind]);
 assert(!names.has(s.scientific));
 names.add(s.scientific);
 assert.equal(s.extinct,s.iucn==='EX');
 assert(f.sites.length && f.refs.length>=2);
 for(const lang of langs){
  assert.equal(f.texts[lang].length,7);
  f.texts[lang].forEach(checkText);
  if(f.study) {
   checkText(f.study.body[lang]);
   assert(f.refs[f.study.source]);
  }
 }
 for(const site of f.sites){
  sites++;
  assert(Math.abs(site.lon)<=180 && Math.abs(site.lat)<=90);
  assert(['r','h','t','v'].includes(site.mark));
  if(s.extinct) assert.equal(site.mark,'h');
  langs.forEach(l=>checkText(site.name[l]));
 }
 for(const [label,url] of f.refs){
  checkText(label);
  assert.equal(new URL(url).protocol,'https:');
  assert(!/["<>]/.test(url));
  cited.add(url);
 }
 const paragraphs=f.texts['zh-Hant'];
 rows.push('## '+s.names['zh-Hant']+' · *'+s.scientific+'*', '',
  paragraphs[5], '', '**'+atlasWords[f.kind][0]+'**　'+paragraphs[6], '',
  ...(f.study?['**研究紀錄 '+f.study.date+'**　'+f.study.body['zh-Hant'],'']:[]),
  '參考資料　'+f.refs.map(([name,url])=>'['+name+']('+url+')').join(' · '), '');
}
const header=[
 '# 海豹分布與移動紀錄', '',
 '本索引由遊戲的繁體中文資料產生。讀者可按篇查閱原始追蹤報告、自然史資料或保育機構說明。分類採用 [海洋哺乳動物學會 2026 年 4 月名錄](https://marinemammalscience.org/science-and-publications/list-marine-mammal-species-subspecies/)。',
 '',
 '地圖採用 [Natural Earth 陸地資料](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/)。標記為代表區域，指示線指向地名。海豹實際行程、季節分布範圍和繁殖地座標不能從這些標記推算。',
 '',
 '月份採當地季節。標記個體只能代表該次追蹤，考古材料只能證明在特定時間已有個體存在。文中的研究發表年與動物移動年分開標註。沒有充分證據的跨洲路線不予推定。',''
];
if(process.argv.includes('--index'))fs.writeFileSync(path.resolve(__dirname,'../研究來源.md'),header.concat(rows).join('\n'));
console.log('PASS',names.size,'unique species in every atlas and all four languages,',sites,'geographic examples,',cited.size,'distinct reference URLs');
