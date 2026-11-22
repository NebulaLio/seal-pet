/* =========================================================
   SEALO · 小海豹基地
   Vanilla JS + WebGL SDF seal. No dependencies, no assets.
   ========================================================= */
(() => {
  'use strict';

  /* ---------------------------------------------------------
     1. The complete Phocidae family (SMM July 2025)
     20 species / 19 extant + 1 extinct
     --------------------------------------------------------- */
  const SPECIES = [
    {
      id: "harbor-seal",
      scientific: "Phoca vitulina",
      habitat: "temperate",
      pattern: "fine-spots",
      bodyHex: "#9A968B",
      bellyHex: "#D3CFC3",
      accentHex: "#59544A",
      bodyShape: "compact",
      extinct: false,
      length: "1.4–1.9 m",
      weight: "60–170 kg",
      iucn: "LC",
      names: { "zh-Hant": "港海豹", "zh-Hans": "港海豹", en: "Harbor seal", ja: "ゼニガタアザラシ" },
      info: {
        "zh-Hant": { region: "北大西洋與北太平洋沿岸（溫帶至亞寒帶）。", blurb: "港灣裡的圓圓臉小可愛，常在礁石上慵懶曬太陽。", fact: "每隻海豹的斑點圖案都獨一無二，就像指紋一樣。", diet: "魚類、頭足類、甲殼類。", dive: "通常在100公尺以淺，最深約300公尺。", life: "20–30年" },
        "zh-Hans": { region: "北大西洋与北太平洋沿岸（温带至亚寒带）。", blurb: "港湾里的圆圆脸小可爱，常在礁石上慵懒晒太阳。", fact: "每只海豹的斑点图案都独一无二，就像指纹一样。", diet: "鱼类、头足类、甲壳类。", dive: "通常在100米以浅，最深约300米。", life: "20–30年" },
        en: { region: "North Atlantic and North Pacific coasts, temperate to subarctic.", blurb: "A round-faced charmer that hauls out on rocks and beaches.", fact: "Each seal's spot pattern is unique, much like a human fingerprint.", diet: "fish, squid and crustaceans", dive: "usually <100 m, recorded to ~300 m", life: "20–30 years" },
        ja: { region: "北大西洋と北太平洋の沿岸（温帯〜亜寒帯）。", blurb: "港や岩場で日向ぼっこをする、まるまるとした愛らしいアザラシ。", fact: "個体ごとの斑点模様は指紋のようにひとつずつ異なります。", diet: "魚類、イカ・タコ類、甲殻類。", dive: "ふだんは100 m以浅、最深約300 m。", life: "20–30年" }
      }
    },
    {
      id: "spotted-seal",
      scientific: "Phoca largha",
      habitat: "arctic",
      pattern: "spots",
      bodyHex: "#A8A599",
      bellyHex: "#D9D6CB",
      accentHex: "#47443B",
      bodyShape: "compact",
      extinct: false,
      length: "1.4–1.8 m",
      weight: "65–120 kg",
      iucn: "LC",
      names: { "zh-Hant": "斑海豹", "zh-Hans": "斑海豹", en: "Spotted seal", ja: "ゴマフアザラシ" },
      info: {
        "zh-Hant": { region: "北太平洋；在鄂霍次克海與白令海的浮冰上繁殖。", blurb: "一身星點斑紋的浮冰小精靈，好奇心滿滿。", fact: "幼崽出生時披著雪白胎毛，在浮冰上哺育。", diet: "魚類、甲殼類、頭足類。", dive: "通常在50–100公尺，最深約300公尺。", life: "25–35年" },
        "zh-Hans": { region: "北太平洋；在鄂霍次克海与白令海的浮冰上繁殖。", blurb: "一身星点斑纹的浮冰小精灵，好奇心满满。", fact: "幼崽出生时披着雪白胎毛，在浮冰上哺育。", diet: "鱼类、甲壳类、头足类。", dive: "通常在50–100米，最深约300米。", life: "25–35年" },
        en: { region: "North Pacific; breeds on sea ice in the Bering and Okhotsk seas.", blurb: "A star-spotted ice dweller with a curious nature.", fact: "Pups are born in a fluffy white coat and nursed on sea ice.", diet: "fish, crustaceans and squid", dive: "usually 50–100 m, recorded to ~300 m", life: "25–35 years" },
        ja: { region: "北太平洋、ベーリング海やオホーツク海の流氷で繁殖。", blurb: "星を散らしたような斑点がかわいい、流氷の小さな住人。", fact: "生まれたばかりの子は真っ白な産毛をまとって流氷の上で育ちます。", diet: "魚類、甲殻類、イカ・タコ類。", dive: "ふだんは50–100 m、最深約300 m。", life: "25–35年" }
      }
    },
    {
      id: "ringed-seal",
      scientific: "Pusa hispida",
      habitat: "arctic",
      pattern: "rings",
      bodyHex: "#A4A8AA",
      bellyHex: "#D8DBDD",
      accentHex: "#3B4044",
      bodyShape: "compact",
      extinct: false,
      length: "1.1–1.6 m",
      weight: "50–100 kg",
      iucn: "LC",
      names: { "zh-Hant": "環斑海豹", "zh-Hans": "环斑海豹", en: "Ringed seal", ja: "ワモンアザラシ" },
      info: {
        "zh-Hant": { region: "環北極海域，以及波羅的海與拉多加湖。", blurb: "圓滾滾的環斑小海豹，是北極海冰上的堅毅住客。", fact: "用前鰭的爪子在海冰上挖出呼吸孔，冰層再厚也難不倒牠。", diet: "魚類、磷蝦、甲殼類。", dive: "通常在100公尺以淺，最深約500公尺。", life: "25–30年" },
        "zh-Hans": { region: "环北极海域，以及波罗的海与拉多加湖。", blurb: "圆滚滚的环斑小海豹，是北极海冰上的坚毅住客。", fact: "用前鳍的爪子在海冰上挖出呼吸孔，冰层再厚也难不倒它。", diet: "鱼类、磷虾、甲壳类。", dive: "通常在100米以浅，最深约500米。", life: "25–30年" },
        en: { region: "Circumpolar Arctic, plus the Baltic Sea and Lake Ladoga.", blurb: "A plump Arctic resident marked with pale rings.", fact: "It claws breathing holes through thick sea ice with its front flippers.", diet: "fish, krill and crustaceans", dive: "usually <100 m, recorded to ~500 m", life: "25–30 years" },
        ja: { region: "北極海の周極域、バルト海、ラドガ湖。", blurb: "まるまるとした体に環模様がある、北極の海氷のたくましい住人。", fact: "前肢の爪で厚い海氷に呼吸用の穴を掘り続けます。", diet: "魚類、オキアミ、甲殻類。", dive: "ふだんは100 m以浅、最深約500 m。", life: "25–30年" }
      }
    },
    {
      id: "saimaa-ringed-seal",
      scientific: "Pusa saimensis",
      habitat: "temperate",
      pattern: "rings",
      bodyHex: "#6E7275",
      bellyHex: "#AAAEB0",
      accentHex: "#393D40",
      bodyShape: "compact",
      extinct: false,
      length: "1.3–1.45 m",
      weight: "50–90 kg",
      iucn: "EN",
      names: { "zh-Hant": "塞馬環斑海豹", "zh-Hans": "塞马环斑海豹", en: "Saimaa ringed seal", ja: "サイマーワモンアザラシ" },
      info: {
        "zh-Hant": { region: "芬蘭塞馬湖（淡水湖泊）。", blurb: "隱居芬蘭湖中的珍稀小圓臉，全世界只有數百隻。", fact: "自末次冰期以來就被困在淡水湖中，是極度瀕危的珍稀海豹。", diet: "白鮭、河鱸等小魚。", dive: "通常在40公尺以淺的湖中。", life: "20–30年" },
        "zh-Hans": { region: "芬兰塞马湖（淡水湖泊）。", blurb: "隐居芬兰湖中的珍稀小圆脸，全世界只有数百只。", fact: "自末次冰期以来就被困在淡水湖中，是极度濒危的珍稀海豹。", diet: "白鲑、河鲈等小鱼。", dive: "通常在40米以浅的湖中。", life: "20–30年" },
        en: { region: "Lake Saimaa, Finland (freshwater).", blurb: "A rare lake dweller found only in Finland.", fact: "Landlocked since the last ice age, only a few hundred remain.", diet: "small fish such as vendace, perch and roach", dive: "usually <40 m within the lake", life: "20–30 years" },
        ja: { region: "フィンランドのサイマー湖のみ（淡水）。", blurb: "フィンランドの湖にだけ棲む、世界でも数少ない貴重なアザラシ。", fact: "最終氷期から湖に取り残された、数百頭しかいない希少種です。", diet: "小魚（ワカサギ、スズキ、ローチなど）。", dive: "ふだんは40 m以浅の湖内。", life: "20–30年" }
      }
    },
    {
      id: "baikal-seal",
      scientific: "Pusa sibirica",
      habitat: "temperate",
      pattern: "plain",
      bodyHex: "#6A6D6F",
      bellyHex: "#B4B7B9",
      accentHex: "#3D4043",
      bodyShape: "compact",
      extinct: false,
      length: "1.2–1.4 m",
      weight: "60–120 kg",
      iucn: "LC",
      names: { "zh-Hant": "貝加爾海豹", "zh-Hans": "贝加尔海豹", en: "Baikal seal", ja: "バイカルアザラシ" },
      info: {
        "zh-Hant": { region: "俄羅斯貝加爾湖（淡水湖泊）。", blurb: "住在世界最深淡水湖裡的小海豹，可愛又神秘。", fact: "貝加爾湖是世界最深、最古老的湖泊，正是牠們唯一的家園。", diet: "以油魚（貝湖魚科）為主。", dive: "通常在10–50公尺，最深約300公尺。", life: "最長約50年" },
        "zh-Hans": { region: "俄罗斯贝加尔湖（淡水湖泊）。", blurb: "住在世界最深淡水湖里的小海豹，可爱又神秘。", fact: "贝加尔湖是世界最深、最古老的湖泊，正是它们唯一的家园。", diet: "以油鱼（贝湖鱼科）为主。", dive: "通常在10–50米，最深约300米。", life: "最长约50年" },
        en: { region: "Lake Baikal, Siberia (freshwater).", blurb: "A little seal of the world's deepest lake.", fact: "Endemic to Lake Baikal, the world's deepest and oldest lake.", diet: "mainly golomyanka oilfish", dive: "usually 10–50 m, recorded to ~300 m", life: "up to ~50 years" },
        ja: { region: "シベリアのバイカル湖のみ（淡水）。", blurb: "世界で最も深い湖に棲む、謎めいた小さなアザラシ。", fact: "世界で最も深く、最も古いバイカル湖だけに暮らすアザラシです。", diet: "主に油魚のゴロミャンカ。", dive: "ふだんは10–50 m、最深約300 m。", life: "最長約50年" }
      }
    },
    {
      id: "caspian-seal",
      scientific: "Pusa caspica",
      habitat: "temperate",
      pattern: "spots",
      bodyHex: "#9CA2A5",
      bellyHex: "#D0D5D7",
      accentHex: "#4C5255",
      bodyShape: "compact",
      extinct: false,
      length: "1.2–1.5 m",
      weight: "50–90 kg",
      iucn: "EN",
      names: { "zh-Hant": "裏海海豹", "zh-Hans": "里海海豹", en: "Caspian seal", ja: "カスピカイアザラシ" },
      info: {
        "zh-Hant": { region: "裏海（內陸鹹水湖）。", blurb: "裏海的獨有居民，圓圓眼睛惹人憐愛。", fact: "在裏海北部的冬季浮冰上產仔，是裏海唯一的「海」豹。", diet: "小魚（黍鯡、鰕虎魚）與甲殼類。", dive: "通常在50公尺以淺，最深約200公尺。", life: "25–35年" },
        "zh-Hans": { region: "里海（内陆咸水湖）。", blurb: "里海的独有居民，圆圆眼睛惹人怜爱。", fact: "在里海北部的冬季浮冰上产仔，是里海唯一的「海」豹。", diet: "小鱼（黍鲱、虾虎鱼）与甲壳类。", dive: "通常在50米以浅，最深约200米。", life: "25–35年" },
        en: { region: "Caspian Sea only.", blurb: "The Caspian Sea's own round-eyed resident.", fact: "It pups on winter ice in the northern Caspian, the sea's only seal.", diet: "small fish (sprats, gobies) and crustaceans", dive: "usually <50 m, recorded to ~200 m", life: "25–35 years" },
        ja: { region: "カスピ海のみ。", blurb: "カスピ海だけに棲む、つぶらな瞳が愛らしいアザラシ。", fact: "カスピ海北部の冬の流氷で出産する、この海唯一のアザラシです。", diet: "小魚（スプラット、ハゼなど）、甲殻類。", dive: "ふだんは50 m以浅、最深約200 m。", life: "25–35年" }
      }
    },
    {
      id: "ribbon-seal",
      scientific: "Histriophoca fasciata",
      habitat: "arctic",
      pattern: "ribbons",
      bodyHex: "#453D36",
      bellyHex: "#C8BEA9",
      accentHex: "#E9E0C9",
      bodyShape: "slender",
      extinct: false,
      length: "1.5–1.8 m",
      weight: "70–110 kg",
      iucn: "LC",
      names: { "zh-Hant": "帶紋海豹", "zh-Hans": "带纹海豹", en: "Ribbon seal", ja: "クラカケアザラシ" },
      info: {
        "zh-Hant": { region: "白令海與鄂霍次克海。", blurb: "身上繫著緞帶般白環的優雅海豹，十分罕見。", fact: "成體暗色的身軀上，環繞著四道寬闊的白環。", diet: "魚類、頭足類、甲殼類。", dive: "通常在100–300公尺，最深約600公尺。", life: "20–30年" },
        "zh-Hans": { region: "白令海与鄂霍次克海。", blurb: "身上系着缎带般白环的优雅海豹，十分罕见。", fact: "成体暗色的身躯上，环绕着四道宽阔的白环。", diet: "鱼类、头足类、甲壳类。", dive: "通常在100–300米，最深约600米。", life: "20–30年" },
        en: { region: "Bering Sea and Sea of Okhotsk.", blurb: "An elegant, rarely seen seal wrapped in white bands.", fact: "Adults sport four broad white bands circling a dark body.", diet: "fish, squid and crustaceans", dive: "usually 100–300 m, recorded to ~600 m", life: "20–30 years" },
        ja: { region: "ベーリング海とオホーツク海。", blurb: "リボンのような白い帯をまとった、とても珍しい優雅なアザラシ。", fact: "成獣の暗い体には、はっきりした白い帯が4本めぐっています。", diet: "魚類、イカ・タコ類、甲殻類。", dive: "ふだんは100–300 m、最深約600 m。", life: "20–30年" }
      }
    },
    {
      id: "harp-seal",
      scientific: "Pagophilus groenlandicus",
      habitat: "arctic",
      pattern: "harp",
      bodyHex: "#B9BEC2",
      bellyHex: "#E5E8EA",
      accentHex: "#282D32",
      bodyShape: "slender",
      extinct: false,
      length: "1.5–1.9 m",
      weight: "100–180 kg",
      iucn: "NT",
      names: { "zh-Hant": "豎琴海豹", "zh-Hans": "竖琴海豹", en: "Harp seal", ja: "タテゴトアザラシ" },
      info: {
        "zh-Hant": { region: "北大西洋浮冰（西北大西洋、格陵蘭海、白海）。", blurb: "小時候雪白圓潤，長大後背上長出豎琴花紋。", fact: "新生幼崽披著雪白的胎毛，長大換毛後才出現豎琴狀斑紋。", diet: "魚類（毛鱗魚、北極鱈）、磷蝦與甲殼類。", dive: "通常在150公尺以淺，最深約500公尺。", life: "25–30年" },
        "zh-Hans": { region: "北大西洋浮冰（西北大西洋、格陵兰海、白海）。", blurb: "小时候雪白圆润，长大后背上长出竖琴花纹。", fact: "新生幼崽披着雪白的胎毛，长大换毛后才出现竖琴状斑纹。", diet: "鱼类（毛鳞鱼、北极鳕）、磷虾与甲壳类。", dive: "通常在150米以浅，最深约500米。", life: "25–30年" },
        en: { region: "North Atlantic pack ice: NW Atlantic, Greenland Sea, White Sea.", blurb: "Snow-white as a pup, harp-marked as an adult.", fact: "Newborns wear a pure-white 'whitecoat' before moulting.", diet: "fish (capelin, polar cod), krill and crustaceans", dive: "usually <150 m, recorded to ~500 m", life: "25–30 years" },
        ja: { region: "北大西洋の流氷（ニューファンドランド沖、グリーンランド海、白海）。", blurb: "赤ちゃんは真っ白、成長すると背中に竪琴の模様が現れるアザラシ。", fact: "生まれた子は「ホワイトコート」と呼ばれる白い産毛をまとっています。", diet: "魚類（カラフトシシャモなど）、オキアミ、甲殻類。", dive: "ふだんは150 m以浅、最深約500 m。", life: "25–30年" }
      }
    },
    {
      id: "hooded-seal",
      scientific: "Cystophora cristata",
      habitat: "arctic",
      pattern: "mottled",
      bodyHex: "#A9B2B8",
      bellyHex: "#DCE1E4",
      accentHex: "#232A31",
      bodyShape: "robust",
      extinct: false,
      length: "2.0–3.0 m",
      weight: "150–400 kg",
      iucn: "EN",
      names: { "zh-Hant": "冠海豹", "zh-Hans": "冠海豹", en: "Hooded seal", ja: "ズキンアザラシ" },
      info: {
        "zh-Hant": { region: "北大西洋（格陵蘭、揚馬延島、紐芬蘭一帶）。", blurb: "頭頂會吹出紅色「氣球」的搞笑潛水高手。", fact: "雄海豹能把鼻腔裡的紅色氣囊充氣，鼓起像頭罩一樣。", diet: "魚類、魷魚、甲殼類。", dive: "通常在100–600公尺，最深約1000公尺。", life: "25–35年" },
        "zh-Hans": { region: "北大西洋（格陵兰、扬马延岛、纽芬兰一带）。", blurb: "头顶会吹出红色「气球」的搞笑潜水高手。", fact: "雄海豹能把鼻腔里的红色气囊充气，鼓起像头罩一样。", diet: "鱼类、鱿鱼、甲壳类。", dive: "通常在100–600米，最深约1000米。", life: "25–35年" },
        en: { region: "North Atlantic: Greenland, Jan Mayen, Newfoundland.", blurb: "A deep-diving oddball that blows up a red balloon.", fact: "Adult males inflate a red nasal sac into a balloon-like hood.", diet: "fish, squid and crustaceans", dive: "usually 100–600 m, recorded to ~1000 m", life: "25–35 years" },
        ja: { region: "北大西洋（グリーンランド、ヤンマイエン島、ニューファンドランド沖）。", blurb: "頭に赤い「風船」をふくらませる、ユニークな深海ダイバー。", fact: "オスは鼻の中の赤い袋をふくらませて、頭巾のような冠を作ります。", diet: "魚類、イカ類、甲殻類。", dive: "ふだんは100–600 m、最深約1000 m。", life: "25–35年" }
      }
    },
    {
      id: "bearded-seal",
      scientific: "Erignathus barbatus",
      habitat: "arctic",
      pattern: "plain",
      bodyHex: "#8B8478",
      bellyHex: "#BDB6A8",
      accentHex: "#565044",
      bodyShape: "robust",
      extinct: false,
      length: "2.0–2.5 m",
      weight: "200–400 kg",
      iucn: "NT",
      names: { "zh-Hant": "髯海豹", "zh-Hans": "髯海豹", en: "Bearded seal", ja: "アゴヒゲアザラシ" },
      info: {
        "zh-Hant": { region: "環北極的淺海海域。", blurb: "留著濃密鬍鬚、性格悠閒的北極大個子。", fact: "長而密的觸鬚能「摸索」海底，找出藏身的貝類與蝦蟹。", diet: "蛤蜊、螃蟹、蝦等底棲生物。", dive: "通常在100公尺以淺，最深約300公尺。", life: "25–30年" },
        "zh-Hans": { region: "环北极的浅海海域。", blurb: "留着浓密胡须、性格悠闲的北极大个子。", fact: "长而密的触须能「摸索」海底，找出藏身的贝类与虾蟹。", diet: "蛤蜊、螃蟹、虾等底栖生物。", dive: "通常在100米以浅，最深约300米。", life: "25–30年" },
        en: { region: "Circumpolar Arctic, shallow seas.", blurb: "An easy-going Arctic giant with a bushy moustache.", fact: "Its long, dense whiskers feel out prey on the seafloor.", diet: "clams, crabs and shrimp on the seabed", dive: "usually <100 m, recorded to ~300 m", life: "25–30 years" },
        ja: { region: "北極海の周極域の浅い海域。", blurb: "立派なひげを蓄えた、のんびり屋の北極の大きなアザラシ。", fact: "長く密生したひげ（触毛）で海底の獲物を探り当てます。", diet: "二枚貝、カニ、エビなど底生生物。", dive: "ふだんは100 m以浅、最深約300 m。", life: "25–30年" }
      }
    },
    {
      id: "grey-seal",
      scientific: "Halichoerus grypus",
      habitat: "temperate",
      pattern: "blotches",
      bodyHex: "#9BA1A4",
      bellyHex: "#CBCFD1",
      accentHex: "#454C52",
      bodyShape: "long-snout",
      extinct: false,
      length: "1.8–2.6 m",
      weight: "150–350 kg",
      iucn: "LC",
      names: { "zh-Hant": "灰海豹", "zh-Hans": "灰海豹", en: "Grey seal", ja: "ハイイロアザラシ" },
      info: {
        "zh-Hant": { region: "北大西洋（波羅的海、英國、冰島、挪威、加拿大東岸）。", blurb: "長著「羅馬鼻」的灰海豹，眼神溫柔又有點呆萌。", fact: "屬名 Halichoerus 的意思是「鉤鼻海豬」。", diet: "魚類、頭足類、甲殼類。", dive: "通常在30–70公尺，最深約300公尺。", life: "25–35年" },
        "zh-Hans": { region: "北大西洋（波罗的海、英国、冰岛、挪威、加拿大东岸）。", blurb: "长着「罗马鼻」的灰海豹，眼神温柔又有点呆萌。", fact: "属名 Halichoerus 的意思是「钩鼻海猪」。", diet: "鱼类、头足类、甲壳类。", dive: "通常在30–70米，最深约300米。", life: "25–35年" },
        en: { region: "North Atlantic: Baltic, UK, Iceland, Norway, eastern Canada.", blurb: "A gentle grey seal with a distinct 'Roman nose'.", fact: "Its genus name Halichoerus means 'hook-nosed sea pig'.", diet: "fish, squid and crustaceans", dive: "usually 30–70 m, recorded to ~300 m", life: "25–35 years" },
        ja: { region: "北大西洋（バルト海、英国、アイスランド、ノルウェー、カナダ東岸）。", blurb: "「ローマ人のような鼻」が特徴的な、おっとりした灰色のアザラシ。", fact: "属名 Halichoerus は「鉤鼻の海のブタ」を意味します。", diet: "魚類、イカ・タコ類、甲殻類。", dive: "ふだんは30–70 m、最深約300 m。", life: "25–35年" }
      }
    },
    {
      id: "mediterranean-monk-seal",
      scientific: "Monachus monachus",
      habitat: "temperate",
      pattern: "plain",
      bodyHex: "#4A4238",
      bellyHex: "#6F6659",
      accentHex: "#2C2621",
      bodyShape: "robust",
      extinct: false,
      length: "2.0–2.5 m",
      weight: "200–300 kg",
      iucn: "VU",
      names: { "zh-Hant": "地中海僧海豹", "zh-Hans": "地中海僧海豹", en: "Mediterranean monk seal", ja: "チチュウカイモンクアザラシ" },
      info: {
        "zh-Hant": { region: "地中海、愛琴海與東大西洋（馬德拉島、布朗角）。", blurb: "像隱士一樣棲身海蝕洞的珍稀僧海豹。", fact: "在海蝕洞穴裡繁殖，是世上最瀕危的海洋哺乳動物之一。", diet: "魚類、章魚。", dive: "通常在100公尺以淺，最深約200公尺。", life: "20–30年" },
        "zh-Hans": { region: "地中海、爱琴海与东大西洋（马德拉岛、布朗角）。", blurb: "像隐士一样栖身海蚀洞的珍稀僧海豹。", fact: "在海蚀洞穴里繁殖，是世上最濒危的海洋哺乳动物之一。", diet: "鱼类、章鱼。", dive: "通常在100米以浅，最深约200米。", life: "20–30年" },
        en: { region: "Mediterranean Sea and NE Atlantic (Madeira, Cape Blanc).", blurb: "A rare monk-like seal that hides in sea caves.", fact: "It breeds in wave-battered sea caves, one of the rarest pinnipeds.", diet: "fish and octopus", dive: "usually <100 m, recorded to ~200 m", life: "20–30 years" },
        ja: { region: "地中海・エーゲ海と東大西洋（マデイラ島、ブラン岬）。", blurb: "海蝕洞に隠れ住む、世界でも希少な「僧侶」のようなアザラシ。", fact: "波打ち際の洞窟で繁殖する、最も絶滅が危惧される海獣のひとつです。", diet: "魚類、タコ類。", dive: "ふだんは100 m以浅、最深約200 m。", life: "20–30年" }
      }
    },
    {
      id: "hawaiian-monk-seal",
      scientific: "Neomonachus schauinslandi",
      habitat: "tropical",
      pattern: "plain",
      bodyHex: "#8D8678",
      bellyHex: "#C3BCAD",
      accentHex: "#585146",
      bodyShape: "compact",
      extinct: false,
      length: "2.1–2.4 m",
      weight: "150–270 kg",
      iucn: "VU",
      names: { "zh-Hant": "夏威夷僧海豹", "zh-Hans": "夏威夷僧海豹", en: "Hawaiian monk seal", ja: "ハワイモンクアザラシ" },
      info: {
        "zh-Hant": { region: "夏威夷群島（西北群島與主要島嶼）。", blurb: "夏威夷沙灘上愛睡懶覺的珍稀僧海豹。", fact: "大多時候獨來獨往，常在沙灘上長時間休息。", diet: "魚類、頭足類、甲殼類。", dive: "通常在60–100公尺，最深約500公尺。", life: "25–30年" },
        "zh-Hans": { region: "夏威夷群岛（西北群岛与主要岛屿）。", blurb: "夏威夷沙滩上爱睡懒觉的珍稀僧海豹。", fact: "大多时候独来独往，常在沙滩上长时间休息。", diet: "鱼类、头足类、甲壳类。", dive: "通常在60–100米，最深约500米。", life: "25–30年" },
        en: { region: "Hawaiian Islands (NW and main islands).", blurb: "A beach-loving, mostly solitary Hawaiian native.", fact: "It hauls out to rest on sandy beaches, largely alone.", diet: "fish, squid and crustaceans", dive: "usually 60–100 m, recorded to ~500 m", life: "25–30 years" },
        ja: { region: "ハワイ諸島（北西ハワイ諸島と主要8島）。", blurb: "ハワイの砂浜でひなたぼっこが大好きな、珍しい僧アザラシ。", fact: "ふだんは単独で暮らし、砂浜で長い時間休息します。", diet: "魚類、イカ・タコ類、甲殻類。", dive: "ふだんは60–100 m、最深約500 m。", life: "25–30年" }
      }
    },
    {
      id: "caribbean-monk-seal",
      scientific: "Neomonachus tropicalis",
      habitat: "tropical",
      pattern: "plain",
      bodyHex: "#7A6E5D",
      bellyHex: "#AFA38E",
      accentHex: "#4C4336",
      bodyShape: "compact",
      extinct: true,
      length: "2.0–2.4 m",
      weight: "170–270 kg",
      iucn: "EX",
      names: { "zh-Hant": "加勒比僧海豹", "zh-Hans": "加勒比僧海豹", en: "Caribbean monk seal", ja: "カリブモンクアザラシ" },
      info: {
        "zh-Hant": { region: "昔日加勒比海與墨西哥灣（已滅絕，最後確認於1952年）。", blurb: "曾悠遊加勒比海的僧海豹，如今只能緬懷。", fact: "人類獵捕致其滅絕，是最早絕跡的海豹，最後確認於1952年。", diet: "魚類、頭足類、甲殼類（歷史紀錄）。", dive: "記錄甚少。", life: "估計約20年" },
        "zh-Hans": { region: "昔日加勒比海与墨西哥湾（已灭绝，最后确认于1952年）。", blurb: "曾悠游加勒比海的僧海豹，如今只能缅怀。", fact: "人类猎捕致其灭绝，是最早绝迹的海豹，最后确认于1952年。", diet: "鱼类、头足类、甲壳类（历史记录）。", dive: "记录甚少。", life: "估计约20年" },
        en: { region: "Formerly Caribbean Sea and Gulf of Mexico; extinct (last confirmed 1952).", blurb: "Once a Caribbean swimmer, now gone forever.", fact: "The first seal driven extinct by humans; last confirmed in 1952.", diet: "fish, squid and crustaceans (historical)", dive: "little documented", life: "estimated ~20 years" },
        ja: { region: "かつてカリブ海・メキシコ湾（絶滅、最後の確認は1952年）。", blurb: "かつてカリブ海を泳いでいた僧アザラシ。今はもう会えません。", fact: "人間の狩猟で最初に絶滅したアザラシで、最後の確認は1952年です。", diet: "魚類、イカ・タコ類、甲殻類（歴史的記録）。", dive: "詳しい記録はほとんどありません。", life: "推定約20年" }
      }
    },
    {
      id: "northern-elephant-seal",
      scientific: "Mirounga angustirostris",
      habitat: "temperate",
      pattern: "plain",
      bodyHex: "#7B6B59",
      bellyHex: "#A9977F",
      accentHex: "#4C4033",
      bodyShape: "huge",
      extinct: false,
      length: "2.5–5.0 m",
      weight: "400–2300 kg",
      iucn: "LC",
      names: { "zh-Hant": "北象海豹", "zh-Hans": "北象海豹", en: "Northern elephant seal", ja: "キタゾウアザラシ" },
      info: {
        "zh-Hant": { region: "北太平洋；在加州與墨西哥島嶼繁殖，洄游至阿拉斯加。", blurb: "鼻子像象鼻的巨大海豹，潛水深不可測。", fact: "雄海豹體重可逾兩噸，是雌性的數倍重，性別差異極大。", diet: "深海魚類與魷魚。", dive: "通常在300–800公尺，最深約1700公尺。", life: "雌約20年，雄約14年" },
        "zh-Hans": { region: "北太平洋；在加州与墨西哥岛屿繁殖，洄游至阿拉斯加。", blurb: "鼻子像象鼻的巨大海豹，潜水深不可测。", fact: "雄海豹体重可逾两吨，是雌性的数倍重，性别差异极大。", diet: "深海鱼类与鱿鱼。", dive: "通常在300–800米，最深约1700米。", life: "雌约20年，雄约14年" },
        en: { region: "North Pacific; breeds on Californian and Mexican islands, ranges to Alaska.", blurb: "A huge, elephant-trunked deep diver.", fact: "Males can exceed 2 tonnes — several times a female's weight.", diet: "deep-sea fish and squid", dive: "usually 300–800 m, recorded to ~1700 m", life: "females ~20, males ~14 years" },
        ja: { region: "北太平洋（カリフォルニア・メキシコの島々で繁殖、アラスカまで回遊）。", blurb: "象のような大きな鼻を持つ巨大アザラシ、潜水の達人。", fact: "オスは2トンを超え、メスの数倍もの体重になります。", diet: "深海の魚類、イカ類。", dive: "ふだんは300–800 m、最深約1700 m。", life: "メス約20年、オス約14年" }
      }
    },
    {
      id: "southern-elephant-seal",
      scientific: "Mirounga leonina",
      habitat: "antarctic",
      pattern: "plain",
      bodyHex: "#6A5D4F",
      bellyHex: "#9B8C79",
      accentHex: "#42382E",
      bodyShape: "huge",
      extinct: false,
      length: "2.5–5.8 m",
      weight: "400–3700 kg",
      iucn: "LC",
      names: { "zh-Hant": "南象海豹", "zh-Hans": "南象海豹", en: "Southern elephant seal", ja: "ミナミゾウアザラシ" },
      info: {
        "zh-Hant": { region: "亞南極與南極周邊島嶼。", blurb: "地球上最大的海豹，名副其實的海中巨無霸。", fact: "是所有鰭足類中體型最大的，雄性能超過三噸半。", diet: "魷魚、魚類。", dive: "通常在300–800公尺，最深約2000公尺。", life: "約20年" },
        "zh-Hans": { region: "亚南极与南极周边岛屿。", blurb: "地球上最大的海豹，名副其实的海中巨无霸。", fact: "是所有鳍足类中体型最大的，雄性能超过三吨半。", diet: "鱿鱼、鱼类。", dive: "通常在300–800米，最深约2000米。", life: "约20年" },
        en: { region: "Subantarctic and Antarctic islands.", blurb: "The largest seal on Earth, a true ocean giant.", fact: "The biggest of all pinnipeds; males can exceed 3.5 tonnes.", diet: "squid and fish", dive: "usually 300–800 m, recorded to ~2000 m", life: "~20 years" },
        ja: { region: "亜南極・南極周辺の島々。", blurb: "地球上で最大のアザラシ、まさに海のジャイアント。", fact: "すべての鰭脚類の中で最大で、オスは3.5トンを超えます。", diet: "イカ類、魚類。", dive: "ふだんは300–800 m、最深約2000 m。", life: "約20年" }
      }
    },
    {
      id: "leopard-seal",
      scientific: "Hydrurga leptonyx",
      habitat: "antarctic",
      pattern: "leopard",
      bodyHex: "#C7CCD1",
      bellyHex: "#E7EAEC",
      accentHex: "#363B41",
      bodyShape: "slender",
      extinct: false,
      length: "2.4–3.6 m",
      weight: "300–500 kg",
      iucn: "LC",
      names: { "zh-Hant": "豹海豹", "zh-Hans": "豹海豹", en: "Leopard seal", ja: "ヒョウアザラシ" },
      info: {
        "zh-Hant": { region: "南極與亞南極海域。", blurb: "身手矯健的南極掠食者，身上披著豹紋大衣。", fact: "是南極的頂級掠食者，會獵食企鵝，甚至其他海豹。", diet: "磷蝦、魚類、企鵝與其他海豹。", dive: "通常在100公尺以淺，最深約300公尺。", life: "20–26年" },
        "zh-Hans": { region: "南极与亚南极海域。", blurb: "身手矫健的南极掠食者，身上披着豹纹大衣。", fact: "是南极的顶级掠食者，会猎食企鹅，甚至其他海豹。", diet: "磷虾、鱼类、企鹅与其他海豹。", dive: "通常在100米以浅，最深约300米。", life: "20–26年" },
        en: { region: "Antarctic and subantarctic waters.", blurb: "A sleek Antarctic hunter in a spotted coat.", fact: "An Antarctic apex predator that hunts penguins and even other seals.", diet: "krill, fish, penguins and other seals", dive: "usually <100 m, recorded to ~300 m", life: "20–26 years" },
        ja: { region: "南極および亜南極の海域。", blurb: "ヒョウ柄のコートをまとった、南極のしなやかなハンター。", fact: "ペンギンや他のアザラシを積極的に狩る、南極の頂点捕食者です。", diet: "オキアミ、魚類、ペンギン、他のアザラシ。", dive: "ふだんは100 m以浅、最深約300 m。", life: "20–26年" }
      }
    },
    {
      id: "weddell-seal",
      scientific: "Leptonychotes weddellii",
      habitat: "antarctic",
      pattern: "mottled",
      bodyHex: "#5F6764",
      bellyHex: "#B8BEBB",
      accentHex: "#878F8C",
      bodyShape: "robust",
      extinct: false,
      length: "2.5–3.5 m",
      weight: "400–600 kg",
      iucn: "LC",
      names: { "zh-Hant": "威德爾海豹", "zh-Hans": "威德尔海豹", en: "Weddell seal", ja: "ウェッデルアザラシ" },
      info: {
        "zh-Hant": { region: "南極沿岸與固定冰。", blurb: "在南極冰下哼著歌的悠哉潛水好手。", fact: "用牙齒在冰層上磨出並維持呼吸孔，是分布最南的哺乳動物。", diet: "魚類、魷魚。", dive: "通常在100–400公尺，最深約600公尺。", life: "20–30年" },
        "zh-Hans": { region: "南极沿岸与固定冰。", blurb: "在南极冰下哼着歌的悠哉潜水好手。", fact: "用牙齿在冰层上磨出并维持呼吸孔，是分布最南的哺乳动物。", diet: "鱼类、鱿鱼。", dive: "通常在100–400米，最深约600米。", life: "20–30年" },
        en: { region: "Antarctic coast and fast ice.", blurb: "A laid-back diver that sings under Antarctic ice.", fact: "It rasps breathing holes in the ice with its teeth; the southernmost mammal.", diet: "fish and squid", dive: "usually 100–400 m, recorded to ~600 m", life: "20–30 years" },
        ja: { region: "南極の沿岸と定着氷。", blurb: "南極の氷の下で歌う、のんびり屋の潜水名手。", fact: "歯で氷に呼吸孔を開け続ける、最も南に分布する哺乳類です。", diet: "魚類、イカ類。", dive: "ふだんは100–400 m、最深約600 m。", life: "20–30年" }
      }
    },
    {
      id: "crabeater-seal",
      scientific: "Lobodon carcinophaga",
      habitat: "antarctic",
      pattern: "scars",
      bodyHex: "#B7B1A4",
      bellyHex: "#E3DED3",
      accentHex: "#746C5E",
      bodyShape: "slender",
      extinct: false,
      length: "2.2–2.6 m",
      weight: "200–300 kg",
      iucn: "LC",
      names: { "zh-Hant": "食蟹海豹", "zh-Hans": "食蟹海豹", en: "Crabeater seal", ja: "カニクイアザラシ" },
      info: {
        "zh-Hant": { region: "南極浮冰區。", blurb: "名字叫「食蟹」卻只吃磷蝦，是地球上數量最多的海豹。", fact: "名字雖叫「食蟹」，其實幾乎只吃磷蝦，用葉狀牙齒當濾網。", diet: "幾乎全為南極磷蝦。", dive: "通常在100公尺以淺，最深約400公尺。", life: "20–40年" },
        "zh-Hans": { region: "南极浮冰区。", blurb: "名字叫「食蟹」却只吃磷虾，是地球上数量最多的海豹。", fact: "名字虽叫「食蟹」，其实几乎只吃磷虾，用叶状牙齿当滤网。", diet: "几乎全为南极磷虾。", dive: "通常在100米以浅，最深约400米。", life: "20–40年" },
        en: { region: "Antarctic pack ice.", blurb: "Despite its name, it dines on krill — the most abundant seal.", fact: "It eats krill, not crabs, sieving them with lobed teeth.", diet: "almost entirely Antarctic krill", dive: "usually <100 m, recorded to ~400 m", life: "20–40 years" },
        ja: { region: "南極の流氷域。", blurb: "カニを食べずにオキアミを食べる、地球上で最も数の多いアザラシ。", fact: "名前のわりに主食はオキアミで、葉状の歯で濾し取って食べます。", diet: "ほぼ南極オキアミのみ。", dive: "ふだんは100 m以浅、最深約400 m。", life: "20–40年" }
      }
    },
    {
      id: "ross-seal",
      scientific: "Ommatophoca rossii",
      habitat: "antarctic",
      pattern: "plain",
      bodyHex: "#5B5651",
      bellyHex: "#D9D4CA",
      accentHex: "#8C867D",
      bodyShape: "big-eyes",
      extinct: false,
      length: "1.7–2.1 m",
      weight: "130–200 kg",
      iucn: "LC",
      names: { "zh-Hant": "羅斯海豹", "zh-Hans": "罗斯海豹", en: "Ross seal", ja: "ロスアザラシ" },
      info: {
        "zh-Hant": { region: "南極浮冰區。", blurb: "大眼汪汪的南極神秘客，難得一見。", fact: "擁有所有海豹中相對體型最大的眼睛，適合幽暗深海。", diet: "魷魚、魚類。", dive: "通常在100–300公尺，最深約800公尺。", life: "約20年" },
        "zh-Hans": { region: "南极浮冰区。", blurb: "大眼汪汪的南极神秘客，难得一见。", fact: "拥有所有海豹中相对体型最大的眼睛，适合幽暗深海。", diet: "鱿鱼、鱼类。", dive: "通常在100–300米，最深约800米。", life: "约20年" },
        en: { region: "Antarctic pack ice.", blurb: "A big-eyed, seldom-seen Antarctic mystery.", fact: "It has the largest eyes relative to body size of any seal.", diet: "squid and fish", dive: "usually 100–300 m, recorded to ~800 m", life: "~20 years" },
        ja: { region: "南極の流氷域。", blurb: "大きな瞳が愛らしい、めったに姿を見せない南極のミステリー。", fact: "すべてのアザラシの中で、体のわりに最も大きな目を持ちます。", diet: "イカ類、魚類。", dive: "ふだんは100–300 m、最深約800 m。", life: "約20年" }
      }
    }
  ];

  const SPECIES_BY_ID = new Map(SPECIES.map((s) => [s.id, s]));

  /* Detailed library articles, keyed by species id and then by locale.
     Filled by the library content block below; the fallback keeps the
     reading room usable even if an article is missing. */
  const LIBRARY = {
  "harbor-seal": {
    "zh-Hant": {
      "overview": "港海豹（Phoca vitulina）屬於海豹科海豹屬，是分布最廣的鰭足類之一。牠們沿北半球溫帶與寒帶海岸分布，涵蓋北大西洋與北太平洋，常出沒於河口、港灣與沙洲。與許多海豹不同，牠們對固定的上岸點相當忠誠，會反覆使用同一處休息地。",
      "appearance": "成體通常長 1.4–1.9 公尺、重 60–170 公斤，雄性略大於雌性。身體呈魚雷狀，頭部圓鈍且沒有外耳殼，背部散布深色斑點，體色由灰白到深褐不等。每一隻的斑紋組合都不相同，宛如指紋。",
      "behavior": "牠們多半獨居或成小群活動，並不形成嚴密的社會階層。繁殖期在春夏季，雌性在潮間帶或岩礁上產下單一幼崽，幼崽出生後數小時便能游泳。牠們以低沉的喉音與拍打水面溝通，並隨季節在覓食區與休息點之間短程移動。",
      "foraging": "食物以魚類為主，也吃頭足類與甲殼類。牠們多在沿岸淺水覓食，通常下潛不到 100 公尺，但記錄到可達約 300 公尺。潛水時間一般不長，需要靠上岸休息來恢復。",
      "conservation": "目前列為無危（LC），全球族群大致穩定。主要威脅包括漁業誤捕、棲地開發與人類在繁殖地的干擾。",
      "facts": [
        "牠們沒有外耳殼，在陸上只能靠腹部蠕動前進，無法像海獅那樣用前肢撐起身體。",
        "鬍鬚根部密布神經，能偵測獵物游過留下的水流擾動。",
        "同一隻個體可能連續多年回到同一個休息點，形成穩定的返家習性。"
      ]
    },
    "zh-Hans": {
      "overview": "港海豹（Phoca vitulina）属食肉目海豹科海豹属，是分布最广的鳍足类之一，沿北大西洋与北太平洋的温带和寒带海岸线分布，并延伸至北极边缘。它没有外耳廓，面部轮廓圆钝，在不同海域形成多个地理亚种，是海岸生态中最常被观察到的海豹之一。",
      "appearance": "体长通常1.4–1.9米，体重60–170千克，雄性一般略大于雌性，身体呈流线型，四肢为鳍状。毛色从浅灰黄到深灰褐不等，全身散布大小不一的深色斑点，腹部颜色较浅，斑点图案个体差异很大。头部圆润，吻部较短，没有外耳廓，鼻孔呈V形。",
      "behavior": "港海豹通常独居或以小群活动，不像许多北极海豹那样结成庞大的繁殖群。它们在潮间带沙洲、礁石和浮冰上休息与产仔，幼仔出生前胎毛已在子宫内脱落，因此一出生就能下水。水下通信包括哨声、咔嗒声和低频脉冲，个体间还会用胡须感知同伴留下的水动力痕迹。",
      "foraging": "港海豹是机会主义捕食者，食谱包括各种鱼类、头足类和甲壳类，具体组成随海域和季节变化。它们多在100米以浅的水层觅食，也可下潜至约300米，潜水通常持续数分钟。捕食多在海底或中层水域完成，靠视觉与高度敏感的胡须定位猎物。",
      "conservation": "IUCN列为无危（LC），全球种群数量仍较大，但局部海域受渔业误捕、污染物、船舶干扰和栖息地丧失影响。在部分国家，港海豹仍面临与养殖渔业冲突和非法射杀的问题。",
      "facts": [
        "港海豹的胎毛在母体内就已脱落，这在海豹科中并不常见，使幼仔出生后数小时便能跟随母兽下水。",
        "每只港海豹的斑点图案都独一无二，研究者用照片识别技术追踪个体，效果类似识别鲸类的尾鳍。",
        "它们能通过胡须感知水中同伴游过留下的涡流，即使在浑浊水域也能追踪移动目标。"
      ]
    },
    "en": {
      "overview": "The harbor seal (Phoca vitulina) is a true seal of the family Phocidae and one of the most widely distributed pinnipeds, ranging along temperate and subarctic coastlines of the North Atlantic and North Pacific. It belongs to the genus Phoca alongside the spotted seal and is often called the common seal in Europe. What sets it apart is its tolerance of shallow coastal waters, where it hauls out on rocks, sandbars and beaches exposed by the tide.",
      "appearance": "Adults measure roughly 1.4–1.9 m and weigh 60–170 kg, with males generally a little larger than females in most populations. The body is fusiform, and the pelage is a mottled grey to brownish coat covered in dark or light spots, each animal's pattern being individually distinctive. Like all true seals it has no external ear flaps, only a small ear opening, and hind flippers that cannot be rotated forward under the body.",
      "behavior": "Often living 20–30 years, harbor seals are mostly solitary at sea but gather in loose groups at haul-out sites, where they rest, thermoregulate and moult. Females give birth to a single pup on intertidal flats, rocky shores or ice, and the mother returns to the water to feed between suckling bouts, so pups can swim within hours of birth. Underwater they produce a range of clicks, creaks and roars, and their annual cycle revolves around a spring pupping season followed by a summer moult.",
      "foraging": "They feed on fish, squid and crustaceans, taking prey both in the water column and on the seafloor. Most dives are shallower than 100 m, though they can reach depths of about 300 m and remain submerged for several minutes. They often feed at night, and their large eyes and sensitive whiskers serve them well in turbid coastal water.",
      "conservation": "The harbor seal is assessed as Least Concern (LC) on the IUCN Red List and remains widespread, with a global population in the hundreds of thousands. Local threats include entanglement in fishing gear, boat disturbance, pollution and disease outbreaks such as phocine distemper virus.",
      "facts": [
        "Harbor seals can sleep underwater, surfacing to breathe automatically without fully waking.",
        "Their spot patterns are unique to each individual and are used by researchers to identify seals from photographs.",
        "They have no external ear flaps, only a tiny ear opening that closes when the seal dives."
      ]
    },
    "ja": {
      "overview": "食肉目アザラシ科に属する真正アザラシの一種で、北太平洋と北大西洋の温帯から寒帯の沿岸に広く分布します。港や河口にも現れることから、人里近い海岸でも見られるアザラシです。",
      "appearance": "体長1.4〜1.9 m、体重60〜170 kgほどで、ずんぐりした体に丸い頭が載り、外耳介を持ちません。毛色は淡い灰褐色から暗褐色まで変異し、暗色の斑点が散らばります。雌雄の大きさの差は小さく、地域によっては雌が雄を上回ることもあります。",
      "behavior": "ふだんは単独か小さな群れで暮らし、岩礁や砂州の上陸場を共有します。出産は春から初夏にかけて陸上で行われ、ふつう1頭の仔を産みます。低いうなり声や鼻を鳴らす音でコミュニケーションを取り、同じ上陸場へ繰り返し戻る習性があります。",
      "foraging": "魚類を中心に、イカや甲殻類も食べる機会のある捕食者です。沿岸の海底近くから中層まで幅広く探り、潜水はふだん100 m以浅ですが、300 m前後に達することもあります。",
      "conservation": "IUCNのレッドリストでは低懸念（LC）とされています。漁業との競合や混獲、船舶の攪乱、汚染物質の蓄積などが地域的な脅威です。",
      "facts": [
        "斑点の配置は個体ごとに異なり、写真による個体識別に利用されます。",
        "仔は出産後数時間で泳ぎ始めることができ、白い綿毛を持たずに生まれます。",
        "上陸場への回帰性が強く、同じ場所で長年観察される個体もいます。"
      ]
    }
  },
  "spotted-seal": {
    "zh-Hant": {
      "overview": "斑海豹（Phoca largha）屬於海豹科海豹屬，與港海豹親緣接近，分布限於北太平洋，包括白令海與鄂霍次克海。牠們與海冰關係密切，多在流冰邊緣活動。英文名源於成體身上明顯的深色斑點。",
      "appearance": "成體通常長 1.4–1.8 公尺、重 65–120 公斤。背部灰白至銀灰色，密布深色斑點，腹部顏色較淺。剛出生的幼崽覆蓋白色胎毛，數週後才換成成體斑紋。",
      "behavior": "牠們常成小群或數十隻聚集在浮冰上休息。繁殖與育幼都在冰上進行，雌性在冰面或雪洞中產下單一幼崽。牠們會隨海冰的消長做季節性移動。",
      "foraging": "以魚類、甲殼類與頭足類為食，多在淺水區覓食。一般下潛 50–100 公尺，記錄到可達約 300 公尺。牠們常在冰層邊緣獵食，利用當地較高的生產力。",
      "conservation": "目前列為無危（LC），但部分族群受海冰減少與漁業誤捕影響。牠們對海冰的依賴，使氣候變遷成為長期隱憂。",
      "facts": [
        "斑海豹與港海豹親緣很近，外型也相似，但斑海豹的斑點較大且分布較均勻。",
        "幼崽的白色胎毛約在三到四週內脫落。",
        "牠們是少數會利用流冰邊緣育幼的海豹之一。"
      ]
    },
    "zh-Hans": {
      "overview": "斑海豹（Phoca largha）与港海豹同属海豹属，是北太平洋的浮冰海豹，繁殖于白令海、鄂霍次克海，并南达中国渤海的辽东湾。它与港海豹外形相似，曾长期被视为同一物种，后来的形态与分子研究支持其独立地位。",
      "appearance": "体长1.4–1.8米，体重65–120千克。全身淡黄灰至银灰色，密布深褐色斑点，斑点比港海豹更密集、对比更强，面部颜色较浅。幼仔出生时披白色胎毛，约三到四周后脱换为成体毛色。",
      "behavior": "斑海豹在冬春季结成大小不等的群体，随浮冰移动，并在冰上完成产仔、哺乳和换毛。它们通常一雌一雄配对，幼仔在冰上出生，哺乳期约三到四周。秋季它们向北洄游到摄食场，部分个体每年往返数百至上千公里。",
      "foraging": "斑海豹主要取食鱼类、甲壳类和头足类，在春季繁殖期也会在冰缘附近摄食。它们通常在50–100米水层捕食，可下潜至约300米。捕食方式以追逐和吸食为主，幼仔断奶后很快开始独立觅食。",
      "conservation": "IUCN列为无危（LC），但中国辽东湾的繁殖群体因围填海、油气开发和渔业误捕而受到关注。该海域是中国近海唯一有斑海豹繁殖记录的场所，保护区内的人为干扰管理是保护重点。",
      "facts": [
        "辽东湾是斑海豹全球最南的繁殖地之一，每年冬季都有数百头聚集在浮冰上产仔。",
        "斑海豹幼仔的白色胎毛在冰上并不显眼，但断奶后的脱换会持续数周，期间幼仔上岸时间明显增加。",
        "斑海豹与港海豹直到20世纪末仍常被混为一谈，两者的头骨形态和繁殖行为差异是分类修订的关键证据。"
      ]
    },
    "en": {
      "overview": "The spotted seal (Phoca largha) is a true seal of the North Pacific, breeding on the seasonal sea ice of the Bering, Chukchi and Okhotsk seas and around Hokkaido. It was long treated as a subspecies of the harbor seal but is now recognised as a separate species on the basis of genetics, morphology and breeding behaviour. Unlike its coastal relative, it is closely tied to drifting pack ice for much of the year.",
      "appearance": "Adults are about 1.4–1.8 m long and weigh 65–120 kg, with a robust body and a relatively small head. The coat is silvery-grey to yellowish-white and covered with dark, irregular spots, the pattern being denser on the back than on the belly. Pups are born with a white woolly lanugo that is shed within a few weeks, and males tend to be slightly larger than females.",
      "behavior": "Spotted seals are ice-associated, hauling out on floes to rest, moult and give birth, and they often form loose aggregations rather than dense colonies. Pups are born on the ice in spring and are nursed for only a few weeks before becoming independent. They are wary animals that slip into the water at the first sign of disturbance, and they can live 25–35 years.",
      "foraging": "Their diet consists mainly of fish, crustaceans and squid, taken in the shallow seas over the continental shelf. Most foraging dives are between about 50 and 100 m, although they can reach roughly 300 m. They often feed near the ice edge, where melting ice concentrates prey.",
      "conservation": "The spotted seal is listed as Least Concern (LC), with a large population in the Bering and Okhotsk seas. Threats include bycatch, the loss of sea ice, and hunting in some parts of its range.",
      "facts": [
        "Spotted seal pups are born with a white, woolly coat and are nursed for only a few weeks on the ice.",
        "The species was only widely accepted as distinct from the harbor seal in the late 20th century.",
        "Females can give birth on drifting ice floes far from land."
      ]
    },
    "ja": {
      "overview": "アザラシ科の一種で、ベーリング海やオホーツク海の海氷域とその周辺に分布します。ゼニガタアザラシに近縁で外見も似ますが、出産を海氷上で行う点が生態の大きな違いです。",
      "appearance": "体長1.4〜1.8 m、体重65〜120 kgほどで、灰褐色の体に暗色の斑点が散ります。頭部は丸く外耳介はなく、ゼニガタアザラシとの識別は頭骨の形や斑点の細部、生息環境によって行われます。",
      "behavior": "春の海氷上に出産場所を集め、仔は白い綿毛に包まれて生まれます。ふだんは単独または小さな群れで過ごし、換毛期には氷上に集まります。冬には氷の縁に沿って移動し、繁殖期には雌雄が一時的な番いをつくります。",
      "foraging": "魚類、甲殻類、イカなどを食べ、海氷の下や沿岸域で採食します。潜水はふだん50〜100 m程度で、300 m前後に達する記録もあります。",
      "conservation": "IUCNでは低懸念（LC）と評価されています。海氷の減少や漁業との競合、混獲が将来的な懸念として挙げられます。",
      "facts": [
        "出産は海氷上で行われ、仔は白い綿毛を持って生まれます。",
        "ゼニガタアザラシとは近縁で、かつて同種として扱われた時期がありました。",
        "換毛期には氷上にまとまって上陸し、目立つ集団をつくります。"
      ]
    }
  },
  "ringed-seal": {
    "zh-Hant": {
      "overview": "環斑海豹（Pusa hispida）屬於海豹科環斑海豹屬，是北極分布最廣、數量最多的海豹。牠們分布於北極環極區，並在波羅的海與拉多加湖等隔離水域形成獨立族群。體型小巧，是北極食物網的關鍵物種。",
      "appearance": "成體通常長 1.1–1.6 公尺、重 50–100 公斤，是北極最小的海豹。背部深灰，佈滿淺色環狀斑紋。雌性略小，頭部較小、吻部短。",
      "behavior": "牠們多半獨居，但在繁殖季節會形成鬆散的聚集。雌性在積雪下挖掘雪洞生產與育幼，雪洞可保護幼崽免受掠食者與低溫。牠們的叫聲包括多種低頻咕噥與哨音，在冰下可傳得很遠。",
      "foraging": "食物以魚類、磷蝦與甲殼類為主。多在 100 公尺以內覓食，但記錄到可達約 500 公尺。牠們能利用前肢的爪在冰下維持呼吸孔。",
      "conservation": "目前列為無危（LC），但海冰減少正改變牠們的繁殖與換毛時程。部分隔離族群的情況更為嚴峻。",
      "facts": [
        "牠們用前肢的爪刮削冰層，維持呼吸孔敞開。",
        "環斑海豹是北極熊最主要的獵物，北極熊的食性高度依賴牠們。",
        "波羅的海與拉多加湖的族群長期隔離，各自演化出不同的特徵。"
      ]
    },
    "zh-Hans": {
      "overview": "环斑海豹（Pusa hispida）是环北极分布的小型海豹，见于北冰洋及其边缘海，并在波罗的海和拉多加湖形成隔离的种群。它以在冰上维护呼吸孔和在雪堆中筑巢产仔而闻名，是北极海豹中体型最小、分布最靠北的种类之一。",
      "appearance": "体长1.1–1.6米，体重50–100千克，雌雄差异不大，雌性在繁殖期可能略重。毛色灰褐，背部和体侧散布由浅色环纹包围的深色斑点，环纹图案随年龄和地区变化。幼仔出生时披灰白色胎毛，出生数周后才脱换。",
      "behavior": "环斑海豹多独居，繁殖期也不形成大群，雌性在雪堆下挖出的巢穴中产仔。它们用前爪在冰上刨出并反复维护呼吸孔，冬季可同时保持多个孔洞开放。叫声包括多种低频脉冲和颤音，在冰下能传播较远。",
      "foraging": "食谱包括鱼类、磷虾和底栖甲壳类，以小型猎物为主，组成随季节和地区变化。它们多在100米以浅的水层觅食，也可下潜至约500米。潜水时间通常为几分钟，能在冰下狭窄空间内长距离移动。",
      "conservation": "IUCN列为无危（LC），全球数量估计达数百万头，但气候变暖导致海冰减少和雪堆变薄，直接威胁其产仔和换毛。北极航运、油气开发和污染物也是潜在压力。",
      "facts": [
        "环斑海豹会用前爪刨开冰面，把呼吸孔维持在直径几十厘米，并定期回来清理新结的薄冰。",
        "它在雪堆中挖出的产仔巢可深达一米以上，巢内温度明显高于外界，为幼仔抵御寒风。",
        "北极熊最常捕食的海豹就是环斑海豹，冰面下的呼吸孔附近是典型的伏击地点。"
      ]
    },
    "en": {
      "overview": "The ringed seal (Pusa hispida) is the smallest and most numerous Arctic seal, occurring in a circumpolar ring around the northern hemisphere, with isolated relatives in the Baltic Sea and Lake Ladoga. It is a true seal of the family Phocidae and belongs to the genus Pusa, together with the Baikal and Caspian seals. Its association with land-fast ice and its habit of building snow lairs make it a defining species of the Arctic marine ecosystem.",
      "appearance": "Adults measure about 1.1–1.6 m and weigh 50–100 kg, making the ringed seal the smallest of the Arctic seals. The coat is dark grey on the back and silver-white on the belly, marked with pale rings surrounding darker spots, the pattern that gives the species its name. The muzzle is short and blunt, the body is plump, and the foreflippers carry strong claws used for maintaining breathing holes.",
      "behavior": "Ringed seals are largely solitary and remain faithful to the land-fast ice, where each adult maintains a series of breathing holes through the winter. Females excavate a snow lair over a breathing hole and give birth to a single pup there in spring, sheltering it from cold and predators, and the lair is also used for resting. They communicate with underwater calls, their annual cycle of pupping, moulting and fattening is tightly linked to the ice, and they can live about 25–30 years.",
      "foraging": "Ringed seals feed on fish, krill and crustaceans, and their diet varies strongly with region and season. They forage mostly in the upper water column, usually shallower than 100 m, though dives to about 500 m have been recorded. They hunt under the ice and can exploit prey along the ice-water interface.",
      "conservation": "The species is assessed as Least Concern (LC) globally because of its enormous circumpolar numbers, but several populations are of concern. The main threats are the loss of sea ice and snow cover with climate change, together with hunting, bycatch and pollution.",
      "facts": [
        "Ringed seals keep breathing holes open by scraping the ice with the sturdy claws of their foreflippers.",
        "Females build snow lairs with a plunge hole into the water, giving birth in a cavity that can be several metres long.",
        "They are the most abundant seal in the Arctic and the main prey of polar bears."
      ]
    },
    "ja": {
      "overview": "アザラシ科の小型種で、北極海とその周辺の海氷域に広く分布し、バルト海とラドガ湖には亜種とされる個体群がいます。体側の環状の斑紋が名前の由来で、海氷に深く結びついた生活を送ります。",
      "appearance": "体長1.1〜1.6 m、体重50〜100 kgほどで、北極にすむアザラシとしては小型です。灰褐色の体に淡い環状の模様が並び、頭部は小さく丸みがあります。",
      "behavior": "冬から春にかけて海氷上の雪を掘って雪洞をつくり、その中で出産と育仔を行います。雪洞は外気から身を守るだけでなく、捕食者から仔を隠す役割も果たします。ふだんは単独で行動し、繁殖期以外の社会関係はあまり知られていません。",
      "foraging": "魚類、オキアミ、甲殻類などを食べ、氷の下の浅い水域で採食することが多いです。潜水はふだん100 m以浅ですが、500 m前後まで潜る記録があります。",
      "conservation": "IUCNでは低懸念（LC）ですが、海氷の減少は分布全体に及ぶ長期的な脅威です。北極域ではホッキョクグマの主要な獲物として、生態系の鍵となる存在でもあります。",
      "facts": [
        "雪洞の中で出産・育仔を行い、仔は外気から守られます。",
        "氷に開けた呼吸穴をかぎ爪で削って維持します。",
        "ホッキョクグマにとって最重要の獲物の一つです。"
      ]
    }
  },
  "saimaa-ringed-seal": {
    "zh-Hant": {
      "overview": "塞馬環斑海豹（Pusa saimensis）目前被視為獨立種，僅分布於芬蘭的塞馬湖。牠們是少數完全生活在淡水中的海豹之一，也是全球最瀕危的鰭足類之一。族群數量很少，近年調查僅有數百隻。",
      "appearance": "成體通常長 1.3–1.45 公尺、重 50–90 公斤。毛色較深，環狀斑紋對比明顯，吻部略短。長期隔離使牠們在外型與基因上都與海洋族群有別。",
      "behavior": "牠們在冬季於雪堆中築巢生產，雪洞能保護幼崽。夏季則分散在湖岸休息與覓食，對固定休息點有忠誠度。牠們對人類干擾相當敏感，尤其育幼期間。",
      "foraging": "以小型魚類為主，包括白鮭、鱸魚與擬鯉等。多在 40 公尺以內覓食，配合湖底地形。牠們常在光線較弱時活動。",
      "conservation": "列為瀕危（EN），主要威脅包括漁網誤捕、湖岸開發與氣候變遷導致的雪洞減少。芬蘭已透過限制網具與人工雪堆等措施協助族群恢復。",
      "facts": [
        "牠們在冰期結束後與海洋中的環斑海豹分離，是研究淡水適應的珍貴案例。",
        "冬季雪量不足時，牠們的雪洞容易崩塌，幼崽存活率因此下降。",
        "芬蘭以人工堆雪協助牠們築巢，是針對單一物種的罕見保育措施。"
      ]
    },
    "zh-Hans": {
      "overview": "塞马湖环斑海豹（Pusa saimensis）目前被视为独立种，仅分布在芬兰塞马湖。它是全球仅有的几种淡水海豹之一，种群长期隔离，在形态和遗传上都有独特之处。",
      "appearance": "体长1.3–1.45米，体重50–90千克，体型比海洋环斑海豹略小。毛色深灰，环纹图案不如海洋种群清晰，部分个体斑点较淡。头部相对较小，吻部短，皮下脂肪层在冬季明显增厚。",
      "behavior": "塞马湖环斑海豹独居，冬季在湖岸积雪堆中挖巢产仔，雌性每胎通常只产一仔。它们在冰下活动，依靠提前刨出的呼吸孔换气，夏季则分散在湖中觅食和休息。种群性成熟较晚、繁殖率低，数量增长缓慢。",
      "foraging": "食谱以小型淡水鱼为主，包括白鲑、鲈鱼和拟鲤等，也取食少量甲壳类。它们多在40米以浅的湖水中捕食，潜水时间较短。冬季在冰下觅食时，个体往往围绕固定的呼吸孔活动。",
      "conservation": "IUCN列为濒危（EN），全球仅存约400–500头，主要威胁是渔网误捕、湖岸开发、航运干扰和暖冬导致积雪不足。芬兰通过限制网具、建立保护区和志愿者人工堆雪等措施帮助其繁殖。",
      "facts": [
        "塞马湖环斑海豹的产仔巢依赖湖岸的积雪堆，暖冬雪少时幼仔暴露在低温中的风险显著上升。",
        "当地志愿者会在雪少的年份为海豹堆出人工雪堆，帮助雌性筑巢产仔。",
        "它是全球分布范围最狭窄的海豹之一，全部种群都生活在一个芬兰湖泊中。"
      ]
    },
    "en": {
      "overview": "The Saimaa ringed seal (Pusa saimensis) is a freshwater seal found only in Lake Saimaa in eastern Finland, where it has been isolated from other ringed seals since the retreat of the last ice sheet. It is one of the world's rarest seals and one of only a handful of pinnipeds that live entirely in fresh water. It is recognised as a distinct species, descended from ringed seals cut off from the Baltic roughly 9,000–10,000 years ago.",
      "appearance": "Adults are about 1.3–1.45 m long and weigh 50–90 kg, with a dark grey back and a paler belly. The pelage carries a striking pattern of light rings around darker blotches, and no two seals look quite alike. The head is small and rounded, the eyes sit relatively far forward, and the body is plump and short-snouted.",
      "behavior": "Saimaa seals are solitary and strongly ice-associated, hauling out on rocks in summer and on the ice in spring to bask and moult. Females give birth in a snow lair dug into a drift on the lake ice, usually to a single pup, and the lair protects the pup from cold and predators. Their annual cycle is tied to the lake's ice, and they can live about 20–30 years.",
      "foraging": "They feed mainly on small fish such as vendace, perch and roach, hunting in the lake's open water and along the shores. They usually forage in water less than 40 m deep, and individual dives can last several minutes. Their diet shifts with season and prey availability.",
      "conservation": "The Saimaa ringed seal is assessed as Endangered (EN) on the IUCN Red List, with a population of roughly 500 animals. It is threatened by climate change, especially the loss of the snow drifts needed for breeding lairs, as well as by fishing bycatch, disturbance and the small size of its isolated population, and conservationists now build artificial snowbanks to help breeding.",
      "facts": [
        "It is one of only a handful of seals in the world that lives entirely in fresh water.",
        "Conservationists pile artificial snowdrifts on the lake ice so that females can build lairs in mild winters.",
        "The population has slowly increased from fewer than 200 in the 1980s to around 500 today."
      ]
    },
    "ja": {
      "overview": "フィンランドのサイマー湖だけに生息する淡水のアザラシで、現在は独立種（Pusa saimensis）とされています。氷期後の地殻変動によって海から取り残された個体群が起源で、淡水湖に適応した孤立個体群として知られます。",
      "appearance": "体長1.3〜1.45 m、体重50〜90 kgほどで、ずんぐりした体に環状の斑紋があります。灰褐色の体は湖の水になじむ落ち着いた色合いを持ちます。",
      "behavior": "冬は湖の氷上に雪洞を掘り、その中で出産します。雪が少ない年には氷の割れ目や岸辺の雪だまりを利用することもあります。単独性が強く、個体ごとの行動圏は比較的小さいとされます。",
      "foraging": "ワカサギ、パーチ、ローチなどの小型魚を主に食べます。浅い湖底近くで採食し、潜水はふだん40 m以浅です。",
      "conservation": "IUCNでは絶滅危惧（EN）に評価され、個体数は近年400〜500頭程度とされています。主な脅威は刺し網による混獲と、温暖化による氷の減少です。",
      "facts": [
        "約9,000年前にバルト海から切り離されて湖に取り残されたと考えられています。",
        "雪洞は母仔にとって外敵と寒さを防ぐゆりかごになります。",
        "個体数が少ないため、1頭の混獲が個体群に与える影響が大きいです。"
      ]
    }
  },
  "baikal-seal": {
    "zh-Hant": {
      "overview": "貝加爾海豹（Pusa sibirica）屬於海豹科環斑海豹屬，是貝加爾湖的特有種。牠們與塞馬環斑海豹同為少數完全生活在淡水中的海豹。牠們如何抵達這個位於西伯利亞內陸的湖泊，至今仍無定論。",
      "appearance": "成體通常長 1.2–1.4 公尺、重 60–120 公斤，雌性略大於雄性。體色均勻的銀灰至深灰，腹部較淺，沒有明顯斑紋。身體脂肪層厚，適應湖水的低溫。",
      "behavior": "牠們多在冬季於冰上聚集，雌性在雪洞中生產。夏季則分散覓食，但會集體上岸休息。牠們的叫聲與其他海豹相似，但研究相對有限。",
      "foraging": "主食是貝加爾湖特有的油魚，也吃其他小型魚類。多在 10–50 公尺覓食，記錄到可達約 300 公尺。油魚白天待在深水、夜間上浮，牠們也隨之調整活動。",
      "conservation": "目前列為無危（LC），族群數量相對穩定。潛在威脅包括湖水暖化、污染與漁業競爭。",
      "facts": [
        "牠們與環斑海豹的幾個淡水族群，是全球少數完全生活在淡水中的海豹。",
        "壽命可達約五十年，在小型海豹中相當長。",
        "牠們會在冰上維持呼吸孔，以便在結冰的湖面下活動。"
      ]
    },
    "zh-Hans": {
      "overview": "贝加尔海豹（Pusa sibirica）是生活在俄罗斯贝加尔湖的淡水海豹，与环斑海豹亲缘关系密切，通常被归入海豹属（Pusa）。它是贝加尔湖唯一的鳍足类，也是少数完全生活在淡水中的海豹之一。",
      "appearance": "体长1.2–1.4米，体重60–120千克，雌性在冬末可因脂肪积累明显增重。毛色银灰至深灰，背部常有隐约的斑点或斑块，腹部较浅。身体呈饱满的纺锤形，皮下脂肪层很厚，以适应西伯利亚的严寒。",
      "behavior": "贝加尔海豹多独居，冬季在冰上活动，用前爪维护呼吸孔，并在冰下雪堆或冰面产仔。雌性通常在二月至三月产仔，每胎一仔，幼仔披白色胎毛。它们会随季节在湖中做短距离移动，秋季在湖岸一带聚集。",
      "foraging": "食谱以贝加尔湖特有的油鱼为主，也取食杜父鱼等小型鱼类。它们多在10–50米水层捕食，可下潜至约300米。油鱼富含脂肪，是海豹在冰下快速积累能量的重要来源。",
      "conservation": "IUCN列为无危（LC），种群数量估计在数万至十余万头之间，主要威胁包括渔业误捕、污染和气候变化导致的冰情变化。贝加尔湖的旅游开发和航运干扰也受到关注。",
      "facts": [
        "贝加尔海豹是贝加尔湖唯一的鳍足类，也是世界上少数几种完全生活在淡水中的海豹之一。",
        "它在冰下雪堆中产仔，幼仔出生后数周内不能下水，母兽会一直守在旁边。",
        "贝加尔海豹的寿命可长达约50年，在小型海豹中属于较长寿的种类。"
      ]
    },
    "en": {
      "overview": "The Baikal seal (Pusa sibirica) is a freshwater seal found throughout Lake Baikal in Siberia and is one of the few pinnipeds that never enters the sea. It is one of the smallest true seals, closely related to the ringed seal, and its origin has long puzzled biologists, with the leading idea being an ancestor that reached the lake from the Arctic via ancient river systems. It is also unusual for its long life span, with individuals recorded reaching about 50 years.",
      "appearance": "Adults are about 1.2–1.4 m long and weigh 60–120 kg, with a plump, torpedo-shaped body. The coat is dark grey to olive-brown above and paler below, and adults often show a silvery sheen, while pups are born with a white lanugo. The head is relatively small with large eyes, and heavy claws on the foreflippers are used to maintain breathing holes in the ice.",
      "behavior": "Baikal seals are generally solitary but can gather in groups where ice conditions or food concentrate them, and in winter they maintain breathing holes through the ice. Females give birth to a single pup in a snow lair on the ice between February and April, and pups are nursed for several weeks. They are strong swimmers that make seasonal movements across the lake, following ice and prey.",
      "foraging": "Their diet is dominated by the golomyanka, a translucent, oil-rich fish that is itself unique to Lake Baikal, along with other fishes and invertebrates. They usually feed at 10–50 m, although dives to about 300 m have been recorded. Baikal seals can remain submerged for several minutes.",
      "conservation": "The Baikal seal is assessed as Least Concern (LC), with a population usually estimated at around 100,000 animals, though counts vary. Threats include hunting, bycatch, pollution and, increasingly, the effects of warming winters on the ice the seals depend on.",
      "facts": [
        "It is one of the few seal species that lives entirely in fresh water.",
        "Its main prey, the golomyanka, is a translucent fish that can make up most of the seal's diet.",
        "Baikal seals can live up to about 50 years, unusually long for such a small seal."
      ]
    },
    "ja": {
      "overview": "ロシアのバイカル湖だけに生息する淡水のアザラシで、アザラシ科に属します。淡水湖にのみ暮らす数少ないアザラシの一つで、湖の深い水域にすむ魚を主食とする独特の生態を持ちます。",
      "appearance": "体長1.2〜1.4 m、体重60〜120 kgほどで、ずんぐりした体型と大きな目を持ちます。毛色は灰褐色で、背中側はやや濃く、腹部は淡くなります。",
      "behavior": "冬の終わりから春にかけて氷上の雪洞で出産し、仔は白い綿毛で生まれます。ふだんは単独か小さな群れで行動し、換毛期には氷上や岩場に集まります。冬には氷の割れ目や呼吸穴を利用して水中を行き来します。",
      "foraging": "バイカル湖固有のゴロミャンカなど、脂分の多い魚を主に食べます。水深10〜50 mで採食することが多く、300 m前後まで潜る記録もあります。",
      "conservation": "IUCNでは低懸念（LC）とされています。狩猟や漁網への混獲、湖の汚染、氷況の変化が注目されています。",
      "facts": [
        "主食のゴロミャンカはバイカル湖固有の魚です。",
        "出産は氷上の雪洞で行われ、仔は白い毛で生まれます。",
        "アザラシとしては長命で、50年近く生きた記録があります。"
      ]
    }
  },
  "caspian-seal": {
    "zh-Hant": {
      "overview": "裡海海豹（Pusa caspica）屬於海豹科環斑海豹屬，是裡海的特有種，與貝加爾海豹、環斑海豹親緣接近。牠們是裡海唯一的海洋哺乳動物，棲息於這個封閉的內陸水域。族群在二十世紀大幅衰退。",
      "appearance": "成體通常長 1.2–1.5 公尺、重 50–90 公斤。背部深灰、腹部淺色，斑紋隨年齡變化。雄性略大，吻部較長。",
      "behavior": "牠們在冬季聚集於裡海北部的冰面繁殖，雌性在冰上生產。夏季隨獵物分布遷移，部分個體會游到裡海南部。牠們會形成季節性的群體，但社會結構研究不多。",
      "foraging": "以小魚與甲殼類為食，常在淺水區活動。一般下潛不到 50 公尺，記錄到可達約 200 公尺。牠們會跟隨魚群的季節性移動。",
      "conservation": "列為瀕危（EN），主要威脅包括漁網誤捕、病毒性疾病、棲地退化與海冰減少。整體族群自二十世紀以來大幅下降。",
      "facts": [
        "牠們是裡海唯一的海洋哺乳動物。",
        "近年曾多次發生大量死亡事件，與病毒性疾病有關。",
        "裡海是封閉水域，牠們的族群無法與其他海域交流。"
      ]
    },
    "zh-Hans": {
      "overview": "里海海豹（Pusa caspica）是里海特有的海豹，与环斑海豹同属，也是里海唯一的鳍足类。它在里海北部冬季冰面上繁殖，夏秋季随鱼群在整片海域洄游。",
      "appearance": "体长1.2–1.5米，体重50–90千克，雄性略大。毛色灰黄至灰褐，背部散布深色斑点，腹部较浅，幼仔出生时披白色胎毛。身体较短粗，皮下脂肪层随季节变化明显。",
      "behavior": "里海海豹在冬春季于里海北部的冰上结成较大群体，完成产仔、哺乳和换毛。雌性在冰面或冰缘产仔，每胎一仔，哺乳期约三到四周。夏季冰融后，它们分散到里海中部和南部较深水域觅食。",
      "foraging": "食谱以小型鱼类和甲壳类为主，包括棱鲱等，具体组成随季节和海域变化。它们多在50米以浅的水层捕食，可下潜至约200米。冬季冰下觅食时，个体会利用冰裂缝和呼吸孔活动。",
      "conservation": "IUCN列为濒危（EN），主要威胁包括渔业误捕、里海水位下降、污染和航运，历史上还曾因皮毛和脂肪被大量捕杀。近几十年里海北部多次发生海豹大规模死亡事件，原因被认为与疾病、污染和缺氧等因素有关。",
      "facts": [
        "里海海豹是里海唯一的鳍足类，与世隔绝的演化使它成为一个独立物种。",
        "它的繁殖完全依赖里海北部的冬季海冰，暖冬冰情不足会直接影响幼仔存活。",
        "20世纪上半叶，里海海豹曾因皮毛和油脂被商业猎捕，种群数量大幅下降。"
      ]
    },
    "en": {
      "overview": "The Caspian seal (Pusa caspica) is a small true seal found only in the Caspian Sea, the world's largest inland body of water. It is the Caspian's only marine mammal and belongs to the same genus as the ringed and Baikal seals, its ancestors having entered the Caspian from the Arctic long ago. It is now seriously depleted and is one of the most threatened seals in the world.",
      "appearance": "Adults are 1.2–1.5 m long and weigh 50–90 kg, with a compact body and a relatively short muzzle. Adults are greyish above with a paler belly and scattered dark spots, while newborn pups are covered in white lanugo that is shed within a few weeks. The eyes are large and the face is short and somewhat dog-like.",
      "behavior": "Caspian seals are gregarious and migrate seasonally within the sea, moving north in autumn and winter and dispersing south in summer. In winter they gather on the northern ice, where females give birth to a single pup and the population moults, and in summer they haul out on rocky islands and spits. They can live about 25–35 years.",
      "foraging": "They feed on small fish such as kilka, gobies and herring, along with crustaceans, taken mainly in the upper water column. Most dives are shallower than 50 m, though they can reach about 200 m. They often forage in open water away from the shore.",
      "conservation": "The Caspian seal is assessed as Endangered (EN) and has declined dramatically since the 20th century, from perhaps more than a million animals to roughly 100,000 or fewer. The main threats are bycatch in fishing gear, hunting, pollution, disease and the shrinking of the sea's winter ice.",
      "facts": [
        "It is the only seal and the only marine mammal native to the Caspian Sea.",
        "Its pups are born on the winter ice of the northern Caspian and are nursed for only a few weeks.",
        "The population fell by an estimated 90 percent or more during the 20th century, largely because of hunting and bycatch."
      ]
    },
    "ja": {
      "overview": "カスピ海だけに生息する固有のアザラシで、アザラシ科に属します。内陸の塩湖に閉じ込められた個体群として独自に進化し、冬の北カスピ海の海氷に依存して繁殖します。",
      "appearance": "体長1.2〜1.5 m、体重50〜90 kgほどで、灰色から灰褐色の体に小さな斑点が散ります。頭部は丸く、外耳介はありません。",
      "behavior": "冬から春にかけて北カスピ海の氷上で出産し、仔は白い綿毛で生まれます。繁殖期以外は単独か小さな群れで過ごし、換毛期には氷上や島に集まります。季節的にカスピ海を南北に回遊します。",
      "foraging": "小型魚や甲殻類を食べ、浅い海域で採食することが多いです。潜水はふだん50 m以浅ですが、200 m前後に達することもあります。",
      "conservation": "IUCNでは絶滅危惧（EN）に評価されています。20世紀に100万頭規模から大きく減少したとされ、混獲、海氷の減少、狩猟、疾病が脅威です。",
      "facts": [
        "カスピ海の固有種で、外洋とつながっていない湖で暮らします。",
        "冬の北カスピ海の氷上で出産します。",
        "20世紀の間に個体数が大きく減少したとされています。"
      ]
    }
  },
  "ribbon-seal": {
    "zh-Hant": {
      "overview": "帶紋海豹（Histriophoca fasciata）屬於海豹科帶紋海豹屬，分布限於白令海與鄂霍次克海，與海冰密切相關。牠們以身上四條淺色帶狀斑紋聞名，是外型最獨特的海豹之一。族群估算困難，因為牠們棲息於偏遠的流冰區。",
      "appearance": "成體通常長 1.5–1.8 公尺、重 70–110 公斤，雌性略大於雄性。體色深褐至近黑，身上有兩條環繞身體的淺色帶與兩條自肩部延伸的帶狀紋。幼崽出生時全身白色，之後逐漸換成成體圖案。",
      "behavior": "牠們多半獨居，較少形成大群，是海豹中社會性較低的一種。繁殖與育幼都在流冰上進行，雌性在冰上生產與哺乳。牠們會隨海冰邊緣移動，冬季分布較南。",
      "foraging": "以魚類、頭足類與甲殼類為食，多在較深水域獵食。一般下潛 100–300 公尺，記錄到可達約 600 公尺。牠們的潛水能力在小型海豹中相當突出。",
      "conservation": "目前列為無危（LC），但海冰減少可能影響其繁殖與換毛。牠們也面臨漁業誤捕與航運活動的潛在威脅。",
      "facts": [
        "四條淺色帶狀紋在出生時並不存在，需經換毛才逐漸顯現。",
        "牠們常在流冰上單獨休息，較少形成大群。",
        "牠們能下潛到約六百公尺，在小型海豹中相當少見。"
      ]
    },
    "zh-Hans": {
      "overview": "带纹海豹（Histriophoca fasciata）是北太平洋浮冰区的海豹，繁殖于白令海和鄂霍次克海，属海豹科带纹海豹属。它因成年个体身上醒目的浅色环带而得名，是北极海豹中图案最独特的一种。",
      "appearance": "体长1.5–1.8米，体重70–110千克，雌雄体型相近，雄性环带通常更宽、对比更强。成年个体体色深褐至近黑，头颈、前肢和躯干周围各有一条乳白色至淡黄色的环带。幼仔出生时披白色胎毛，数周后脱换为灰蓝色幼年毛。",
      "behavior": "带纹海豹多独居，春季在浮冰上繁殖和换毛，不形成密集的繁殖群。雌性在冰上产仔，哺乳期约三到四周，幼仔在此期间快速积累脂肪。它们冬季随冰缘南移，夏季则退向北方较深的水域。",
      "foraging": "食谱包括鱼类、头足类和甲壳类，以中上层和近底层猎物为主。它们通常在100–300米水层捕食，可下潜至约600米，是北极海豹中潜水较深的种类之一。捕食多在夜间或晨昏进行，与猎物的垂直迁移有关。",
      "conservation": "IUCN列为无危（LC），全球种群数量估计在数十万头，主要不确定性来自海冰减少和渔业误捕。由于观测困难，其种群趋势的长期数据仍较有限。",
      "facts": [
        "带纹海豹的环带图案在出生后最初几年才逐渐形成，成年雄性的对比最强。",
        "它是北极海豹中研究最少、目击记录最零散的种类之一，许多个体一生都在浮冰边缘活动。",
        "带纹海豹随浮冰季节性南北移动，冬季常出现在白令海的冰缘水域。"
      ]
    },
    "en": {
      "overview": "The ribbon seal (Histriophoca fasciata) is a little-known ice seal of the Bering and Okhotsk seas, named for the striking pale bands that loop around its body. It is the only living member of the genus Histriophoca and is one of the least studied of all seals. Like other ice-associated seals of the North Pacific, it depends on seasonal pack ice for breeding, nursing and moulting.",
      "appearance": "Adults are 1.5–1.8 m long and weigh 70–110 kg, with a relatively slender body and a small head. The coat is dark brown to black, overlaid by four broad, cream-coloured bands: one around the neck, one around the middle, and one around each foreflipper. Males tend to have bolder bands than females, and pups are born in a white lanugo.",
      "behavior": "Ribbon seals are usually solitary, and outside the breeding season they are most often seen alone on drifting ice. They whelp on the pack ice in spring, where females give birth to a single pup, and they moult on the ice in early summer before dispersing into open water. They are wary and difficult to approach, which helps explain how little is known about them, and they can live about 20–30 years.",
      "foraging": "They eat fish, squid and crustaceans, feeding both near the surface and at moderate depths. Most dives are between about 100 and 300 m, with a maximum recorded depth of roughly 600 m. They often forage along the ice edge and over the continental shelf.",
      "conservation": "The ribbon seal is assessed as Least Concern (LC), with a large population in the Bering and Okhotsk seas. The main concerns are the projected loss of sea ice with climate change, bycatch and hunting.",
      "facts": [
        "Its four pale bands give the species its common name, while the scientific name fasciata refers to the same markings.",
        "It is the only species in the genus Histriophoca.",
        "Unlike many seals, ribbon seals are rarely found in large groups and are usually seen alone."
      ]
    },
    "ja": {
      "overview": "アザラシ科の一種で、ベーリング海とオホーツク海の海氷域に分布します。成獣の体に白い帯状の模様が浮かぶ、鰭脚類でも特に印象的な色彩を持つアザラシです。",
      "appearance": "体長1.5〜1.8 m、体重70〜110 kgほどで、暗褐色の地に白い帯状の模様が首、体側、後肢付近を巡ります。仔は白い綿毛で生まれ、模様は成長に伴って現れます。",
      "behavior": "春の海氷上で出産し、ふだんは単独か小さな群れで過ごします。繁殖期には雌雄が一時的な番いをつくりますが、大きな集団を作ることは少ないとされます。冬には海氷の縁に沿って移動します。",
      "foraging": "魚類、イカ、甲殻類を食べ、海氷の下の中層から海底近くまで幅広く探ります。潜水は100〜300 m程度がふつうで、600 m前後まで潜る記録があります。",
      "conservation": "IUCNでは低懸念（LC）とされています。海氷の減少と漁業との競合、混獲が主な懸念です。",
      "facts": [
        "成獣の帯状の模様は個体によって配置が異なります。",
        "出産は海氷上で行われ、仔は白い綿毛に包まれています。",
        "氷上ではふつう単独で休み、大きな集団を作りません。"
      ]
    }
  },
  "harp-seal": {
    "zh-Hant": {
      "overview": "豎琴海豹（Pagophilus groenlandicus）屬於海豹科豎琴海豹屬，分布於北大西洋的浮冰區，分為三個主要繁殖族群。成體背部的深色斑紋形似豎琴，因而得名。牠們是北大西洋數量最多的海豹之一。",
      "appearance": "成體通常長 1.5–1.9 公尺、重 100–180 公斤，雄性略大。成體背部銀灰，上有深色豎琴狀或鞍狀斑紋，頭部為黑色。幼崽出生時覆蓋白色胎毛，是著名的「白毛海豹」。",
      "behavior": "牠們在繁殖季形成數萬至數十萬隻的大群，集中在浮冰上生產。雌性在冰上哺育幼崽約十二天，期間幾乎不進食。之後牠們會遷移到覓食區，並在夏季於北極水域換毛。",
      "foraging": "以魚類為主，包括毛鱗魚與北極鱈，也吃磷蝦與甲殼類。多在 150 公尺以內覓食，記錄到可達約 500 公尺。牠們會跟隨魚群的季節性移動，進行長距離遷徙。",
      "conservation": "列為近危（NT），主要威脅包括海冰減少、漁業誤捕與獵捕。族群整體仍大，但部分區域的趨勢令人擔憂。",
      "facts": [
        "幼崽的白色胎毛在哺乳約十二天後開始脫落，之後便獨自面對冰面。",
        "三個繁殖族群的遷移路線與覓食區各不相同。",
        "豎琴狀斑紋只出現在成體背部，幼崽與年輕個體並沒有。"
      ]
    },
    "zh-Hans": {
      "overview": "竖琴海豹（Pagophilus groenlandicus）是北大西洋浮冰区的海豹，属海豹科竖琴海豹属，繁殖群体集中在加拿大圣劳伦斯湾、纽芬兰外海和白海。成年个体背部有醒目的黑色竖琴状斑纹，是北大西洋数量最多的海豹之一。",
      "appearance": "体长1.5–1.9米，体重100–180千克，雄性略大。成年个体头颈部黑色，背部浅灰，两侧各有一条深色弧形带，在背部汇合成竖琴状图案，雌性的图案较淡。幼仔出生时披白色胎毛，哺乳期约两周。",
      "behavior": "竖琴海豹在春季于浮冰上结成庞大的繁殖群，雌性在冰上产仔，哺乳期仅约12天。断奶后幼仔独自留在冰上禁食数周，直到脂肪积累足够再下水。成年个体在繁殖后向北迁徙至北极水域度夏，秋季再南返。",
      "foraging": "食谱以鱼类为主，包括毛鳞鱼和极地鳕，也取食磷虾和其他甲壳类。它们多在150米以浅的水层觅食，可下潜至约500米。繁殖季和换毛期成年个体摄食明显减少，主要依靠储存的脂肪。",
      "conservation": "IUCN列为近危（NT），西北大西洋种群数量在数百万头量级，但海冰减少、渔业竞争和捕猎仍是关注点。加拿大和格陵兰等地的商业捕猎受到配额管理，科学争议集中在捕猎对种群的影响。",
      "facts": [
        "竖琴海豹的哺乳期只有约12天，是哺乳动物中最短的之一，幼仔在此期间体重可增至出生时的两倍以上。",
        "白色胎毛幼仔不善于游泳，要靠冰面支撑，冰情异常时存活率会明显下降。",
        "竖琴海豹每年在繁殖地和北极摄食场之间往返数千公里，是长距离迁徙的鳍足类之一。"
      ]
    },
    "en": {
      "overview": "The harp seal (Pagophilus groenlandicus) is an abundant pack-ice seal of the North Atlantic, breeding in three main regions: the Gulf of St Lawrence and Newfoundland, the Greenland Sea near Jan Mayen, and the White Sea. It is the only species in the genus Pagophilus, whose name means ice-lover. Its English name comes from the dark, harp-shaped marking on the back of adults.",
      "appearance": "Adults are 1.5–1.9 m long and weigh 100–180 kg, with males slightly larger than females. The body is silvery-grey with a dark face and a black harp-shaped band running from the shoulders along the flanks. Pups are born with a white lanugo, and young animals pass through mottled and spotted stages before reaching adult coloration.",
      "behavior": "Harp seals are highly social, gathering in enormous herds on the pack ice to give birth, mate and moult. Females give birth to a single white-coated pup in late winter and nurse it for only about 12 days before abandoning it to fend for itself. The seals migrate long distances between breeding and feeding grounds, and they can live about 25–30 years.",
      "foraging": "They feed on fish such as capelin and polar cod, as well as krill and other crustaceans, and they are important predators in North Atlantic food webs. Most dives are shallower than 150 m, though they can reach about 500 m. They often feed in large, loose groups and follow the seasonal movements of capelin.",
      "conservation": "The harp seal is assessed as Near Threatened (NT) on the IUCN Red List, though it remains one of the most numerous seals in the North Atlantic. Threats include the loss of breeding ice due to climate change, bycatch, and commercial hunting, which is managed in Canada, Greenland and Norway.",
      "facts": [
        "Its harp-shaped back marking is the source of the English name.",
        "Harp seal mothers nurse their pups for only about 12 days, among the shortest nursing periods of any seal.",
        "The species migrates thousands of kilometres between its breeding ice and summer feeding areas."
      ]
    },
    "ja": {
      "overview": "アザラシ科の一種で、北大西洋の流氷域に分布します。成獣の背に描かれる竪琴のような模様が名前の由来で、大規模な繁殖集団をつくることで知られます。",
      "appearance": "体長1.5〜1.9 m、体重100〜180 kgほどで、成獣は銀白色の体に黒い頭部と背の竪琴状の模様を持ちます。仔は白い綿毛で生まれ、数週間で斑点のある毛に換わります。",
      "behavior": "冬から春にかけて流氷上に大きな繁殖集団をつくり、出産と育仔を行います。授乳期間は約12日と短く、その後母は仔を残して海へ戻ります。繁殖期以外は広い海域を回遊します。",
      "foraging": "カペリンや極域のタラ類などの魚、オキアミ、甲殻類を食べます。潜水はふだん150 m以浅ですが、500 m前後まで潜る記録があります。",
      "conservation": "IUCNでは準絶滅危惧（NT）に評価されています。海氷の減少、漁業との競合、混獲、狩猟が主な脅威です。",
      "facts": [
        "授乳期間は約12日で、アザラシの中でも特に短い部類に入ります。",
        "出産期の流氷上には数万頭規模の集団ができることがあります。",
        "仔の白い毛は数週間で抜け、斑点のある毛に変わります。"
      ]
    }
  },
  "hooded-seal": {
    "zh-Hant": {
      "overview": "冠海豹（Cystophora cristata）屬於海豹科冠海豹屬，分布於北大西洋的浮冰區，主要有格陵蘭、揚馬延與紐芬蘭三個繁殖區。成年雄性頭部有可膨脹的鼻囊，是牠們最著名的特徵。牠們是北大西洋體型較大的海豹之一。",
      "appearance": "成體通常長 2.0–3.0 公尺、重 150–400 公斤，雄性明顯大於雌性。體色銀灰，身上散布不規則的深色斑塊，頭部與四肢顏色較深。雄性鼻部可膨起成黑色囊狀，並能將鼻中隔鼓出成紅色氣球狀。",
      "behavior": "牠們多半獨居，但在繁殖季會形成鬆散的群體。雌性在浮冰上生產，哺乳期僅約四天，是哺乳動物中最短的之一。雄性會以膨脹的鼻囊與叫聲展示，爭取交配機會。",
      "foraging": "以魚類、頭足類與甲殼類為食，能進行深潛。一般下潛 100–600 公尺，記錄到可達約 1000 公尺。牠們常在冰緣與深水區之間移動覓食。",
      "conservation": "列為瀕危（EN），主要威脅包括海冰減少、漁業誤捕與獵捕。牠們對繁殖冰況的依賴，使族群對氣候變遷格外敏感。",
      "facts": [
        "雄性能把鼻中隔鼓出成一個紅色氣球，這是求偶展示的一部分。",
        "哺乳期僅約四天，是哺乳動物中最短的之一。",
        "牠們是北大西洋少數能潛到約一千公尺深的海豹。"
      ]
    },
    "zh-Hans": {
      "overview": "冠海豹（Cystophora cristata）是北大西洋的浮冰海豹，属海豹科冠海豹属，繁殖于格陵兰岛与扬马延岛之间以及纽芬兰外海。雄性拥有可膨胀的黑色鼻囊和头顶可鼓起的皮囊，是鳍足类中最奇特的性征之一。",
      "appearance": "体长2.0–3.0米，体重150–400千克，雄性明显大于雌性。成年个体毛色蓝灰，背部和体侧散布不规则的深色斑块，面部黑色，雄性鼻部可膨大成球状。雄性头顶还有一个可充气的皮囊，膨胀时可覆盖吻部上方。",
      "behavior": "冠海豹在春季于浮冰上结成松散群体繁殖，雄性通过鼓起鼻囊和头罩、发出脉冲声来争夺配偶。雌性在冰上产仔，哺乳期仅约四天，是鳍足类中最短的哺乳期之一。断奶后雌性很快再次交配，幼仔则独自在冰上停留一段时间。",
      "foraging": "食谱包括鱼类、头足类和甲壳类，以较深水域的猎物为主。它们通常下潜100–600米，记录到约1000米的深度，是北极海豹中潜水最深的种类之一。长时间潜水时，它们依靠较高的血液和肌肉储氧能力维持。",
      "conservation": "IUCN列为濒危（EN），主要威胁包括海冰减少、渔业误捕、捕猎和海洋污染。其繁殖和换毛高度依赖特定海域的浮冰，冰情变化对种群的影响尤为直接。",
      "facts": [
        "雄性冠海豹可以把鼻中隔鼓起，从一侧鼻孔吹出一个黑色气球状结构，用于展示和发声。",
        "它的哺乳期仅约四天，幼仔靠高脂肪乳汁在极短时间内积累厚厚的脂肪。",
        "冠海豹的潜水记录可达约1000米，在北极海豹中属于最深的一档。"
      ]
    },
    "en": {
      "overview": "The hooded seal (Cystophora cristata) is a large, deep-diving pack-ice seal of the North Atlantic, breeding in four main areas: off Newfoundland and the Gulf of St Lawrence, in the Davis Strait, at Jan Mayen, and in the Greenland Sea. It is the only species in the genus Cystophora, and adult males are among the most strikingly ornamented of all mammals. Its name refers to the inflatable nasal hood that mature males carry on top of the head.",
      "appearance": "Adults are 2.0–3.0 m long and weigh 150–400 kg, with males much larger than females. The coat is silvery-grey with irregular dark blotches, and the muzzle and face are very dark, almost black, in adult males. Mature males also have a large, inflatable hood of skin on the forehead and, when excited, can extrude a bright red, balloon-like membrane from one nostril.",
      "behavior": "Hooded seals are solitary at sea but form loose groups on the ice during the short, intense breeding season. Females give birth to a single pup and nurse it for only about four days, among the shortest known lactation periods of any mammal, before mating again and abandoning the pup. They migrate widely between breeding, moulting and feeding areas and can live about 25–35 years.",
      "foraging": "They feed on fish, squid and crustaceans, hunting at great depths and often far offshore. Most dives are between 100 and 600 m, and they can reach depths of about 1,000 m, staying down for many minutes. They are powerful swimmers that can remain submerged for long periods.",
      "conservation": "The hooded seal is assessed as Endangered (EN) on the IUCN Red List, reflecting serious declines in some breeding populations, particularly in the Greenland Sea. It is threatened by the loss of breeding ice with climate change, bycatch, hunting and the effects of ocean warming on its prey.",
      "facts": [
        "Mature males inflate a black, balloon-like hood on the forehead, which is thought to play a role in courtship and competition.",
        "A male can also blow a bright red, inflated nasal membrane out of one nostril, a display unique among seals.",
        "Hooded seal mothers nurse their pups for only about four days, after which the pup is left on the ice."
      ]
    },
    "ja": {
      "overview": "アザラシ科の一種で、北大西洋の流氷域に分布します。雄の鼻の上に膨らむ袋と、そこから突き出せる赤い膜が最大の特徴で、英名の「フード」もこれに由来します。",
      "appearance": "体長2.0〜3.0 m、体重150〜400 kgほどで、雄は雌より大きく、鼻の袋がよく発達します。体は銀灰色に黒い斑点が散り、顔は暗色を帯びます。",
      "behavior": "春の流氷上に集まって出産し、授乳期間は約4日と非常に短いです。雄は鼻の袋を膨らませ、赤い膜を突き出して誇示や音声に関連する行動を見せます。繁殖期以外は単独で広範囲を回遊します。",
      "foraging": "魚類、イカ、甲殻類を食べ、深い海へも出て採食します。潜水は100〜600 m程度がふつうで、1,000 m近くまで潜る記録があります。",
      "conservation": "IUCNでは絶滅危惧（EN）に評価されています。海氷の減少、漁業との混獲、狩猟が個体群に影響しています。",
      "facts": [
        "雄だけが鼻の袋を大きく膨らませ、赤い膜を突き出せます。",
        "授乳期間は約4日で、鰭脚類の中でも最も短い部類です。",
        "1,000 m近い深さまで潜った記録があります。"
      ]
    }
  },
  "bearded-seal": {
    "zh-Hant": {
      "overview": "鬍鬚海豹（Erignathus barbatus）屬於海豹科鬍鬚海豹屬，分布於北極淺海，是北極體型最大的海豹之一。牠們以濃密的鬍鬚聞名，並與海冰邊緣及底棲環境密切相關。",
      "appearance": "成體通常長 2.0–2.5 公尺、重 200–400 公斤，雌性略大於雄性。身體厚實，頭部相對小，吻部寬鈍，密布粗長的鬍鬚。體色灰褐，腹部與臉部常帶紅褐色調。",
      "behavior": "牠們多半獨居，分布密度低而活動範圍大。繁殖季在浮冰上進行，雌性在冰上生產與哺乳約兩到三週。雄性會在水下發出長而複雜的鳴唱，被形容如幽靈般的聲音。",
      "foraging": "主食是底棲的雙殼類、蟹與蝦，也吃底棲魚類。多在 100 公尺以內覓食，記錄到可達約 300 公尺。牠們用鬍鬚在泥底探測獵物。",
      "conservation": "列為近危（NT），主要威脅包括海冰減少與漁業誤捕。牠們對底棲環境的依賴，使海岸開發與拖網成為長期隱憂。",
      "facts": [
        "鬍鬚在泥底可作為觸覺器官，幫助牠們找到埋藏的獵物。",
        "雄性的水下鳴唱可持續數分鐘，是北極水下音景的一部分。",
        "牠們是北極體型最大的海豹之一，厚實的脂肪層有助於抵禦低溫。"
      ]
    },
    "zh-Hans": {
      "overview": "髯海豹（Erignathus barbatus）是环北极分布的大型海豹，属海豹科髯海豹属，栖息于北冰洋及邻近海域的浅水区。它以浓密的胡须和底栖取食方式著称，是北极熊和因纽特猎人重要的猎物。",
      "appearance": "体长2.0–2.5米，体重200–400千克，雌雄体型接近，雌性略大。毛色灰褐至深褐，背部和体侧常有深浅不一的斑驳，面部胡须极长且浓密，呈明显簇状。身体较粗壮，头部相对较小，吻部宽而钝。",
      "behavior": "髯海豹多独居，栖息在浅海和浮冰边缘，不结成大繁殖群。它们在浮冰上产仔，幼仔出生时披灰色胎毛，哺乳期约两到三周。繁殖期雄性会发出复杂的水下歌声，音调起伏婉转，常被形容为类似鸟鸣。",
      "foraging": "食谱以蛤蜊、蟹类和虾等底栖无脊椎动物为主，取食时常用吸食方式把贝肉从壳中吸出。它们多在100米以浅的海底觅食，可下潜至约300米，靠敏感的胡须在泥沙中探测猎物。幼仔断奶后逐渐学会在海底定位和挖掘猎物。",
      "conservation": "IUCN列为近危（NT），主要威胁是海冰减少、渔业误捕和油气开发，部分地区的捕猎也受到关注。由于分布广、研究难度大，其全球种群趋势仍存在较大不确定性。",
      "facts": [
        "髯海豹的胡须密度和长度在鳍足类中名列前茅，能感知海底猎物留下的细微水流。",
        "雄性髯海豹的歌声结构复杂，可连续数分钟变化音调，在冰下传播很远。",
        "它常用吸食的方式取食蛤蜊，把贝肉从壳中吸出而不必咬碎外壳。"
      ]
    },
    "en": {
      "overview": "The bearded seal (Erignathus barbatus) is the largest seal of the Arctic, named for its dense, bushy whiskers. It is the only species in the genus Erignathus and is closely tied to the shallow, seasonally ice-covered continental shelves of the Arctic Ocean. It is a solitary, bottom-feeding seal that is celebrated for the elaborate underwater songs of males.",
      "appearance": "Adults are 2.0–2.5 m long and weigh 200–400 kg, with a heavy, barrel-shaped body and a relatively small head. The coat is grey-brown and, unusually among seals, shows no strong pattern, while the most distinctive feature is the thick, white, pom-pom-like cluster of whiskers on the muzzle. Females are slightly larger than males, a reversal of the pattern seen in many seals.",
      "behavior": "Bearded seals are usually solitary and maintain large territories around their breathing holes, where they haul out to rest. Females give birth to a single pup on the ice in spring, and weaning takes only about three weeks. Males produce long, complex underwater trills and moans during the breeding season, which carry far through the ice-covered water, and the seals can live about 25–30 years.",
      "foraging": "They are benthic feeders, using their stout whiskers and powerful suction to find and extract clams, crabs and shrimps from the seafloor. They forage mostly in water less than 100 m deep, though dives to about 300 m have been recorded. Their diet is unusual among seals in being dominated by bottom-dwelling invertebrates rather than fish.",
      "conservation": "The bearded seal is assessed as Near Threatened (NT) because of the projected loss of its sea-ice habitat, although it remains widespread and reasonably numerous. Other threats include bycatch in fishing gear, hunting by indigenous communities, and disturbance from shipping and industrial activity.",
      "facts": [
        "Males produce long, warbling underwater songs that have earned the species the nickname sea canary.",
        "Its thick, bushy whiskers are the most conspicuous of any seal and help it detect prey on the dark seafloor.",
        "Unlike most seals, bearded seals feed mainly on clams and other bottom-dwelling invertebrates, which they suck out of the sediment."
      ]
    },
    "ja": {
      "overview": "アザラシ科の一種で、北極海の浅い沿岸域から大陸棚にかけて広く分布します。口の周りの長いひげと、北極にすむアザラシでは最大級の体を持つことが特徴です。",
      "appearance": "体長2.0〜2.5 m、体重200〜400 kgほどで、北極にすむアザラシとしては大型です。灰褐色の体に、口の周りから伸びる長く硬いひげがよく目立ちます。",
      "behavior": "ふだんは単独で行動し、海氷の上や浅い海底で休みます。繁殖期には雄が水中で長い歌のような鳴き声を発し、これが縄張りや配偶者を巡る誇示に関わると考えられています。出産は春の海氷上で行われます。",
      "foraging": "貝類、カニ、エビなどの底生動物を主に食べます。ひげで海底を探り、吸い込むようにして餌を取る採食法が知られ、潜水はふだん100 m以浅ですが、300 m前後に達することもあります。",
      "conservation": "IUCNでは準絶滅危惧（NT）に評価されています。海氷の減少と、狩猟や混獲、船舶の増加が懸念されています。",
      "facts": [
        "口の周りの長いひげは、海底の餌を探る感覚器として働きます。",
        "雄は水中で長く複雑な歌を歌うように鳴きます。",
        "北極にすむアザラシの中では最大の種です。"
      ]
    }
  },
  "grey-seal": {
    "zh-Hant": {
      "overview": "灰海豹（Halichoerus grypus）屬於海豹科灰海豹屬，分布於北大西洋，分為波羅的海、東北大西洋與西北大西洋三個族群。學名意為「鉤鼻的海豬」，指其雄性的長吻。牠們是英國與波羅的海沿岸常見的大型海豹。",
      "appearance": "成體通常長 1.8–2.6 公尺、重 150–350 公斤，雄性明顯大於雌性。雄性吻部高拱、呈羅馬鼻，頸部有皺褶；雌性吻部較平直。毛色由銀灰到深褐，斑紋變化大。",
      "behavior": "牠們在繁殖季形成聚集，雄性會佔據領域並爭取交配機會。雌性在陸上生產，哺乳約三週，之後幼崽換毛並獨立。牠們常在同一處海灘多年繁殖，形成穩定的繁殖群。",
      "foraging": "以魚類為主，也吃頭足類與甲殼類。多在 30–70 公尺覓食，記錄到可達約 300 公尺。牠們會進行數十至數百公里的覓食旅行。",
      "conservation": "目前列為無危（LC），多數族群穩定或成長。主要威脅包括漁業互動、疾病與繁殖地干擾。",
      "facts": [
        "雄性吻部高拱，學名 Halichoerus grypus 意為鉤鼻的海豬。",
        "牠們的繁殖群常在同一處海灘延續數十年。",
        "灰海豹與港海豹在英國沿岸常共域，但灰海豹體型更大、吻部更長。"
      ]
    },
    "zh-Hans": {
      "overview": "灰海豹（Halichoerus grypus）是北大西洋沿岸的大型海豹，属海豹科灰海豹属，分布于波罗的海、英国、冰岛、挪威和加拿大东部。它与港海豹同域分布，但体型更大、吻部更长，属名直译意为钩鼻的海猪，指的是雄性隆起的鼻梁。",
      "appearance": "体长1.8–2.6米，体重150–350千克，雄性明显大于雌性。毛色从银灰到深褐不等，雄性的深色斑块较少、对比更弱，雌性斑点更密，幼仔出生时披白色胎毛。雄性鼻梁长而隆起，呈罗马鼻的轮廓，是判断性别的重要特征。",
      "behavior": "灰海豹在秋季至冬季于岸滩或冰上结成繁殖群，雌性产仔后哺乳约三周，期间雄性在附近争夺交配机会。它们不形成稳定的配偶关系，雄性之间通过冲撞和撕咬建立等级。繁殖季结束后群体分散到近海觅食，并在一段时间后集中换毛。",
      "foraging": "食谱包括鱼类、头足类和甲壳类，以底栖和中上层鱼类为主，个体间食性差异较大。它们多在30–70米水层捕食，可下潜至约300米，潜水时间通常为几分钟。捕食时常在水底附近活动，也会追随鱼群进入较深水域。",
      "conservation": "IUCN列为无危（LC），全球种群在数十万头量级并总体增长，但渔业误捕、藻华和疾病仍是局部威胁。在英国等地，灰海豹与渔业和旅游业的冲突管理是保护工作的重点。",
      "facts": [
        "灰海豹的属名意为钩鼻的海猪，指雄性长而隆起的鼻梁，与它粗壮的体型相呼应。",
        "幼仔出生时披白色胎毛，约三周哺乳后断奶，脱换胎毛后独自留在岸上数周。",
        "灰海豹曾因皮毛和油脂被大量猎捕，20世纪后期在多国保护下明显恢复。"
      ]
    },
    "en": {
      "overview": "The grey seal (Halichoerus grypus) is a large true seal of the North Atlantic, found in three main populations around the British Isles and adjacent Europe, in the Baltic Sea, and on the east coast of Canada. It is the only species in the genus Halichoerus, a name that means hook-nosed sea pig. It is now one of the most abundant large predators in the North Atlantic.",
      "appearance": "Adults are 1.8–2.6 m long and weigh 150–350 kg, with males substantially larger and heavier than females. Males have a distinctive convex, Roman profile to the muzzle, while females have a straighter, more slender face. The coat is grey with irregular dark blotches that vary greatly between individuals, and pups are born in a fluffy white lanugo.",
      "behavior": "Grey seals are highly colonial, breeding on remote beaches, rocky shores and sea caves, with males competing for access to groups of females. Females give birth to a single white pup in autumn or winter and nurse it for about three weeks, during which the mother fasts and the pup puts on weight rapidly. After weaning and moulting, the seals disperse to sea to feed, and they can live 25–35 years.",
      "foraging": "They feed mainly on fish, along with squid and crustaceans, and are capable of taking a wide range of species depending on local availability. Most dives are between about 30 and 70 m, though they can reach roughly 300 m and stay down for several minutes. They often hunt near the seafloor as well as in mid-water.",
      "conservation": "The grey seal is assessed as Least Concern (LC), and populations in much of its range are stable or increasing. Conflicts with fisheries, bycatch, disturbance and, in the Baltic, pollution and habitat change remain the main concerns.",
      "facts": [
        "Its scientific name, Halichoerus grypus, means hook-nosed sea pig.",
        "Grey seal milk is so rich in fat that pups can gain around 1.5–2 kg a day and more than double their birth weight in about three weeks.",
        "Around 40 percent of the world's grey seals breed around the British Isles."
      ]
    },
    "ja": {
      "overview": "アザラシ科の一種で、北大西洋の沿岸とバルト海に分布します。雄の鼻梁が高く「ローマ鼻」と呼ばれる独特の横顔を持ち、秋に陸上で繁殖する点が特徴です。",
      "appearance": "体長1.8〜2.6 m、体重150〜350 kgほどで、雄は雌より大きく、鼻梁がはっきりと盛り上がります。毛色は灰色から褐色で、暗色の斑点が散り、仔は白い綿毛で生まれます。",
      "behavior": "秋に海岸や島の繁殖地に集まり、出産と育仔を行います。仔は約3週間で白い毛から斑点のある毛に換わり、その後海へ入ります。繁殖期以外は広範囲を回遊し、ふだんは単独か小さな群れで過ごします。",
      "foraging": "魚類、イカ、甲殻類を食べ、沿岸から大陸棚で採食します。潜水はふだん30〜70 m程度で、300 m前後に達することもあります。",
      "conservation": "IUCNでは低懸念（LC）とされています。漁業との競合や混獲、船舶の攪乱が地域的な脅威です。",
      "facts": [
        "雄の高い鼻梁は「ローマ鼻」と呼ばれ、雌には目立ちません。",
        "仔は白い綿毛で生まれ、約3週間かけて換毛します。",
        "バルト海の個体群はしばしば別亜種として区別されます。"
      ]
    }
  },
  "mediterranean-monk-seal": {
    "zh-Hant": {
      "overview": "地中海僧海豹（Monachus monachus）屬於海豹科僧海豹屬，分布於地中海、愛琴海與東北大西洋部分海域。牠們是全球最稀有的鰭足類之一，族群僅存數百隻。與其他海豹不同，牠們偏好隱蔽的海洞與岩岸。",
      "appearance": "成體通常長 2.0–2.5 公尺、重 200–300 公斤，雄性略大。體色深褐至近黑，腹部常有明顯的淺色斑塊。頭部圓，吻部短，沒有外耳殼。",
      "behavior": "牠們多半獨居或成小群，對人類活動高度敏感。雌性在海洞內的岩台上生產，哺乳數週。牠們會避開開放的沙灘，選擇難以接近的洞穴休息與育幼。",
      "foraging": "以魚類與頭足類為食，章魚是重要食物之一。多在沿岸淺水覓食，一般下潛不到 100 公尺，記錄到可達約 200 公尺。牠們常在夜間或清晨活動，以避開人類干擾。",
      "conservation": "列為易危（VU），主要威脅包括漁業誤捕、棲地破壞與人類干擾。保育工作聚焦於海洞保護、減少誤捕與族群監測。",
      "facts": [
        "牠們偏好海洞而非開放沙灘，育幼幾乎都在洞穴內進行。",
        "全球族群僅存數百隻，是極度稀有的鰭足類。",
        "學名 Monachus 意指獨居者，呼應牠們隱僻的生活習性。"
      ]
    },
    "zh-Hans": {
      "overview": "地中海僧海豹（Monachus monachus）是地中海和东北大西洋的僧海豹，属海豹科僧海豹属，现存种群主要分布在东地中海和西非毛里塔尼亚沿海。它是分布最稀少、受威胁最严重的鳍足类之一，历史上曾见于黑海和西非的大片海岸。",
      "appearance": "体长2.0–2.5米，体重200–300千克，雌雄体型相近，雄性略大。毛色深褐至近黑，腹部常有一块浅色斑，雄性头顶常有浅色斑块，幼仔出生时披深色胎毛。身体粗壮，头部圆，吻部短而宽，适合在岩洞中活动。",
      "behavior": "僧海豹多独居，常在难以进入的海蚀洞中休息和产仔，对人类活动十分警觉。雌性在洞穴内产仔，哺乳期约六到八周，幼仔出生后数周才下水。它们不进行长距离迁徙，个体活动范围相对固定，繁殖率低。",
      "foraging": "食谱以鱼类和头足类为主，包括章鱼、鱿鱼和岩礁鱼类，多在浅海岩礁和洞穴附近捕食。它们通常在100米以浅的水层觅食，可下潜至约200米。捕食多在夜间或清晨进行，以避开人类干扰。",
      "conservation": "IUCN列为易危（VU），全球种群约700–800头，主要威胁是渔业误捕、洞穴干扰、海岸开发和海洋污染。保护区网络、渔具改造和社区参与是其恢复的主要手段。",
      "facts": [
        "古希腊钱币上曾出现僧海豹的形象，它在地中海文化中被视为受神灵保护的动物。",
        "僧海豹习惯在隐蔽的海蚀洞中产仔，人类靠近洞穴会显著增加弃仔风险。",
        "20世纪中期以前，它的分布遍及地中海、黑海和西非海岸，如今仅在少数区域存活。"
      ]
    },
    "en": {
      "overview": "The Mediterranean monk seal (Monachus monachus) is one of the world's rarest seals, surviving in the eastern Mediterranean, the Aegean and a small part of the northeastern Atlantic. It is one of two living monk seals and the only one found in the Mediterranean, where it has been known since antiquity. Unlike most seals, it raises its pups in sea caves rather than on open beaches or ice.",
      "appearance": "Adults are 2.0–2.5 m long and weigh 200–300 kg, with a robust body and a rounded head. The coat is dark brown to grey-black, often with lighter mottling, and adult males typically have a conspicuous white patch on the belly. Pups are born with a dark, woolly coat and a pale patch on the belly.",
      "behavior": "Mediterranean monk seals are largely solitary and extremely shy, hauling out in isolated sea caves and on remote beaches. Females give birth to a single pup in a cave, and the mother stays close for several weeks, nursing the pup in the shelter of the cave. They are non-migratory, and they can live about 20–30 years.",
      "foraging": "They feed on fish and octopus, hunting in shallow coastal waters and around rocky reefs. Most dives are shallower than 100 m, though they can reach about 200 m. They often return to the same caves to rest between foraging trips.",
      "conservation": "The Mediterranean monk seal is assessed as Vulnerable (VU), with a population of roughly 700–1,000 animals. It is threatened by entanglement in fishing gear, deliberate killing by fishers, disturbance of its caves, pollution and coastal development, and its recovery depends on strict protection of breeding caves.",
      "facts": [
        "It is one of the rarest seals in the world, with a population of less than a thousand animals.",
        "It raises its pups in sea caves, a habit that makes it highly sensitive to human disturbance.",
        "The species has been known in the Mediterranean since ancient times and appears in classical art and literature."
      ]
    },
    "ja": {
      "overview": "アザラシ科の一種で、地中海とその周辺、北東大西洋の一部に分布します。洞窟をすみかとする独特の生活と、世界でもっとも危機にある鰭脚類の一つとして知られます。",
      "appearance": "体長2.0〜2.5 m、体重200〜300 kgほどで、暗褐色から灰褐色の体を持ちます。仔は黒い羊毛状の毛で生まれ、腹部に白い斑があることがあります。",
      "behavior": "海食洞や岩陰を休み場・出産場として利用し、人前に出ることは少ないです。出産は洞窟内で行われ、ふつう1頭の仔を産みます。単独性が強く、行動圏は比較的小さいとされます。",
      "foraging": "魚類やタコなどを食べ、沿岸の浅い海底で採食します。潜水はふだん100 m以浅で、200 m前後に達することもあります。",
      "conservation": "IUCNでは脆弱（VU）に評価され、個体数は約700頭とされています。洞窟の攪乱、漁網への混獲、生息地の消失が主な脅威です。",
      "facts": [
        "出産と育仔は海食洞の中で行われることが多いです。",
        "仔は黒い羊毛状の毛を持って生まれます。",
        "かつては地中海の広い範囲に分布していました。"
      ]
    }
  },
  "hawaiian-monk-seal": {
    "zh-Hant": {
      "overview": "夏威夷僧海豹（Neomonachus schauinslandi）屬於海豹科新僧海豹屬，是夏威夷群島的特有種。牠們主要棲息於西北夏威夷群島的珊瑚環礁，是分布最侷限的僧海豹。族群數量在二十世紀後半大幅下降。",
      "appearance": "成體通常長 2.1–2.4 公尺、重 150–270 公斤，雌性略大於雄性。體色銀灰至深褐，背部較深、腹部較淺。頭部圓，眼睛大，吻部短。",
      "behavior": "牠們多半獨居，但在少數環礁會形成較密集的群體。雌性在沙灘上生產與哺乳，哺乳期約五到六週。牠們對干擾敏感，會因人類接近而放棄休息或育幼。",
      "foraging": "以魚類、頭足類與甲殼類為食，多在珊瑚礁與外礁斜坡覓食。一般下潛 60–100 公尺，記錄到可達約 500 公尺。牠們常在夜間覓食，以避開白天的高溫。",
      "conservation": "列為易危（VU），主要威脅包括漁具纏繞、食物競爭、母獸攻擊幼崽與弓形蟲等疾病。族群近年靠積極保育略有回升，但仍不穩定。",
      "facts": [
        "牠們是夏威夷群島的特有種，分布範圍僅限於此。",
        "珊瑚環礁的淺灘是牠們休息與育幼的主要場所。",
        "漁具纏繞與幼崽營養不良，是近年族群下降的主因之一。"
      ]
    },
    "zh-Hans": {
      "overview": "夏威夷僧海豹（Neomonachus schauinslandi）是夏威夷群岛特有的僧海豹，属海豹科新僧海豹属，主要分布在西北夏威夷群岛。它是现存唯一生活在热带海域的僧海豹，也是夏威夷州的州兽。",
      "appearance": "体长2.1–2.4米，体重150–270千克，雌性通常略大于雄性。成体背部深灰褐，腹部浅灰至乳白，毛色随年龄和换毛变化，幼仔出生时披黑色胎毛。头部宽圆，眼睛较大，吻部短，适应在珊瑚礁和沙洲间活动。",
      "behavior": "夏威夷僧海豹多独居，在沙滩和珊瑚礁上休息、换毛和产仔，雌性每胎一仔，哺乳期约五到六周。它们不结成大群，个体间通过叫声和气味识别，母兽与幼仔保持紧密联系。繁殖没有严格的季节限制，一年中多个月份都可记录到新生幼仔。",
      "foraging": "食谱包括鱼类、头足类和甲壳类，章鱼和龙虾是常见猎物，多在礁坡和较深水域捕食。它们通常下潜60–100米，可至约500米，一次潜水可持续数分钟至十余分钟。捕食多在夜间进行，白天则在浅水或岸上休息。",
      "conservation": "IUCN列为易危（VU），种群约1500–1600头，主要威胁包括渔业误捕、海洋废弃物缠绕、食物竞争和疾病。美国依据濒危物种法将其列为濒危物种，并实施个体健康干预和栖息地保护。",
      "facts": [
        "夏威夷僧海豹是夏威夷州的州兽，也是当地文化中的传统象征。",
        "幼仔断奶时体重可达出生时的两倍以上，随后要独自学习捕食。",
        "它是世界上最濒危的鳍足类之一，种群数量在20世纪后期一度持续下降。"
      ]
    },
    "en": {
      "overview": "The Hawaiian monk seal (Neomonachus schauinslandi) is the only seal native to Hawaii and one of the most endangered marine mammals in the world. It is found mainly in the northwestern Hawaiian Islands, with a small and growing number around the main Hawaiian Islands. It is one of two living monk seals, the other being the Mediterranean species.",
      "appearance": "Adults are 2.1–2.4 m long and weigh 150–270 kg, with a plump body and a broad, rounded head. The coat is grey to brownish above and paler below, and many animals develop reddish or greenish patches from algae growing on the fur. The eyes are large and dark, and the muzzle is short and blunt.",
      "behavior": "Hawaiian monk seals are generally solitary, though they gather in loose groups on beaches and reefs to rest and moult. Females give birth to a single pup on a beach and nurse it for about five to six weeks, during which the mother fasts and loses a great deal of weight. They do not migrate, and they can live about 25–30 years.",
      "foraging": "They feed on fish, squid and crustaceans, foraging on coral reefs, over sandy bottoms and in deeper water. Most dives are between about 60 and 100 m, though they can reach roughly 500 m. They often hunt at night as well as by day, when many reef animals are active.",
      "conservation": "The Hawaiian monk seal is assessed as Vulnerable (VU), with a population of around 1,600 animals. It faces entanglement in fishing gear, intentional killing, disturbance, disease and low juvenile survival, and intensive conservation work including vaccination, disentanglement and relocation has helped slow its decline.",
      "facts": [
        "It is the only seal that naturally occurs in Hawaii.",
        "Nursing mothers fast for about five to six weeks, losing a large share of their body weight while the pup grows.",
        "Young seals are especially vulnerable to tiger sharks, a major cause of mortality."
      ]
    },
    "ja": {
      "overview": "ハワイ諸島だけに生息する固有のアザラシで、主に北西ハワイ諸島で繁殖します。熱帯の海にすむ数少ないアザラシの一つで、砂浜で休む姿が親しまれています。",
      "appearance": "体長2.1〜2.4 m、体重150〜270 kgほどで、銀灰色から褐色の体を持ちます。体はやや細長く、頭部は丸みがあり、外耳介はありません。",
      "behavior": "ふだんは単独で行動し、砂浜や浅い礁で休みます。出産と育仔は主に北西ハワイ諸島の砂浜で行われ、母は仔を連れて浅い水域で過ごします。繁殖期以外は島々の間を広く回遊します。",
      "foraging": "魚類、イカ、甲殻類を食べ、珊瑚礁の斜面や外洋で採食します。潜水はふだん60〜100 m程度で、500 m前後まで潜る記録もあります。",
      "conservation": "IUCNでは脆弱（VU）に評価され、個体数はおよそ1,600頭とされています。漁具への絡まり、餌資源の不足、疾病、サメによる捕食が主な脅威です。",
      "facts": [
        "ハワイ諸島にだけ生息する固有種です。",
        "主な繁殖地は人の住まない北西ハワイ諸島の砂浜です。",
        "若い個体の死亡率が高く、個体群の回復を妨げています。"
      ]
    }
  },
  "caribbean-monk-seal": {
    "zh-Hant": {
      "overview": "加勒比僧海豹（Neomonachus tropicalis）曾分布於加勒比海與墨西哥灣，是當地唯一的僧海豹。牠們在十九世紀仍常見於島嶼與礁區，卻在二十世紀中葉後消失。最後一次確切記錄一般認為是在一九五二年的塞拉尼亞淺灘。",
      "appearance": "成體通常長 2.0–2.4 公尺、重 170–270 公斤。體色呈褐至灰褐，腹部較淺，曾被描述為帶有黃色調。牠們的頭部圓、吻部短，與其他僧海豹相似。",
      "behavior": "牠們多半在淺水礁區與沙灘活動，性情被早期觀察者形容為溫和而不怕人。雌性在沙灘上生產與哺乳，但詳細的繁殖行為幾乎沒有系統記錄。牠們確切的社會結構與叫聲，隨著滅絕而永遠成謎。",
      "foraging": "以魚類、頭足類與甲殼類為食，在礁區與淺海覓食。潛水行為幾乎沒有科學記錄。牠們的覓食生態多半只能從胃內容物與早期描述推測。",
      "conservation": "已被列為滅絕（EX）。十九世紀至二十世紀的商業捕獵、漁業衝突與棲地破壞使族群崩解，最後一次確認記錄在二十世紀中葉。牠們是近代少數因人類活動而滅絕的鰭足類之一。",
      "facts": [
        "最後一次確認的記錄，一般認為是一九五二年在塞拉尼亞淺灘目擊的一小群個體。",
        "牠們曾被大量捕獵以取得油脂與毛皮，族群因此迅速崩解。",
        "目前全球博物館仍保存少量標本，是研究這個物種的主要材料。"
      ]
    },
    "zh-Hans": {
      "overview": "加勒比僧海豹（Neomonachus tropicalis）曾分布于加勒比海和墨西哥湾，是僧海豹类中分布最靠东的种类之一。它与夏威夷僧海豹亲缘关系最近，如今已经灭绝，只留下少量标本和航海记录。",
      "appearance": "体长2.0–2.4米，体重170–270千克，是三种僧海豹中体型较小的一种。毛色呈深褐至灰褐，腹部较浅，吻部短而宽，头部圆钝，适合在热带浅海活动。由于标本稀少，其外形细节只能依靠早期描述和剥制标本复原。",
      "behavior": "加勒比僧海豹多在沙洲、礁石和浅海洞穴附近休息，性情被认为较为温顺，对人类缺乏戒心。它们在沙滩上集结，繁殖季节和产仔地点主要来自早期航海者的零散记录。群体规模曾相当可观，但具体的社会结构已无法确证。",
      "foraging": "食谱推测以鱼类、头足类和甲壳类为主，在浅海礁区觅食。由于缺乏直接观察，其潜水深度和捕食方式几乎没有可靠记录，只能参考近缘的僧海豹。它们多在沿岸水域活动，很少远离陆地。",
      "conservation": "IUCN红色名录将其列为灭绝（EX），最后一次可靠记录在1952年，美国于2008年正式确认其灭绝。长期猎捕、渔业竞争、栖息地干扰和人类活动被认为是其消失的主要原因。",
      "facts": [
        "哥伦布第二次航行时，船队曾在牙买加附近遇到大量僧海豹，船员记录下它们成群躺在沙滩上的景象。",
        "1952年之后再也没有确凿的活体记录，2008年美国国家海洋渔业局正式宣布其灭绝。",
        "它是近代少数几种被确认灭绝的鳍足类之一，标本数量很少，散落在世界各地的博物馆中。"
      ]
    },
    "en": {
      "overview": "The Caribbean monk seal (Neomonachus tropicalis) was a true seal of the Caribbean Sea and the Gulf of Mexico, and the only seal native to that region. It was one of three monk seals, and genetic work has shown that it was most closely related to the Hawaiian monk seal, from which it split several million years ago. It is now extinct, having disappeared in the middle of the 20th century.",
      "appearance": "Adults were about 2.0–2.4 m long and weighed 170–270 kg, with a large, robust body and a broad head. The coat was brownish-grey to yellowish-white, often with a reddish tinge, and the muzzle was relatively short and wide. Pups are thought to have been born with a dark coat, unlike the white lanugo of many cold-water seals.",
      "behavior": "Caribbean monk seals were documented in small groups, hauling out on sandy beaches, rocky shores and low islands to rest and breed. Females gave birth to a single pup, and the species appears to have bred in scattered locations across the Caribbean. They were described by early naturalists as tame and curious, a trait that made them easy to hunt.",
      "foraging": "They fed on fish, squid and crustaceans in the shallow waters of reefs and lagoons. Little is documented about their diving behaviour, though as coastal seals they probably fed in relatively shallow water. Their foraging likely took place near the reefs, seagrass beds and sandy flats they inhabited.",
      "conservation": "The Caribbean monk seal was assessed as Extinct (EX) on the IUCN Red List, with the last confirmed sighting in 1952. It was hunted for its oil and skin from the 18th century onward, and the small, scattered population could not withstand the pressure, so it was formally declared extinct in 2008.",
      "facts": [
        "It was the only seal native to the Caribbean Sea and the Gulf of Mexico.",
        "The last confirmed sighting was in 1952 at Serranilla Bank, between Jamaica and Honduras.",
        "It was formally declared extinct in 2008, after repeated surveys failed to find any survivors."
      ]
    },
    "ja": {
      "overview": "かつてカリブ海とメキシコ湾に分布していたアザラシで、アザラシ科の絶滅種です。人為的な捕獲と生息地の攪乱により、20世紀半ばに姿を消しました。",
      "appearance": "体長2.0〜2.4 m、体重170〜270 kgほどと推定され、ずんぐりした体と丸い頭を持っていました。毛色は褐色から灰褐色で、腹部は淡かったと記録されています。",
      "behavior": "単独か小さな群れで暮らし、浅い礁や砂州を休み場にしていたと考えられています。出産や育仔の詳細はほとんど記録が残っておらず、生態には不明な点が多いままです。",
      "foraging": "魚類、イカ、甲殻類を食べていたと推定されています。潜水行動についての記録はほとんど残っていません。",
      "conservation": "IUCNでは絶滅（EX）とされ、1952年の確認を最後に目撃されていません。18〜19世紀に油や皮を目的とした捕獲が繰り返され、個体群は回復しないまま絶滅しました。",
      "facts": [
        "最後に確認されたのは1952年のことです。",
        "2008年に絶滅したものとして扱われるようになりました。",
        "捕獲圧が絶滅の主な原因とされています。"
      ]
    }
  },
  "northern-elephant-seal": {
    "zh-Hant": {
      "overview": "北象海豹（Mirounga angustirostris）屬於海豹科象海豹屬，分布於東北太平洋，繁殖地主要在加州與墨西哥外海的島嶼。牠們是體型最大的鰭足類之一，雄性與雌性差異極大。族群在二十世紀初一度瀕臨滅絕，後來大幅恢復。",
      "appearance": "成體通常長 2.5–5.0 公尺、重 400–2300 公斤，雄性遠大於雌性。雄性鼻部可膨大成明顯的長鼻，用以共鳴與展示。體色灰褐，成年雄性頸胸部皮膚厚而粗糙。",
      "behavior": "雄性在繁殖季會佔據海灘並激烈爭鬥，形成一雄多雌的繁殖群。雌性在陸上生產與哺乳約一個月，雄性在這段期間幾乎不進食。牠們每年有數個月在海上覓食，之後才回到陸上換毛。",
      "foraging": "以深海魚類與頭足類為食，是出色的深潛者。一般下潛 300–800 公尺，記錄到可達約 1700 公尺。雌性與雄性的遷移路線與覓食區域有明顯差異。",
      "conservation": "目前列為無危（LC），族群自二十世紀初的極低點恢復至十多萬隻。主要威脅包括漁業誤捕、船隻撞擊與氣候變遷。",
      "facts": [
        "雄性體重可達雌性的數倍，是脊椎動物中雌雄體型差異最大的例子之一。",
        "二十世紀初族群一度僅剩極少數，後來恢復到十多萬隻。",
        "牠們能潛到約一千七百公尺，是深潛能力最強的海豹之一。"
      ]
    },
    "zh-Hans": {
      "overview": "北象海豹（Mirounga angustirostris）是东北太平洋的大型海豹，属海豹科象海豹属，繁殖于加利福尼亚和下加利福尼亚沿岸岛屿。雄性拥有可膨胀的鼻囊，体型远大于雌性，是鳍足类中雌雄差异最悬殊的种类之一。",
      "appearance": "体长2.5–5.0米，体重400–2300千克，雄性可达雌性的三到四倍。成年雄性颈部和胸部皮肤粗糙增厚，鼻部可膨大成肉质长鼻，雌性体型较纤细、毛色较浅。毛色灰褐，换毛后偏银灰，眼睛大而圆，适应深水弱光环境。",
      "behavior": "北象海豹在冬季于岸滩结成繁殖群，雄性通过激烈的冲撞和撕咬争夺等级和交配机会。雌性在沙滩上产仔，哺乳期约四周，期间雄性持续禁食。繁殖季结束后，个体分散到北太平洋觅食，秋季再返回繁殖地。",
      "foraging": "食谱以深海鱼类和头足类为主，猎物多分布在弱光的中深层水域。它们通常下潜300–800米，记录到约1700米的深度，单次潜水可持续十余分钟至近一小时。雌性在繁殖后的摄食洄游中每天长时间潜水，睡眠时间很短。",
      "conservation": "IUCN列为无危（LC），19世纪因油脂猎捕一度濒临灭绝，20世纪在保护下恢复到十余万头。主要威胁包括渔业误捕、船只撞击、海洋废弃物和繁殖地干扰。",
      "facts": [
        "北象海豹在19世纪被大量猎杀取油，种群一度只剩极少数个体，是遗传瓶颈的经典案例。",
        "雄性鼻囊可以膨大并发出响亮的脉冲声，在繁殖群中传播很远。",
        "繁殖季雄性可连续数周不进食，依靠此前积累的脂肪维持争斗和求偶。"
      ]
    },
    "en": {
      "overview": "The northern elephant seal (Mirounga angustirostris) is the largest seal of the Northern Hemisphere, breeding on islands and beaches from Baja California to northern California. It is one of two elephant seals and is famous for the enormous size difference between the sexes and for the deep, long dives it makes in the eastern North Pacific. It is also a celebrated conservation success, having recovered from a population reduced to a few dozen animals.",
      "appearance": "Adult males can reach about 5 m and 2,300 kg, while females are much smaller at roughly 2.5–3.5 m and 400–900 kg. Both sexes are grey-brown, but adult males are scarred and calloused around the neck and chest from fighting, and mature males have a large, trunk-like proboscis. Females lack the proboscis and are far more slender.",
      "behavior": "Northern elephant seals come ashore in winter to breed, with males fighting for dominance and access to harems while females give birth and nurse their pups. Mothers fast throughout the roughly four-week nursing period, and the pups, born black, are weaned abruptly before the females mate again and return to sea. The seals spend most of the rest of the year at sea, migrating thousands of kilometres, and they can live about 20 years, with males often closer to 14.",
      "foraging": "They feed on deep-sea fish and squid, hunting in the dark, cold waters of the eastern Pacific. Most dives are 300–800 m, but they can reach depths of about 1,700 m and stay submerged for up to two hours. They are among the most accomplished divers of any air-breathing animal.",
      "conservation": "The northern elephant seal is assessed as Least Concern (LC), with a population now well over 100,000 animals. It is protected throughout its range, though it still faces entanglement, ship strikes, disturbance and the effects of climate change on its prey.",
      "facts": [
        "The species was reduced to perhaps a few dozen animals by 19th-century sealing, and the entire species passed through a genetic bottleneck so severe that all living animals are extremely closely related.",
        "Males can weigh more than five times as much as females, one of the most extreme size differences among mammals.",
        "At sea they sleep for only about two hours a day, in brief naps taken during deep dives."
      ]
    },
    "ja": {
      "overview": "アザラシ科の一種で、北東太平洋のカリフォルニアからメキシコにかけての島々で繁殖します。雄の大きな鼻と、鰭脚類でも際立つ雌雄差を持つことで知られます。",
      "appearance": "体長2.5〜5.0 m、体重400〜2,300 kgほどで、雄は雌よりはるかに大きく、鼻が長く垂れ下がります。成獣の毛色は灰色から褐色で、繁殖期には傷跡や皮膚の剥離が目立ちます。",
      "behavior": "冬から春にかけて島々の浜辺に集まり、雄どうしが激しく争って繁殖権を巡ります。雌は1頭の仔を産み、授乳期間は約1か月です。繁殖期の雄は長期間ほとんど餌を取らずに過ごします。",
      "foraging": "深海魚やイカを食べ、外洋を長く回遊します。潜水はふだん300〜800 m、深いときは1,700 m近くに達する記録があります。",
      "conservation": "IUCNでは低懸念（LC）とされています。19世紀末に狩猟で激減しましたが、その後の保護によって回復しました。",
      "facts": [
        "19世紀末には100頭未満まで減ったとされ、その後回復しました。",
        "雄の体重は雌の数倍に達することがあります。",
        "1,700 m近い深さまで潜る記録があります。"
      ]
    }
  },
  "southern-elephant-seal": {
    "zh-Hant": {
      "overview": "南象海豹（Mirounga leonina）屬於海豹科象海豹屬，分布於亞南極與南極島嶼，是現存體型最大的鰭足類。雄性可重達三公噸以上，遠大於雌性。牠們是南大洋生態系的重要成員。",
      "appearance": "成體通常長 2.5–5.8 公尺、重 400–3700 公斤，雄性體型遠超雌性。雄性鼻部膨大，形成可共鳴的長鼻。體色灰褐，雄性頸部皮膚厚實且布滿爭鬥留下的疤痕。",
      "behavior": "雄性在繁殖季於海灘上建立領域並爭鬥，控制一群雌性。雌性生產後哺乳約三到四週，之後幼崽獨自換毛。牠們每年有長時間在海上覓食，僅在繁殖與換毛時上岸。",
      "foraging": "以頭足類與魚類為食，能進行極深的潛水。一般下潛 300–800 公尺，記錄到可達約 2000 公尺。牠們會在南大洋進行長距離遷移，部分個體可游數千公里。",
      "conservation": "目前列為無危（LC），全球族群約數十萬隻。主要威脅包括漁業競爭、棲地干擾與氣候變遷對獵物分布的影響。",
      "facts": [
        "雄性體重可超過三公噸，是現存最大的鰭足類。",
        "牠們能在南大洋連續遷移數千公里。",
        "繁殖季的雄性會長時間不進食，靠脂肪維持爭鬥與展示。"
      ]
    },
    "zh-Hans": {
      "overview": "南象海豹（Mirounga leonina）是体型最大的鳍足类，分布于亚南极和南极岛屿周围海域，属海豹科象海豹属。雄性体重可达数吨，与雌性差异极大，是海洋哺乳动物中性别二态最显著的物种之一。",
      "appearance": "体长2.5–5.8米，体重400–3700千克，雄性远大于雌性，最大个体可达数吨。成年雄性鼻囊发达，颈胸部皮肤厚而粗糙，常布满争斗留下的伤疤，雌性毛色较浅、体型纤细。毛色灰褐至深褐，换毛后偏银灰，腹部颜色较浅。",
      "behavior": "南象海豹在南乔治亚等亚南极岛屿的沙滩上结成大繁殖群，雄性通过争斗建立等级，优势个体可占据大群雌性。雌性产仔后哺乳约三周，期间雄性禁食并持续守卫。繁殖季结束后，个体向北扩散到南大洋摄食，冬季在海上度过。",
      "foraging": "食谱以头足类和鱼类为主，猎物多分布在中深层水域。它们通常下潜300–800米，记录到约2000米的深度，雄性的潜水深度往往大于雌性。长时间潜水依靠储存的氧气和降低心率等生理机制维持。",
      "conservation": "IUCN列为无危（LC），全球种群估计在数十万头，主要威胁包括渔业误捕、气候变化和繁殖地人类干扰。历史上对油脂的猎捕曾使部分种群大幅下降，如今多数种群已恢复或趋于稳定。",
      "facts": [
        "南象海豹雄性体重可达3700千克以上，是现存最大的鳍足类，比雌性重数倍。",
        "雄性之间的争斗多发生在繁殖群中央，身上的伤疤是判断个体等级的重要线索。",
        "它能在深潜时把心率降到很低，并优先向大脑和心脏供氧。"
      ]
    },
    "en": {
      "overview": "The southern elephant seal (Mirounga leonina) is the largest of all pinnipeds and the largest living member of the order Carnivora, breeding on subantarctic and Antarctic islands. It is one of two elephant seals and has a circumpolar distribution around the Southern Ocean. Males are vastly larger than females, and the species is known for its immense harem-holding bulls and for its long, deep foraging migrations.",
      "appearance": "Adult males can reach about 5.8 m and 3,700 kg, while females are much smaller, at roughly 2.5–3.0 m and 400–900 kg. Both sexes are grey-brown, and adult males develop a greatly enlarged, trunk-like proboscis and a thick, scarred chest shield. Females are more slender and lack the proboscis.",
      "behavior": "Southern elephant seals haul out in spring and summer to breed and moult, with dominant males defending harems on beaches and females giving birth to a single pup. Nursing lasts about three to four weeks, during which the mother fasts, and the pup then faces a further fast after weaning before it goes to sea. Outside the breeding season the seals range widely across the Southern Ocean, and they can live about 20 years.",
      "foraging": "They feed mainly on squid and fish, travelling thousands of kilometres and diving repeatedly in search of prey. Most dives are 300–800 m, though they can reach about 2,000 m and remain submerged for well over an hour. They are among the deepest-diving of all seals.",
      "conservation": "The southern elephant seal is assessed as Least Concern (LC), with a total population of several hundred thousand animals. Some populations have declined for reasons that are not fully understood, and the species is monitored closely, with potential threats including climate change and changes in prey availability.",
      "facts": [
        "It is the largest carnivore alive today, with the biggest bulls reaching about 3,700 kg.",
        "Bulls can go without food for around three months while holding harems on the breeding beaches.",
        "Some individuals have been recorded remaining submerged for close to two hours."
      ]
    },
    "ja": {
      "overview": "アザラシ科の一種で、亜南極と南極周辺の島々で繁殖します。現生の鰭脚類では最大の種で、雄の体長は5 mを超えることがあります。",
      "appearance": "体長2.5〜5.8 m、体重400〜3,700 kgほどで、雄は雌よりはるかに大きく、鼻が膨らんで垂れ下がります。成獣は灰色から褐色で、繁殖期には皮膚が剥けてまだらに見えます。",
      "behavior": "南極周辺の島々に集まり、雄どうしの争いによって繁殖順位が決まります。雌は1頭の仔を産み、授乳期間は約3〜4週間です。繁殖期以外は外洋を広く回遊します。",
      "foraging": "イカや魚を食べ、深く長い潜水を行います。潜水はふだん300〜800 mで、2,000 m近くまで達する記録があります。",
      "conservation": "IUCNでは低懸念（LC）とされています。過去の狩猟による減少から回復し、現在は主に漁業との競合や海洋環境の変化が懸念されています。",
      "facts": [
        "現生の鰭脚類では最大の種です。",
        "2,000 m近い深さまで潜る記録があります。",
        "繁殖期の雄は数か月にわたってほとんど餌を取らずに過ごします。"
      ]
    }
  },
  "leopard-seal": {
    "zh-Hant": {
      "overview": "豹海豹（Hydrurga leptonyx）屬於海豹科豹海豹屬，分布於南極與亞南極海域，是南極頂級掠食者之一。牠們以爬蟲般的頭部與豹紋斑點聞名。族群數量估計困難，但一般認為相對穩定。",
      "appearance": "成體通常長 2.4–3.6 公尺、重 300–500 公斤，雌性略大於雄性。身體修長，頭部扁平、吻部寬，臼齒呈三尖狀。背部深灰，腹部淺色，全身散布豹紋般的斑點。",
      "behavior": "牠們多半獨居，活動範圍大，較少形成群體。雌性在浮冰上生產，哺乳期約一個月。牠們會在水下發出多種叫聲，包括類似鳥鳴與機械聲的複雜聲音。",
      "foraging": "食性非常廣泛，包括磷蝦、魚類、企鵝與其他海豹的幼崽。多在 100 公尺以內覓食，記錄到可達約 300 公尺。牠們會在水面附近埋伏，突襲上岸或下水的獵物。",
      "conservation": "目前列為無危（LC），主要威脅包括氣候變遷、漁業競爭與棲地改變。牠們的族群趨勢仍缺乏長期監測。",
      "facts": [
        "牠們的臼齒呈三尖狀，兼具撕裂與過濾磷蝦的功能。",
        "牠們會在水面附近埋伏，突襲下水或上岸的企鵝。",
        "雌性體型略大於雄性，這在南極海豹中並不少見。"
      ]
    },
    "zh-Hans": {
      "overview": "豹海豹（Hydrurga leptonyx）是南极和亚南极浮冰区的海豹，属海豹科豹海豹属，因身上的斑点而得名。它是鳍足类中少见的能捕食企鹅和同类的大型捕食者，也是南极海域的顶级捕食者之一。",
      "appearance": "体长2.4–3.6米，体重300–500千克，雌性通常大于雄性。身体修长，头部相对较大，下颌强壮，毛色背部深灰、腹部浅灰，颈部和体侧有深色斑点。臼齿具三尖结构，既能撕裂肉块，也能过滤磷虾。",
      "behavior": "豹海豹多独居，活动于浮冰边缘，繁殖期分散在冰上，雌性在冰面产仔，哺乳期约四周。它们会发出复杂的歌声，雌雄个体之间可形成短时的发声互动，声音在水下传播很远。全年大部分时间独来独往，个体间的社交接触有限。",
      "foraging": "食谱包括磷虾、鱼类、企鹅和其他海豹，幼年个体取食磷虾的比例较高。它们多在100米以浅的水层捕食，可下潜至约300米，捕食企鹅时会在冰缘伏击。捕猎方式包括追逐、咬住猎物并猛烈甩动。",
      "conservation": "IUCN列为无危（LC），全球数量估计在数十万头，主要不确定性来自海冰变化和渔业对磷虾等猎物的影响。由于分布偏远，其种群趋势的长期监测仍较有限。",
      "facts": [
        "豹海豹的臼齿有三个尖，既能切割肉块，也能像筛子一样滤食磷虾。",
        "它是少数会把企鹅和同类列入食谱的海豹，捕猎时会在浮冰边缘伏击。",
        "雌性豹海豹会发出结构复杂的歌声，雄性有时以叫声回应。"
      ]
    },
    "en": {
      "overview": "The leopard seal (Hydrurga leptonyx) is a large, predatory seal of the Antarctic and subantarctic, named for its spotted coat. It is the only species in the genus Hydrurga and is unusual among seals for its broad diet, which ranges from tiny krill to penguins and other seals. It is a solitary animal that is most often seen around the pack ice and on subantarctic islands.",
      "appearance": "Adults are 2.4–3.6 m long and weigh 300–500 kg, with females larger than males. The body is long and streamlined, with a large head, a long muzzle and a somewhat reptilian appearance. The coat is silvery-grey to dark grey above and paler below, marked with dark spots, and the canine teeth are long and conspicuous.",
      "behavior": "Leopard seals are solitary, and they are best known from the pack ice, where they haul out to rest and moult. Females give birth to a single pup on the ice in spring and nurse it for about a month. Males produce loud, far-carrying underwater songs during the breeding season, and the seals can live about 20–26 years.",
      "foraging": "They take a wide range of prey, including krill, fish, penguins and other seals, and they are one of the few seals that regularly hunt warm-blooded prey. Specialised, interlocking teeth allow them to filter krill, while their powerful jaws serve for larger prey. Most dives are shallower than 100 m, though they can reach about 300 m and use ambush tactics around ice floes.",
      "conservation": "The leopard seal is assessed as Least Concern (LC), with a wide circumpolar distribution and an estimated population of several hundred thousand animals. It has no major direct threats, though climate change and changes in krill and penguin populations could affect it.",
      "facts": [
        "Females are larger than males, the reverse of the usual pattern in most seals.",
        "Its three-cusped cheek teeth interlock to strain krill from the water, even though the seal is famous for hunting penguins.",
        "Leopard seals produce loud, far-carrying underwater songs during the breeding season."
      ]
    },
    "ja": {
      "overview": "アザラシ科の一種で、南極と亜南極の海氷域に分布します。爬虫類を思わせる頭部と斑点模様、そしてペンギンや他のアザラシも捕食する幅広い食性で知られます。",
      "appearance": "体長2.4〜3.6 m、体重300〜500 kgほどで、雌は雄よりやや大きいとされます。体は細長く、頭部は爬虫類のように見え、淡灰色の体に暗色の斑点が散ります。",
      "behavior": "ふだんは単独で行動し、海氷の縁や島で休みます。繁殖期には雌雄が一時的な番いをつくると考えられ、海氷上で出産します。水中では歌のような鳴き声を発することが知られています。",
      "foraging": "オキアミ、魚、ペンギン、他のアザラシの仔などを食べる、幅広い捕食者です。潜水はふだん100 m以浅ですが、300 m前後に達することもあります。",
      "conservation": "IUCNでは低懸念（LC）とされています。海氷の変化や漁業との競合が長期的な懸念です。",
      "facts": [
        "名前の「ヒョウ」は斑点模様に由来します。",
        "歯の形を活かしてオキアミを濾し取るように食べることがあります。",
        "水中で歌のような声を出すことが知られています。"
      ]
    }
  },
  "weddell-seal": {
    "zh-Hant": {
      "overview": "威德爾海豹（Leptonychotes weddellii）屬於海豹科威德爾海豹屬，分布於南極沿岸的固定冰區。牠們是分布最南的繁殖哺乳動物，全年多半留在南極，不進行長距離遷移。牠們以能維持冰面呼吸孔與複雜的水下鳴唱聞名。",
      "appearance": "成體通常長 2.5–3.5 公尺、重 400–600 公斤，雌性略大於雄性。身體肥胖，頭部相對小，體色為深灰帶有淺色斑塊。腹部較淺，體表常有刮痕。",
      "behavior": "牠們在繁殖季形成鬆散的群體，雄性會在水下以鳴唱爭取雌性。雌性在固定冰上生產與哺乳約六到七週。牠們會用牙齒刮削冰層，維持呼吸孔敞開。",
      "foraging": "以魚類與頭足類為食，多在固定冰邊緣覓食。一般下潛 100–400 公尺，記錄到可達約 600 公尺。牠們能長時間閉氣，並在冰下定位呼吸孔。",
      "conservation": "目前列為無危（LC），族群估計約數十萬隻。主要威脅包括氣候變遷對固定冰的影響與漁業競爭。",
      "facts": [
        "牠們用牙齒刮削冰層，維持呼吸孔敞開，這是南極海豹中相當特別的行為。",
        "牠們是分布最南的繁殖哺乳動物，全年多半留在南極。",
        "雄性的水下鳴唱複雜而多變，被形容如科幻電影的音效。"
      ]
    },
    "zh-Hans": {
      "overview": "威德尔海豹（Leptonychotes weddellii）是南极大陆沿岸和固定冰区的海豹，属海豹科威德尔海豹属。它是分布最靠南的哺乳动物之一，能在南极冬季的冰下越冬，依靠自己磨出的呼吸孔换气。",
      "appearance": "体长2.5–3.5米，体重400–600千克，雌性略大于雄性。身体粗壮，头部较小，毛色灰褐至深灰，背部和体侧散布浅色斑块，腹部银灰。吻部较短，眼睛相对较大，适合在冰下弱光环境活动。",
      "behavior": "威德尔海豹多独居或结成松散小群，在固定冰上休息、换毛和产仔，雌性在冰面产仔，哺乳期约六到七周。它们用门齿和犬齿反复磨刮冰面，保持呼吸孔开放，并常回到同一孔洞。水下叫声包括哨声、颤音和类似机械的脉冲，是南极冰下声景的重要组成。",
      "foraging": "食谱以鱼类和头足类为主，包括南极鳕鱼等底栖鱼类，偶尔取食磷虾。它们通常下潜100–400米，可至约600米，潜水时间可超过一小时，是鳍足类中潜水能力最强者之一。捕食多在冰下进行，依靠视觉和听觉定位猎物。",
      "conservation": "IUCN列为无危（LC），全球数量估计在数十万头，主要威胁是气候变化导致的固定冰减少和渔业影响。南极条约体系下的保护措施限制了商业捕捞对幼鱼和磷虾资源的压力。",
      "facts": [
        "威德尔海豹用牙齿磨冰维持呼吸孔，这种磨损会缩短牙齿寿命，进而影响个体寿命。",
        "记录到的潜水时间可超过一小时，深度可达约600米。",
        "它是最早在南极冰下被记录到发声的鳍足类之一，叫声种类繁多。"
      ]
    },
    "en": {
      "overview": "The Weddell seal (Leptonychotes weddellii) is a large, ice-loving seal of the Antarctic coast, named after the British sealing captain James Weddell. It lives farther south than any other mammal that breeds on land or ice, and it is one of the best-studied Antarctic seals, thanks to long-term research at McMurdo Sound. It is the only species in the genus Leptonychotes.",
      "appearance": "Adults are 2.5–3.5 m long and weigh 400–600 kg, with females larger than males. The body is plump and the head is relatively small, with large eyes and a short muzzle. The coat is dark grey to brownish above, lighter and mottled below, and many adults carry scars from fights and from the ice.",
      "behavior": "Weddell seals are non-migratory and remain near the fast ice year-round, maintaining breathing holes by sawing at the ice with their teeth. Females give birth to a single pup on the ice in spring and nurse it for about six weeks. They are highly vocal underwater, producing trills, chirps and whistles, and they can live about 20–30 years.",
      "foraging": "They feed on fish and squid, hunting beneath the ice and in the open water beyond it. Most dives are 100–400 m, though they can reach about 600 m and have been recorded staying submerged for over an hour. Their large eyes and sensitive whiskers help them find prey in the dim light under the ice.",
      "conservation": "The Weddell seal is assessed as Least Concern (LC), with a large circumpolar population estimated in the hundreds of thousands. It faces few direct threats, though climate change and the expansion of commercial krill fishing could affect its habitat and prey.",
      "facts": [
        "It breeds farther south than any other mammal.",
        "Weddell seals keep their breathing holes open by rasping the ice with their teeth, a behaviour that wears the teeth down over a lifetime.",
        "A Weddell seal has been recorded diving to around 600 m and staying submerged for over an hour."
      ]
    },
    "ja": {
      "overview": "アザラシ科の一種で、南極大陸の沿岸と定着氷に分布します。氷に穴を開けて呼吸を確保する行動と、南極で最も南まで分布する哺乳類として知られます。",
      "appearance": "体長2.5〜3.5 m、体重400〜600 kgほどで、雌は雄よりやや大きいとされます。体は太く、灰色から褐色の体に暗色の斑や傷跡が多く見られます。",
      "behavior": "定着氷の割れ目や呼吸穴の近くに集まり、冬から春にかけて出産と育仔を行います。繁殖期以外も氷の下で過ごすことが多く、単独か小さな群れで行動します。水中では複雑な鳴き声を発します。",
      "foraging": "魚類やイカを食べ、氷の下の比較的深い水域まで潜ります。潜水はふだん100〜400 mで、600 m前後に達することもあり、数十分に及ぶ潜水を行うことがあります。",
      "conservation": "IUCNでは低懸念（LC）とされています。現時点で大きな脅威は少ないものの、海氷の変化や観光・調査活動の影響が注視されています。",
      "facts": [
        "歯で氷を削り、呼吸穴を開けて維持します。",
        "南極大陸で最も南まで分布する哺乳類とされます。",
        "数十分に及ぶ潜水を行うことがあります。"
      ]
    }
  },
  "crabeater-seal": {
    "zh-Hant": {
      "overview": "食蟹海豹（Lobodon carcinophaga）屬於海豹科食蟹海豹屬，分布於南極浮冰區，是南極數量最多的海豹。牠們的名字來自早期觀察，實際上幾乎完全以磷蝦為食。牠們可能是全球數量最多的野生哺乳動物之一。",
      "appearance": "成體通常長 2.2–2.6 公尺、重 200–300 公斤，雌性略大於雄性。體色銀白至淺褐，身上有深色斑點，臉部與四肢顏色較深。牠們的臼齒具有複雜的裂片，形成篩狀結構。",
      "behavior": "牠們多半成小群或分散於浮冰上，較少形成密集群體。雌性在浮冰上生產，哺乳期約兩到三週，是鰭足類中較短者。牠們會隨浮冰的消長移動，分布範圍廣大。",
      "foraging": "幾乎完全以磷蝦為食，利用特化的牙齒過濾海水中的磷蝦。多在 100 公尺以內覓食，記錄到可達約 400 公尺。牠們常在浮冰邊緣與磷蝦密集處活動。",
      "conservation": "目前列為無危（LC），族群數量龐大。主要威脅包括南極磷蝦漁業的競爭與氣候變遷對海冰的影響。",
      "facts": [
        "牠們幾乎不吃蟹，名稱來自早期觀察者的誤解。",
        "臼齒的裂片形成篩狀結構，能過濾海水中的磷蝦。",
        "牠們可能是全球數量最多的野生哺乳動物之一。"
      ]
    },
    "zh-Hans": {
      "overview": "食蟹海豹（Lobodon carcinophaga）是南极浮冰区数量最多的海豹，属海豹科食蟹海豹属。它的名字来自早期观察者的误解，实际上它的食物几乎全部是南极磷虾。",
      "appearance": "体长2.2–2.6米，体重200–300千克，雌性略大于雄性。毛色从银白到深褐不等，夏季换毛后偏白，体侧常有豹海豹留下的锯齿状伤疤。上下颌的臼齿具有复杂的分叶结构，闭口时形成细密的筛网。",
      "behavior": "食蟹海豹常在浮冰上结成大小不等的群体，繁殖期雌性在冰上产仔，哺乳期约四周。它们随浮冰的季节变化移动，冬季向北扩散，夏季回到较高的纬度。群体中个体间较少直接互动，但会共享浮冰和觅食水域。",
      "foraging": "食谱几乎完全由南极磷虾组成，取食时张口吸入海水，再用特化的牙齿把磷虾滤出。它们多在100米以浅的水层觅食，可下潜至约400米，常跟随磷虾的昼夜垂直迁移在夜间到表层捕食。这种滤食方式使它们能够高效利用南极海域最丰富的食物资源。",
      "conservation": "IUCN列为无危（LC），全球数量估计在数百万头以上，可能是数量最多的海豹。主要关注点是南极磷虾渔业竞争和海冰变化对其食物资源的影响。",
      "facts": [
        "食蟹海豹并不吃蟹，它的食物几乎全是南极磷虾，名字源于早期观察者的误解。",
        "它的臼齿相互咬合形成筛网，可以把磷虾从海水中滤出。",
        "它是世界上数量最多的海豹，估计有数百万至千万头。"
      ]
    },
    "en": {
      "overview": "The crabeater seal (Lobodon carcinophaga) is the most abundant seal in the world, inhabiting the pack ice around Antarctica. Despite its name, it feeds almost entirely on Antarctic krill, and its specialised teeth are among the most unusual of any seal. It is the only species in the genus Lobodon.",
      "appearance": "Adults are 2.2–2.6 m long and weigh 200–300 kg, with a slender body and a long, narrow head. The coat is pale grey to almost white in summer, becoming browner in winter, and many animals bear long, parallel scars from leopard seal attacks. The teeth are elaborately cusped and interlock to form a sieve for straining krill.",
      "behavior": "Crabeater seals are usually solitary or found in small groups, though they can gather in large numbers where ice and krill are concentrated. Females give birth to a single pup on the ice in spring, and the pup is nursed for only a few weeks. They are nomadic and follow the retreating and advancing pack ice, and they can live 20–40 years.",
      "foraging": "They feed almost entirely on Antarctic krill, which they strain from the water with their interlocking teeth. Most dives are shallower than 100 m, often at night when krill rise toward the surface, though dives to about 400 m have been recorded. They are a key link between krill and larger predators such as leopard seals and orcas.",
      "conservation": "The crabeater seal is assessed as Least Concern (LC), with a population estimated in the millions and possibly the largest of any seal. Its future is tied to the health of the Antarctic krill fishery and to the stability of the pack ice, both of which are affected by climate change and fishing pressure.",
      "facts": [
        "Despite its name, it does not eat crabs; krill makes up the overwhelming majority of its diet.",
        "Its multi-cusped teeth interlock like a sieve, allowing it to filter krill from the water.",
        "It may be the most numerous wild carnivore on Earth, with estimates of several million to over ten million animals."
      ]
    },
    "ja": {
      "overview": "アザラシ科の一種で、南極の海氷域に広く分布します。名前とは裏腹にカニは食べず、オキアミを主食とする特殊な歯を持つアザラシです。",
      "appearance": "体長2.2〜2.6 m、体重200〜300 kgほどで、淡い灰褐色の体を持ちます。成獣には体側や首に傷跡が多く、これは捕食者や同種との関わりを物語ります。",
      "behavior": "海氷の上で単独か小さな群れで休み、氷の割れ目や縁を移動します。出産は春の海氷上で行われ、仔は白い綿毛で生まれます。南極の海氷域を季節的に回遊します。",
      "foraging": "主食は南極オキアミで、ほかの餌はほとんど利用しません。歯の間に水を濾し取るようにしてオキアミを捕らえ、潜水はふだん100 m以浅ですが、400 m前後に達することもあります。",
      "conservation": "IUCNでは低懸念（LC）とされています。個体数は非常に多く、海氷の減少と漁業との競合が長期的な懸念です。",
      "facts": [
        "名前の「カニクイ」に反して、カニはほとんど食べません。",
        "最も個体数の多いアザラシとされ、数百万頭規模と推定されています。",
        "歯の形がオキアミを濾し取るのに適しています。"
      ]
    }
  },
  "ross-seal": {
    "zh-Hant": {
      "overview": "羅斯海豹（Ommatophoca rossii）屬於海豹科羅斯海豹屬，分布於南極浮冰區，是四種南極海豹中最罕見、研究最少的一種。牠們以巨大的眼睛與極短的吻部聞名。由於棲息於偏遠的浮冰區，族群數量至今難以估算。",
      "appearance": "成體通常長 1.7–2.1 公尺、重 130–200 公斤，雌性略大於雄性。身體粗壯，頭部小，眼睛極大，吻部非常短。背部深褐至近黑，腹部淺色，頸部常有條紋。",
      "behavior": "牠們多半獨居，分散於浮冰上，較少被人目擊。雌性在浮冰上生產與哺乳，但繁殖細節研究有限。牠們會發出響亮且多變的水下叫聲，被形容為如同電子合成的音調。",
      "foraging": "以頭足類與魚類為食，多在深水覓食。一般下潛 100–300 公尺，記錄到可達約 800 公尺。牠們的大眼睛可能有助於在昏暗的深水或極夜環境中捕獵。",
      "conservation": "目前列為無危（LC），但族群規模與趨勢仍不清楚。主要潛在威脅包括氣候變遷與漁業競爭。",
      "facts": [
        "牠們是四種南極海豹中最罕見、研究最少的一種。",
        "巨大的眼睛可能有助於在昏暗的深水或極夜中捕獵。",
        "牠們的叫聲響亮而多變，常被形容為類似電子合成的音調。"
      ]
    },
    "zh-Hans": {
      "overview": "罗斯海豹（Ommatophoca rossii）是南极浮冰区最罕见、研究最少的海豹，属海豹科罗斯海豹属。它栖息在难以到达的南极浮冰带，多数知识来自少数目击和卫星追踪记录。",
      "appearance": "体长1.7–2.1米，体重130–200千克，雌性略大于雄性。身体短粗，颈部很粗，头部相对较小，眼睛大而突出，毛色背部深褐、腹部银灰。它的颈部粗壮，头部可向后缩起，叫声响亮，在小型海豹中较为特殊。",
      "behavior": "罗斯海豹多独居，栖息于南极浮冰密集的海域，繁殖期在冰上活动，雌性在冰面产仔。它们会发出类似警笛的响亮叫声，可能用于个体间远距离联系。由于观测机会少，其繁殖周期和社会行为的细节仍不清楚。",
      "foraging": "食谱以头足类和鱼类为主，猎物多分布在较深水域。它们通常下潜100–300米，可至约800米，在小型海豹中属于潜水较深的一种。捕食多在冰下进行，具体策略尚缺乏直接观察。",
      "conservation": "IUCN列为无危（LC），但种群规模和趋势数据很少，主要潜在威胁是海冰变化和渔业对猎物的影响。由于分布偏远，保护状况评估存在较大不确定性。",
      "facts": [
        "罗斯海豹是南极海豹中目击记录最少的一种，许多个体终年生活在难以进入的浮冰区。",
        "它的眼睛相对头部比例很大，适合在深水弱光环境中捕食。",
        "它会发出类似警笛的叫声，是南极冰下声景中辨识度很高的声音。"
      ]
    },
    "en": {
      "overview": "The Ross seal (Ommatophoca rossii) is the smallest, least abundant and least studied of the four seals that breed on the Antarctic pack ice. It is the only species in the genus Ommatophoca and is named after the British explorer James Clark Ross. It is rarely seen, and much of what is known comes from a relatively small number of dedicated surveys.",
      "appearance": "Adults are 1.7–2.1 m long and weigh 130–200 kg, with a short, thick neck and a disproportionately large head. The coat is dark brown to greyish above and paler below, often with a dark stripe running down the throat and chest. The eyes are remarkably large, and the muzzle is very short, giving the face a distinctive, blunt profile.",
      "behavior": "Ross seals are solitary and spend much of their time on the pack ice, where they are thought to moult and pup. Females give birth to a single pup on the ice, probably in November or December, and little is known about how long the pup is nursed. Males produce loud, siren-like songs that can carry long distances, and the seals can live about 20 years.",
      "foraging": "They feed mainly on squid, along with fish and other invertebrates, hunting in the deep water beneath the pack ice. Most dives are 100–300 m, though they can reach about 800 m. Their large eyes are thought to help them find prey in dim light, and they may forage at night.",
      "conservation": "The Ross seal is assessed as Least Concern (LC), though its remote habitat and low numbers make it difficult to monitor. Climate change and the loss of pack ice are the main potential threats, and its dependence on squid may make it sensitive to changes in the Southern Ocean food web.",
      "facts": [
        "It is the least studied and least numerous of the Antarctic pack-ice seals.",
        "Its large eyes and short muzzle give it a distinctive face that is unlike that of any other seal.",
        "Males produce loud, siren-like underwater songs during the breeding season."
      ]
    },
    "ja": {
      "overview": "アザラシ科の一種で、南極の海氷域に分布します。他の南極のアザラシに比べて観察例が少なく、生態に不明な点の多い種です。",
      "appearance": "体長1.7〜2.1 m、体重130〜200 kgほどで、南極のアザラシとしては小型です。首が太く吻が短い一方で目が大きく見えるのが特徴で、体は暗褐色です。",
      "behavior": "ふだんは単独で海氷上に伏せて過ごし、外敵が近づくと口を大きく開けて音を出すことがあります。繁殖や出産の詳細はまだよくわかっておらず、海氷上で仔が見られることから氷上で繁殖すると考えられています。水中では特徴的な鳴き声を発します。",
      "foraging": "イカや魚を食べ、海氷の下の深い水域まで潜ります。潜水はふだん100〜300 mで、800 m前後に達する記録もあります。",
      "conservation": "IUCNでは低懸念（LC）とされています。海氷の変化が長期的な懸念ですが、個体数や生態の調査は十分ではありません。",
      "facts": [
        "南極のアザラシの中では最も観察例が少ない種の一つです。",
        "800 m前後まで潜る記録があります。",
        "水中で特徴的な鳴き声を発することが知られています。"
      ]
    }
  }
};

  function libraryArticle(sp) {
    const entry = LIBRARY[sp.id];
    const stored = entry && (entry[state.lang] || entry['zh-Hant']);
    if (stored) return stored;
    const info = spInfo(sp);
    return {
      overview: [info.blurb, info.region].filter(Boolean).join(' '),
      appearance: `${spName(sp)}（${sp.scientific}）成年體長 ${sp.length}，體重 ${sp.weight}。`,
      behavior: info.fact || '',
      foraging: [info.diet ? `${t('detail.stat.diet')}：${info.diet}` : '', info.dive ? `${t('detail.stat.dive')}：${info.dive}` : ''].filter(Boolean).join(' '),
      conservation: `IUCN：${sp.iucn} ${statusLabel(sp.iucn)}。`,
      facts: [info.fact].filter(Boolean)
    };
  }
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
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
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
  const LOCALES = {
    'zh-Hant': '繁體中文',
    'zh-Hans': '简体中文',
    'en': 'English',
    'ja': '日本語'
  };
  const LOCALE_ORDER = ['zh-Hant', 'zh-Hans', 'en', 'ja'];

  function detectLang() {
    const nav = String(navigator.language || '').toLowerCase();
    if (nav.indexOf('zh') === 0) {
      if (/hans|cn|sg|my/.test(nav)) return 'zh-Hans';
      return 'zh-Hant';
    }
    if (nav.indexOf('ja') === 0) return 'ja';
    if (nav.indexOf('en') === 0) return 'en';
    return 'zh-Hant';
  }

  const I18N = {
    'zh-Hant': {
      'app.title': 'SEALO · 小海豹基地',
      'brand.sub': '小海豹基地',
      'brand.aria': 'SEALO 小海豹基地首頁',
      'brand.petname': '麻糬',
      'live': '海豹在線',
      'sound.on': '音效開',
      'sound.off': '音效關',
      'sound.aria.on': '切換音效（目前開啟）',
      'sound.aria.off': '切換音效（目前關閉）',
      'desktop.mode': '桌寵模式',
      'desktop.aria': '進入桌寵模式',
      'about.aria': '關於 SEALO 與資料來源',
      'about.close': '關閉',
      'lang.aria': '切換語言',
      'canvas.aria': '一隻可以互動的立體海豹，坐在漂浮的冰塊上',
      'fallback.note': '你的瀏覽器沒有開啟 WebGL，先讓 2D 海豹陪你玩。',
      'fallback.loading': '3D 海豹睡著了，先請 2D 海豹出場。',
      'badge.rt3d': '即時 3D',
      'badge.2d': '2D 模式',
      'loading.text': '正在把海豹捏胖一點…',
      'hint.desktop': '點一下摸摸 · 拖曳旋轉 · 滾輪遠近',
      'hint.mobile': '點一下摸摸 · 上下滑動看圖鑑',
      'exit.desktop': '← 離開桌寵模式',
      'vitals.aria': '麻糬的狀態',
      'vital.mood': '心情',
      'vital.full': '飽足',
      'vital.energy': '活力',
      'actions.aria': '和海豹互動',
      'action.pet': '摸摸',
      'action.pet.sub': '摸摸頭',
      'action.feed': '餵小魚',
      'action.feed.sub': '補充飽足',
      'action.play': '丟雪球',
      'action.play.sub': '一起玩耍',
      'action.dance': '轉圈圈',
      'action.dance.sub': '開心一下',
      'action.belly': '拍肚皮',
      'action.belly.sub': '咕嘟咕嘟',
      'action.follow': '跟隨手指',
      'follow.on': '已開啟',
      'follow.off': '已關閉',
      'expr.label': '表情',
      'expr.aria': '切換表情',
      'expr.neutral': '淡定',
      'expr.happy': '開心',
      'expr.sleepy': '想睡',
      'expr.surprised': '驚喜',
      'expr.wink': '眨眼',
      'expr.grumpy': '不開心',
      'expr.blush': '害羞',
      'library.entry': '海豹圖書館',
      'library.entry.sub': '20 篇自然史文章',
      'library.title': '海豹圖書館',
      'library.sub': '20 種海豹科動物的詳細自然史',
      'library.close': '關閉圖書館',
      'library.search': '搜尋名稱或學名…',
      'library.index': '館藏索引',
      'library.read': '已讀',
      'library.prev': '← 上一種',
      'library.next': '下一種 →',
      'library.pet': '在冰上遇見牠',
      'library.empty': '找不到符合的海豹。',
      'library.section.overview': '物種概覽',
      'library.section.appearance': '外形與辨識',
      'library.section.behavior': '行為與繁殖',
      'library.section.foraging': '食性與覓食',
      'library.section.conservation': '保育與威脅',
      'library.section.facts': '冷知識',
      'library.readingTime': '閱讀時間約 {n} 分鐘',
      'library.source': '分類依 SMM 2025；保育狀態依 IUCN Red List。',
      'library.articleCount': '20 篇文章',
      'dex.aria': '世界海豹圖鑑',
      'dex.title': '世界海豹圖鑑',
      'dex.sub': '海豹科 20 種 · 19 現生 + 1 已滅絕 · SMM 2025',
      'dex.progress.title': '已遇見的海豹',
      'filter.aria': '依棲地篩選',
      'filter.all': '全部',
      'filter.arctic': '北極',
      'filter.antarctic': '南極',
      'filter.temperate': '溫帶',
      'filter.tropical': '熱帶',
      'filter.extinct': '已滅絕',
      'detail.stat.region': '分佈',
      'detail.stat.length': '體長',
      'detail.stat.weight': '體重',
      'detail.stat.diet': '食性',
      'detail.stat.dive': '潛水',
      'detail.stat.life': '壽命',
      'detail.fact': 'SEAL FACT',
      'detail.pet': '摸摸 {name}',
      'detail.random': '隨機海豹',
      'extinct.note': '已滅絕 · 只餘標本',
      'extinct.label': '紀念牠',
      'dex.empty': '這個棲地暫時沒有海豹，換個篩選看看吧。',
      'found.aria': '已遇見',
      'footer.line1': '用即時光線步進（SDF）捏出的一體成形海豹 · 沒有任何外部圖片或音檔',
      'footer.meta': '分類依 Society for Marine Mammalogy 2025 · 保育狀態依 IUCN Red List',
      'noscript': '請開啟 JavaScript，麻糬才能從冰上爬起來。',
      'toast.newfriend': '遇見新朋友：{name}！',
      'toast.all20': '全部 20 種海豹都遇見了！你得到一枚海豹博士徽章 🏅',
      'toast.desktop': '按 Esc 或右上角按鈕離開桌寵模式',
      'about.title': '一隻一體成形的胖海豹',
      'about.lede': '麻糬不是預錄動畫，也不是拼接的 3D 模型。牠是用 signed distance field（SDF）即時捏出來的一體成形小海豹：身體、頭、鳍與尾巴以平滑融合連接，所以怎麼動都不會有接縫或破洞。',
      'about.how.title': '怎麼玩',
      'about.how.li1': '點擊海豹：摸摸牠，會眨眼、愛心爆擊。',
      'about.how.li2': '拖曳舞台：旋轉 3D 視角；滾輪可拉近拉遠。',
      'about.how.li3': '餵小魚、丟雪球、轉圈圈、拍肚皮：各有不同反應與音效。',
      'about.how.li4': '下方可切換表情；右側圖鑑切換全世界 20 種海豹科動物。',
      'about.how.li5': '桌寵模式：把整頁變成一個跟著你互動的海豹視窗。',
      'about.know.title': '小知識',
      'about.know.li1': '本作收錄海豹科（Phocidae）2025 年 7 月最新分類的 20 種，其中加勒比僧海豹已滅絕。',
      'about.know.li2': '塞馬環斑海豹於 2025 年升格為獨立物種 Pusa saimensis；拉多加環斑海豹仍是亞種，因此不另立一種。',
      'about.know.li3': '音效全部由 Web Audio 即時合成，是可愛的「撒嬌聲」，不是真實海豹錄音。',
      'about.know.li4': '保育狀態為 IUCN Red List 2025 年 10 月資料，可能隨最新評估變動。',
      'about.sources': '資料來源'
    },
    'zh-Hans': {
      'app.title': 'SEALO · 小海豹基地',
      'brand.sub': '小海豹基地',
      'brand.aria': 'SEALO 小海豹基地首页',
      'brand.petname': '麻薯',
      'live': '海豹在线',
      'sound.on': '音效开',
      'sound.off': '音效关',
      'sound.aria.on': '切换音效（目前开启）',
      'sound.aria.off': '切换音效（目前关闭）',
      'desktop.mode': '桌宠模式',
      'desktop.aria': '进入桌宠模式',
      'about.aria': '关于 SEALO 与资料来源',
      'about.close': '关闭',
      'lang.aria': '切换语言',
      'canvas.aria': '一只可以互动的立体海豹，坐在漂浮的冰块上',
      'fallback.note': '你的浏览器没有开启 WebGL，先让 2D 海豹陪你玩。',
      'fallback.loading': '3D 海豹睡着了，先请 2D 海豹出场。',
      'badge.rt3d': '实时 3D',
      'badge.2d': '2D 模式',
      'loading.text': '正在把海豹捏胖一点…',
      'hint.desktop': '点一下摸摸 · 拖拽旋转 · 滚轮远近',
      'hint.mobile': '点一下摸摸 · 上下滑动看图鉴',
      'exit.desktop': '← 离开桌宠模式',
      'vitals.aria': '麻薯的状态',
      'vital.mood': '心情',
      'vital.full': '饱足',
      'vital.energy': '活力',
      'actions.aria': '和海豹互动',
      'action.pet': '摸摸',
      'action.pet.sub': '摸摸头',
      'action.feed': '喂小鱼',
      'action.feed.sub': '补充饱足',
      'action.play': '丢雪球',
      'action.play.sub': '一起玩耍',
      'action.dance': '转圈圈',
      'action.dance.sub': '开心一下',
      'action.belly': '拍肚皮',
      'action.belly.sub': '咕嘟咕嘟',
      'action.follow': '跟随手指',
      'follow.on': '已开启',
      'follow.off': '已关闭',
      'expr.label': '表情',
      'expr.aria': '切换表情',
      'expr.neutral': '淡定',
      'expr.happy': '开心',
      'expr.sleepy': '想睡',
      'expr.surprised': '惊喜',
      'expr.wink': '眨眼',
      'expr.grumpy': '不开心',
      'expr.blush': '害羞',
      'library.entry': '海豹图书馆',
      'library.entry.sub': '20 篇自然史文章',
      'library.title': '海豹图书馆',
      'library.sub': '20 种海豹科动物的详细自然史',
      'library.close': '关闭图书馆',
      'library.search': '搜索名称或学名…',
      'library.index': '馆藏索引',
      'library.read': '已读',
      'library.prev': '← 上一种',
      'library.next': '下一种 →',
      'library.pet': '在冰上遇见它',
      'library.empty': '找不到符合的海豹。',
      'library.section.overview': '物种概览',
      'library.section.appearance': '外形与辨识',
      'library.section.behavior': '行为与繁殖',
      'library.section.foraging': '食性与觅食',
      'library.section.conservation': '保育与威胁',
      'library.section.facts': '冷知识',
      'library.readingTime': '阅读时间约 {n} 分钟',
      'library.source': '分类依 SMM 2025；保育状态依 IUCN Red List。',
      'library.articleCount': '20 篇文章',
      'dex.aria': '世界海豹图鉴',
      'dex.title': '世界海豹图鉴',
      'dex.sub': '海豹科 20 种 · 19 现存 + 1 已灭绝 · SMM 2025',
      'dex.progress.title': '已遇见的海豹',
      'filter.aria': '依栖息地筛选',
      'filter.all': '全部',
      'filter.arctic': '北极',
      'filter.antarctic': '南极',
      'filter.temperate': '温带',
      'filter.tropical': '热带',
      'filter.extinct': '已灭绝',
      'detail.stat.region': '分布',
      'detail.stat.length': '体长',
      'detail.stat.weight': '体重',
      'detail.stat.diet': '食性',
      'detail.stat.dive': '潜水',
      'detail.stat.life': '寿命',
      'detail.fact': 'SEAL FACT',
      'detail.pet': '摸摸 {name}',
      'detail.random': '随机海豹',
      'extinct.note': '已灭绝 · 仅余标本',
      'extinct.label': '纪念它',
      'dex.empty': '这个栖息地暂时没有海豹，换个筛选看看吧。',
      'found.aria': '已遇见',
      'footer.line1': '用即时光线步进（SDF）捏出的一体成形海豹 · 没有任何外部图片或音档',
      'footer.meta': '分类依 Society for Marine Mammalogy 2025 · 保育状态依 IUCN Red List',
      'noscript': '请开启 JavaScript，麻薯才能从冰上爬起来。',
      'toast.newfriend': '遇见新朋友：{name}！',
      'toast.all20': '全部 20 种海豹都遇见了！你得到一枚海豹博士徽章 🏅',
      'toast.desktop': '按 Esc 或右上角按钮离开桌宠模式',
      'about.title': '一只一体成形的胖海豹',
      'about.lede': '麻薯不是预录动画，也不是拼接的 3D 模型。它是用 signed distance field（SDF）实时捏出来的一体成形小海豹：身体、头、鳍与尾巴以平滑融合连接，所以怎么动都不会有接缝或破洞。',
      'about.how.title': '怎么玩',
      'about.how.li1': '点击海豹：摸摸它，会眨眼、爱心爆击。',
      'about.how.li2': '拖拽舞台：旋转 3D 视角；滚轮可拉近拉远。',
      'about.how.li3': '喂小鱼、丢雪球、转圈圈、拍肚皮：各有不同反应与音效。',
      'about.how.li4': '下方可切换表情；右侧图鉴切换全世界 20 种海豹科动物。',
      'about.how.li5': '桌宠模式：把整页变成一个跟着你互动的海豹窗口。',
      'about.know.title': '小知识',
      'about.know.li1': '本作收录海豹科（Phocidae）2025 年 7 月最新分类的 20 种，其中加勒比僧海豹已灭绝。',
      'about.know.li2': '塞马环斑海豹于 2025 年升格为独立物种 Pusa saimensis；拉多加环斑海豹仍是亚种，因此不另立一种。',
      'about.know.li3': '音效全部由 Web Audio 实时合成，是可爱的「撒娇声」，不是真实海豹录音。',
      'about.know.li4': '保育状态为 IUCN Red List 2025 年 10 月资料，可能随最新评估变动。',
      'about.sources': '资料来源'
    },
    'en': {
      'app.title': 'SEALO · Seal Sanctuary',
      'brand.sub': 'Seal Sanctuary',
      'brand.aria': 'SEALO home',
      'brand.petname': 'Mochi',
      'live': 'Seal online',
      'sound.on': 'Sound on',
      'sound.off': 'Sound off',
      'sound.aria.on': 'Toggle sound (currently on)',
      'sound.aria.off': 'Toggle sound (currently off)',
      'desktop.mode': 'Desktop pet',
      'desktop.aria': 'Enter desktop pet mode',
      'about.aria': 'About SEALO and sources',
      'about.close': 'Close',
      'lang.aria': 'Switch language',
      'canvas.aria': 'An interactive 3D seal sitting on a floating ice floe',
      'fallback.note': 'WebGL is not enabled, so a 2D seal will keep you company.',
      'fallback.loading': 'The 3D seal is asleep — here comes the 2D seal.',
      'badge.rt3d': 'Real-time 3D',
      'badge.2d': '2D mode',
      'loading.text': 'Puffing up the seal…',
      'hint.desktop': 'Click to pet · drag to rotate · scroll to zoom',
      'hint.mobile': 'Tap to pet · swipe to see the encyclopedia',
      'exit.desktop': '← Leave desktop pet',
      'vitals.aria': 'Mochi status',
      'vital.mood': 'Mood',
      'vital.full': 'Fullness',
      'vital.energy': 'Energy',
      'actions.aria': 'Interact with the seal',
      'action.pet': 'Pet',
      'action.pet.sub': 'Pat head',
      'action.feed': 'Feed fish',
      'action.feed.sub': 'Fill up',
      'action.play': 'Snowball',
      'action.play.sub': 'Play',
      'action.dance': 'Spin',
      'action.dance.sub': 'Cheer up',
      'action.belly': 'Belly pat',
      'action.belly.sub': 'Pat pat',
      'action.follow': 'Follow finger',
      'follow.on': 'On',
      'follow.off': 'Off',
      'expr.label': 'Expression',
      'expr.aria': 'Choose expression',
      'expr.neutral': 'Calm',
      'expr.happy': 'Happy',
      'expr.sleepy': 'Sleepy',
      'expr.surprised': 'Surprised',
      'expr.wink': 'Wink',
      'expr.grumpy': 'Grumpy',
      'expr.blush': 'Shy',
      'library.entry': 'Seal Library',
      'library.entry.sub': '20 natural-history articles',
      'library.title': 'Seal Library',
      'library.sub': 'Detailed natural histories of all 20 true seals',
      'library.close': 'Close library',
      'library.search': 'Search name or scientific name…',
      'library.index': 'Index',
      'library.read': 'Read',
      'library.prev': '← Previous',
      'library.next': 'Next →',
      'library.pet': 'Meet it on the ice',
      'library.empty': 'No seals match that search.',
      'library.section.overview': 'Overview',
      'library.section.appearance': 'Appearance & identification',
      'library.section.behavior': 'Behavior & breeding',
      'library.section.foraging': 'Foraging & diving',
      'library.section.conservation': 'Conservation',
      'library.section.facts': 'Did you know',
      'library.readingTime': 'About {n} min read',
      'library.source': 'Taxonomy: SMM 2025; status: IUCN Red List.',
      'library.articleCount': '20 articles',
      'dex.aria': 'World seal encyclopedia',
      'dex.title': 'World Seal Dex',
      'dex.sub': '20 true seals · 19 extant + 1 extinct · SMM 2025',
      'dex.progress.title': 'Seals met',
      'filter.aria': 'Filter by habitat',
      'filter.all': 'All',
      'filter.arctic': 'Arctic',
      'filter.antarctic': 'Antarctic',
      'filter.temperate': 'Temperate',
      'filter.tropical': 'Tropical',
      'filter.extinct': 'Extinct',
      'detail.stat.region': 'Range',
      'detail.stat.length': 'Length',
      'detail.stat.weight': 'Weight',
      'detail.stat.diet': 'Diet',
      'detail.stat.dive': 'Diving',
      'detail.stat.life': 'Lifespan',
      'detail.fact': 'SEAL FACT',
      'detail.pet': 'Pet {name}',
      'detail.random': 'Random seal',
      'extinct.note': 'Extinct · known only from specimens',
      'extinct.label': 'Remember',
      'dex.empty': 'No seals in this habitat — try another filter.',
      'found.aria': 'Met',
      'footer.line1': 'A one-piece seal sculpted live with signed distance fields · no external images or audio',
      'footer.meta': 'Taxonomy: Society for Marine Mammalogy 2025 · Status: IUCN Red List',
      'noscript': 'Enable JavaScript so Mochi can climb off the ice.',
      'toast.newfriend': 'You met a new friend: {name}!',
      'toast.all20': 'You met all 20 seals! Here is your Seal Doctor badge 🏅',
      'toast.desktop': 'Press Esc or the top-right button to leave desktop pet mode',
      'about.title': 'A plump one-piece seal',
      'about.lede': 'Mochi is not a pre-rendered animation or a stitched 3D model. It is sculpted live from signed distance fields (SDF): the body, head, flippers and tail are smoothly blended into one seamless shape, so however it moves there are no seams or holes.',
      'about.how.title': 'How to play',
      'about.how.li1': 'Click the seal to pet it — it blinks and bursts with hearts.',
      'about.how.li2': 'Drag the stage to orbit the 3D view; scroll to zoom.',
      'about.how.li3': 'Feed fish, throw snowballs, spin, and pat the belly — each has its own reaction and sound.',
      'about.how.li4': 'Choose an expression below; the encyclopedia on the right switches between all 20 true seals.',
      'about.how.li5': 'Desktop-pet mode turns the whole page into an interactive seal window.',
      'about.know.title': 'Good to know',
      'about.know.li1': 'It covers all 20 Phocidae species in the July 2025 taxonomy; the Caribbean monk seal is extinct.',
      'about.know.li2': 'The Saimaa ringed seal was elevated to a full species (Pusa saimensis) in 2025; the Ladoga ringed seal remains a subspecies.',
      'about.know.li3': 'All sounds are synthesized live with Web Audio — cute coos, not real seal recordings.',
      'about.know.li4': 'Conservation status follows the IUCN Red List (October 2025) and may change with new assessments.',
      'about.sources': 'Sources'
    },
    'ja': {
      'app.title': 'SEALO · アザラシベース',
      'brand.sub': 'アザラシベース',
      'brand.aria': 'SEALO ホーム',
      'brand.petname': 'もち',
      'live': 'アザラシ オンライン',
      'sound.on': 'サウンド オン',
      'sound.off': 'サウンド オフ',
      'sound.aria.on': 'サウンド切り替え（現在オン）',
      'sound.aria.off': 'サウンド切り替え（現在オフ）',
      'desktop.mode': 'デスクトップペット',
      'desktop.aria': 'デスクトップペットモードへ',
      'about.aria': 'SEALO と出典について',
      'about.close': '閉じる',
      'lang.aria': '言語を切り替え',
      'canvas.aria': '浮かぶ氷の上に座る、ふれあえる立体アザラシ',
      'fallback.note': 'WebGL が無効のため、2D のアザラシがお相手します。',
      'fallback.loading': '3D アザラシはお休み中。2D のアザラシに交代します。',
      'badge.rt3d': 'リアルタイム3D',
      'badge.2d': '2D モード',
      'loading.text': 'アザラシをぷっくりさせています…',
      'hint.desktop': 'クリックでなでる・ドラッグで回転・ホイールで拡大',
      'hint.mobile': 'タップでなでる・スワイプで図鑑へ',
      'exit.desktop': '← デスクトップペット終了',
      'vitals.aria': 'もちの状態',
      'vital.mood': 'ごきげん',
      'vital.full': '満腹',
      'vital.energy': '元気',
      'actions.aria': 'アザラシと遊ぶ',
      'action.pet': 'なでる',
      'action.pet.sub': '頭をなでる',
      'action.feed': '魚をあげる',
      'action.feed.sub': '満腹に',
      'action.play': '雪玉を投げる',
      'action.play.sub': '一緒に遊ぶ',
      'action.dance': 'くるくる',
      'action.dance.sub': 'ごきげんに',
      'action.belly': 'おなかポン',
      'action.belly.sub': 'ポンポン',
      'action.follow': '指を追う',
      'follow.on': 'オン',
      'follow.off': 'オフ',
      'expr.label': '表情',
      'expr.aria': '表情を選ぶ',
      'expr.neutral': 'ふつう',
      'expr.happy': 'にこにこ',
      'expr.sleepy': 'ねむい',
      'expr.surprised': 'びっくり',
      'expr.wink': 'ウインク',
      'expr.grumpy': 'ぷんぷん',
      'expr.blush': 'てれ',
      'library.entry': 'アザラシ図書館',
      'library.entry.sub': '自然史 20 編',
      'library.title': 'アザラシ図書館',
      'library.sub': 'アザラシ科 20 種の詳しい自然史',
      'library.close': '図書館を閉じる',
      'library.search': '名前や学名で検索…',
      'library.index': '収蔵索引',
      'library.read': '既読',
      'library.prev': '← 前の種',
      'library.next': '次の種 →',
      'library.pet': '氷の上で会う',
      'library.empty': '該当するアザラシが見つかりません。',
      'library.section.overview': '概要',
      'library.section.appearance': '外見と見分け方',
      'library.section.behavior': '行動と繁殖',
      'library.section.foraging': '食性と採食',
      'library.section.conservation': '保全と脅威',
      'library.section.facts': '豆知識',
      'library.readingTime': '読了目安 約 {n} 分',
      'library.source': '分類: SMM 2025、保全状況: IUCN Red List。',
      'library.articleCount': '全 20 編',
      'dex.aria': '世界アザラシ図鑑',
      'dex.title': '世界アザラシ図鑑',
      'dex.sub': 'アザラシ科 20 種 · 現生 19 + 絶滅 1 · SMM 2025',
      'dex.progress.title': '出会ったアザラシ',
      'filter.aria': '生息地で絞り込む',
      'filter.all': 'すべて',
      'filter.arctic': '北極',
      'filter.antarctic': '南極',
      'filter.temperate': '温帯',
      'filter.tropical': '熱帯',
      'filter.extinct': '絶滅',
      'detail.stat.region': '分布',
      'detail.stat.length': '体長',
      'detail.stat.weight': '体重',
      'detail.stat.diet': '食べもの',
      'detail.stat.dive': '潜水',
      'detail.stat.life': '寿命',
      'detail.fact': 'SEAL FACT',
      'detail.pet': '{name}をなでる',
      'detail.random': 'ランダム',
      'extinct.note': '絶滅 · 標本のみ',
      'extinct.label': 'しのぶ',
      'dex.empty': 'この生息地にアザラシはいません。絞り込みを変えてみて。',
      'found.aria': '出会い済み',
      'footer.line1': '符号付き距離場（SDF）でリアルタイムに造形した一体型アザラシ · 外部画像・音源なし',
      'footer.meta': '分類: Society for Marine Mammalogy 2025 · 保全状況: IUCN Red List',
      'noscript': 'JavaScript を有効にすると、もちが氷から起き上がります。',
      'toast.newfriend': '新しい友だちに出会った：{name}！',
      'toast.all20': '20 種すべてのアザラシに出会った！アザラシ博士バッジ 🏅',
      'toast.desktop': 'Esc か右上のボタンでデスクトップペットを終了',
      'about.title': '一体成形のぷっくりアザラシ',
      'about.lede': 'もちは録画アニメでも、部品を貼り合わせた 3D モデルでもありません。符号付き距離場（SDF）でリアルタイムに形作られた一体型のアザラシで、胴体・頭・ヒレ・尾はなめらかにつながっているため、どう動いても継ぎ目や穴ができません。',
      'about.how.title': '遊び方',
      'about.how.li1': 'アザラシをクリックするとなでられ、まばたきしてハートが飛びます。',
      'about.how.li2': 'ステージをドラッグして 3D 視点を回転、ホイールで拡大縮小できます。',
      'about.how.li3': '魚をあげる・雪玉・くるくる・おなかポンは、それぞれ違う反応と音があります。',
      'about.how.li4': '下で表情を選べ、右の図鑑で世界のアザラシ科 20 種を切り替えられます。',
      'about.how.li5': 'デスクトップペットモードでは、ページ全体がふれあえるアザラシ画面になります。',
      'about.know.title': '豆知識',
      'about.know.li1': '2025 年 7 月の最新分類によるアザラシ科（Phocidae）20 種を収録。カリブモンクアザラシは絶滅しています。',
      'about.know.li2': 'サイマーアザラシは 2025 年に独立種 Pusa saimensis に昇格。ラドガアザラシは亜種のため別種にしません。',
      'about.know.li3': '音はすべて Web Audio で合成した「甘え声」で、実際のアザラシの録音ではありません。',
      'about.know.li4': '保全状況は IUCN Red List（2025 年 10 月）に基づき、最新の評価で変わることがあります。',
      'about.sources': '出典'
    }
  };

  const LINES = {
    'zh-Hant': {
      pet: ['咕嚕咕嚕～再多摸一下。', '舒服到眼睛都瞇起來了。', '今天的麻糬，是幸福口味。', '再摸下去會變成海豹麻糬喔。', '你的手好溫暖，像曬過太陽的冰。', '啵！收到一個摸摸補給。'],
      feed: ['是小魚！啊——', '一口吞！飽足感 +100。', '這條魚有海的味道。', '謝謝招待，尾巴都開心了。', '再來一條也不是不行。'],
      play: ['雪球！接住——', '嘿咻！這是我的滑冰時間。', '冰冰的，好好玩。', '再丟一顆，我還要！', '看我的海豹式翻滾。'],
      dance: ['轉～圈～圈～', '海豹圓舞曲，預備——起！', '一圈、兩圈，頭有點暈。', '掌聲在哪裡？'],
      belly: ['咕嘟咕嘟～肚子最舒服了。', '拍肚皮！再多拍幾下。', '胖肚肚發出蓬蓬聲。', '這是海豹界的頂級享受。'],
      switch: ['嗨！我現在是{name}。', '換裝完成，{name}限定版麻糬。', '你看，我的{name}花紋好看嗎？', '從冰原來的{name}，向你報到。'],
      followOn: '我會跟著你的手指看喔。',
      followOff: '好，我先專心當一顆海豹麻糬。',
      soundOn: '音效回來啦，啵！',
      desktop: '桌寵模式啟動！我會在這裡陪你。',
      hello: '嗨！我是麻糬。今天想被摸幾下？',
      all20: '今天有 20 種海豹來拜訪，冰塊快擠不下啦。'
    },
    'zh-Hans': {
      pet: ['咕噜咕噜～再多摸一下。', '舒服到眼睛都眯起来了。', '今天的麻薯，是幸福口味。', '再摸下去会变成海豹麻薯喔。', '你的手好温暖，像晒过太阳的冰。', '啵！收到一个摸摸补给。'],
      feed: ['是小鱼！啊——', '一口吞！饱足感 +100。', '这条鱼有海的味道。', '谢谢招待，尾巴都开心了。', '再来一条也不是不行。'],
      play: ['雪球！接住——', '嘿咻！这是我的滑冰时间。', '冰冰的，好好玩。', '再丢一颗，我还要！', '看我的海豹式翻滚。'],
      dance: ['转～圈～圈～', '海豹圆舞曲，预备——起！', '一圈、两圈，头有点晕。', '掌声在哪里？'],
      belly: ['咕嘟咕嘟～肚子最舒服了。', '拍肚皮！再多拍几下。', '胖肚肚发出蓬蓬声。', '这是海豹界的顶级享受。'],
      switch: ['嗨！我现在是{name}。', '换装完成，{name}限定版麻薯。', '你看，我的{name}花纹好看吗？', '从冰原来的{name}，向你报到。'],
      followOn: '我会跟着你的手指看喔。',
      followOff: '好，我先专心当一颗海豹麻薯。',
      soundOn: '音效回来啦，啵！',
      desktop: '桌宠模式启动！我会在这里陪你。',
      hello: '嗨！我是麻薯。今天想被摸几下？',
      all20: '今天有 20 种海豹来拜访，冰块快挤不下啦。'
    },
    'en': {
      pet: ['Purr purr — a little more, please.', 'That feels so good my eyes are closing.', 'Mochi is happiness-flavoured today.', 'Keep it up and I will become seal mochi.', 'Your hand is warm, like sun on ice.', 'Pop! One head-pat received.'],
      feed: ['A fish! Ahh—', 'One gulp! Fullness +100.', 'This fish tastes like the sea.', 'Thank you — even my tail is happy.', 'I would not say no to one more.'],
      play: ['Snowball! Catch—', 'Hup! It is skating time.', 'So cold, so fun.', 'Throw another one, I want more!', 'Watch my seal-style roll.'],
      dance: ['Spin-n-n-n!', 'The seal waltz — and, begin!', 'One, two — I am a little dizzy.', 'Where is my applause?'],
      belly: ['Rub-a-dub — belly is the best.', 'Belly pats! A few more, please.', 'My round tummy goes thump-thump.', 'This is peak seal luxury.'],
      switch: ['Hi! I am a {name} now.', 'Transformed — {name} edition Mochi.', 'How do you like my {name} markings?', 'A {name} reporting in from the ice.'],
      followOn: 'I will keep an eye on your finger.',
      followOff: 'Okay, I will just be a calm seal mochi.',
      soundOn: 'Sound is back — pop!',
      desktop: 'Desktop pet on! I will stay with you.',
      hello: 'Hi! I am Mochi. Would you pet me?',
      all20: 'Twenty seals came to visit today — the ice is nearly full!'
    },
    'ja': {
      pet: ['ぐるぐる～もっとなでて。', '気持ちよくて目が細くなっちゃう。', '今日のもちは幸せ味です。', 'このままだとアザラシ餅になっちゃうよ。', 'あなたの手、日向の氷みたいにあったかい。', 'ぽん！なでなで 1 回分もらった。'],
      feed: ['お魚だ！あーん——', 'ひと口！満腹度 +100。', 'この魚、海の味がする。', 'ごちそうさま。しっぽまで喜んでる。', 'もう 1 匹だって悪くないかも。'],
      play: ['雪玉！キャッチ——', 'えいっ！スケートの時間です。', 'つめたくて、たのしい。', 'もう 1 個投げて！もっと！', '見て、アザラシ流ころころ。'],
      dance: ['くる～くる～', 'アザラシのワルツ、はじめ！', '1 周、2 周、ちょっと目が回る。', '拍手はどこかな？'],
      belly: ['ぽんぽん～おなかが一番きもちいい。', 'おなかポン！もっとして。', 'ぷにぷにのおなかがポンポン鳴る。', 'これぞアザラシ界の最高のぜいたく。'],
      switch: ['やあ！今は{name}だよ。', '変身完了、{name}限定のもちです。', '私の{name}模様、どうかな？', '氷原から来た{name}、ただいま到着。'],
      followOn: 'あなたの指を目で追うね。',
      followOff: 'うん、まずはおとなしくアザラシ餅になるね。',
      soundOn: '音が戻ったよ、ぽん！',
      desktop: 'デスクトップペット起動！ここにいるよ。',
      hello: 'やあ！もちだよ。なでてくれる？',
      all20: '今日は 20 種のアザラシが遊びに来た。氷がもう満員！'
    }
  };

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
    if (Array.isArray(value)) return value;
    return value ? [value] : [];
  }

  function spName(sp) {
    return (sp.names && sp.names[state.lang]) || (sp.names && sp.names.en) || sp.en || sp.zh || '';
  }

  function spEn(sp) {
    return (sp.names && sp.names.en) || sp.en || '';
  }

  function spInfo(sp) {
    return (sp.info && sp.info[state.lang]) || (sp.info && sp.info['zh-Hant']) || {};
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.title = t('app.title');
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
  const STORAGE_KEY = 'sealo.pet.v1';
  const DEFAULT_STATE = {
    speciesId: 'harbor-seal',
    sound: true,
    follow: true,
    expression: 'happy',
    lang: detectLang(),
    collected: ['harbor-seal'],
    libraryRead: [],
    libraryLast: null,
    stats: { mood: 82, full: 64, energy: 88 }
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredCloneSafe(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      const merged = structuredCloneSafe(DEFAULT_STATE);
      if (parsed && typeof parsed === 'object') {
        if (SPECIES_BY_ID.has(parsed.speciesId)) merged.speciesId = parsed.speciesId;
        if (typeof parsed.sound === 'boolean') merged.sound = parsed.sound;
        if (typeof parsed.follow === 'boolean') merged.follow = parsed.follow;
        if (['neutral', 'happy', 'sleepy', 'surprised', 'wink', 'grumpy', 'blush'].includes(parsed.expression)) merged.expression = parsed.expression;
        if (LOCALES[parsed.lang]) merged.lang = parsed.lang;
        if (Array.isArray(parsed.collected)) {
          merged.collected = [...new Set(parsed.collected.filter((id) => SPECIES_BY_ID.has(id)))];
        }
        if (Array.isArray(parsed.libraryRead)) {
          merged.libraryRead = [...new Set(parsed.libraryRead.filter((id) => SPECIES_BY_ID.has(id)))];
        }
        if (SPECIES_BY_ID.has(parsed.libraryLast)) merged.libraryLast = parsed.libraryLast;
        if (parsed.stats && typeof parsed.stats === 'object') {
          ['mood', 'full', 'energy'].forEach((key) => {
            const n = Number(parsed.stats[key]);
            if (Number.isFinite(n)) merged.stats[key] = clamp(n, 0, 100);
          });
        }
      }
      if (!merged.collected.includes(merged.speciesId)) merged.collected.push(merged.speciesId);
      return merged;
    } catch (err) {
      return structuredCloneSafe(DEFAULT_STATE);
    }
  }

  function structuredCloneSafe(value) {
    return JSON.parse(JSON.stringify(value));
  }

  const state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      /* Private mode / blocked storage is fine. */
    }
  }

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
    snowField: $('#snowField'),
    bubbleField: $('#bubbleField'),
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
    lastPet: 0,
    lastFeed: 0,
    lastPlay: 0,
    lastDance: 0,
    lastBelly: 0,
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
  const EXPRESSION_ORDER = ['neutral', 'happy', 'sleepy', 'surprised', 'wink', 'grumpy', 'blush'];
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
    const fur = sp.bodyHex;
    const belly = sp.bellyHex;
    return `<svg viewBox="0 0 40 34" aria-hidden="true" focusable="false">
      <ellipse cx="18.5" cy="22.4" rx="14" ry="8.3" fill="${fur}"/>
      <ellipse cx="18.5" cy="25.2" rx="9.2" ry="4.7" fill="${belly}" opacity=".9"/>
      <path d="M5.7 20.8C2 20 0 22.8 1.1 25.1c.8 1.8 2.7 2.1 4.1.9l3.5-3.1" fill="${fur}"/>
      <path d="M12.3 27.4c2.3 1.5 5.1 1.7 7.7 1" fill="none" stroke="${belly}" stroke-width="1.5" stroke-linecap="round" opacity=".85"/>
      <circle cx="29.2" cy="14.1" r="7.7" fill="${fur}"/>
      <ellipse cx="29.2" cy="17.5" rx="4.6" ry="3.2" fill="${belly}" opacity=".9"/>
      <circle cx="27.1" cy="12.9" r="1.15" fill="#1b2b2d"/>
      <circle cx="31.8" cy="12.9" r="1.15" fill="#1b2b2d"/>
      <ellipse cx="29.4" cy="16.2" rx="1.35" ry=".9" fill="#343233"/>
      <path d="M28.4 17.2c.5.5 1.2.5 1.7 0" fill="none" stroke="#5b4b43" stroke-width=".7" stroke-linecap="round"/>
    </svg>`;
  }

  function renderSpeciesGrid() {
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
        <div class="detail-stat"><span>${t('detail.stat.dive')}</span><b title="${info.dive || ''}">${info.dive || ''}</b></div>
        <div class="detail-stat"><span>${t('detail.stat.life')}</span><b title="${info.life || ''}">${info.life || ''}</b></div>
      </div>
      <p class="detail-fact"><b>${t('detail.fact')}</b><br>${info.fact || ''}</p>
      <div class="detail-actions">
        <button class="detail-btn" type="button" data-detail-action="pet">${label}</button>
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
    state.expression = key;
    saveState();
    syncExpressionUI();
    audio.play('select');
  }

  function setLanguage(code) {
    if (!LOCALES[code]) return;
    state.lang = code;
    saveState();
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
    if (window.innerWidth <= 720 || (window.matchMedia && window.matchMedia('(pointer: coarse)').matches)) {
      dom.stageHint.textContent = t('hint.mobile');
    } else {
      dom.stageHint.textContent = t('hint.desktop');
    }
    if (dom.libraryDialog && dom.libraryDialog.open) {
      renderLibraryArticle(libraryCurrentId || state.libraryLast || SPECIES[0].id);
    }
    audio.play('select');
  }

  /* ---------------------------------------------------------
     7b. Seal Library
     --------------------------------------------------------- */
  function getLibraryList() {
    const q = libraryQuery.trim().toLowerCase();
    if (!q) return SPECIES;
    return SPECIES.filter((sp) => {
      const names = sp.names ? Object.values(sp.names) : [];
      return [sp.scientific, spEn(sp), ...names].some((value) => String(value || '').toLowerCase().includes(q));
    });
  }

  function estimateReadTime(article) {
    const text = [article.overview, article.appearance, article.behavior, article.foraging, article.conservation, ...(article.facts || [])]
      .filter(Boolean).join(' ');
    const cjk = state.lang === 'zh-Hant' || state.lang === 'zh-Hans' || state.lang === 'ja';
    if (cjk) return Math.max(1, Math.ceil(text.replace(/\s/g, '').length / 350));
    return Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 200));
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
    updateLibraryNav();
    window.requestAnimationFrame(() => {
      const active = dom.libList.querySelector('.library-item.active');
      if (active) active.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
  }

  function renderLibraryArticle(id) {
    const sp = SPECIES_BY_ID.get(id);
    if (!sp || !dom.libArticle) return;
    libraryCurrentId = id;
    state.libraryLast = id;
    if (!state.libraryRead.includes(id)) {
      state.libraryRead.push(id);
      saveState();
    }
    const article = libraryArticle(sp);
    const info = spInfo(sp);
    const st = statusInfo(sp.iucn);
    const idx = SPECIES.findIndex((s) => s.id === id) + 1;
    const readTime = estimateReadTime(article);
    const facts = (article.facts || []).filter(Boolean);
    const section = (key, text) => text
      ? `<section class="lib-section"><h4>${t('library.section.' + key)}</h4><p>${text}</p></section>`
      : '';
    const meta = [
      [t('detail.stat.region'), info.region],
      [t('detail.stat.length'), sp.length],
      [t('detail.stat.weight'), sp.weight],
      [t('detail.stat.diet'), info.diet],
      [t('detail.stat.dive'), info.dive],
      [t('detail.stat.life'), info.life]
    ].map(([label, value]) => `<div class="lib-meta"><span>${label}</span><b>${value || '—'}</b></div>`).join('');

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
              <span class="lib-read-time">${t('library.readingTime').replace('{n}', readTime)}</span>
            </div>
          </div>
        </header>

        <div class="lib-meta-grid">${meta}</div>

        ${section('overview', article.overview)}
        ${section('appearance', article.appearance)}
        ${section('behavior', article.behavior)}
        ${section('foraging', article.foraging)}
        ${section('conservation', article.conservation)}
        ${facts.length ? `<section class="lib-section lib-facts"><h4>${t('library.section.facts')}</h4><ul>${facts.map((f) => `<li>${f}</li>`).join('')}</ul></section>` : ''}

        <div class="lib-article-actions">
          <button class="detail-btn" type="button" data-lib-pet="${sp.id}">${t('library.pet')}</button>
          <span class="lib-source">${t('library.source')}</span>
        </div>
      </div>`;

    dom.libArticle.scrollTop = 0;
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
    if (dom.libraryClose) dom.libraryClose.focus();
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
    dom.petName.textContent = sp.extinct ? `${t('brand.petname')} · ${t('extinct.label')}` : t('brand.petname');
    dom.zeroClipBadge.textContent = sp.extinct ? t('extinct.label') : t('badge.rt3d');
  }

  function updateProgress() {
    const found = state.collected.length;
    dom.foundCount.textContent = String(found);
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
    speechTimer = window.setTimeout(() => dom.speech.classList.add('hidden'), hold);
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
    if (instant) {
      visual.current = structuredCloneSafe(target);
    }
  }

  function selectSpecies(id, options = {}) {
    const sp = SPECIES_BY_ID.get(id);
    if (!sp) return;
    const changed = state.speciesId !== id;
    state.speciesId = id;
    const name = spName(sp);
    if (!state.collected.includes(id)) {
      state.collected.push(id);
      showToast(fmt('toast.newfriend', { name }), 2600);
      audio.play('sparkle');
      spawnSparkles(12, true);
    }
    saveState();
    applySpeciesVisual(sp, false);
    renderSpeciesGrid();
    renderDetail();
    updateNameplate();
    updateProgress();
    if (changed && !options.silent) {
      audio.play('select');
      spawnPoof();
      const line = pick(lines('switch')).replace('{name}', name);
      say(line);
      if (state.collected.length === SPECIES.length) {
        window.setTimeout(() => showToast(t('toast.all20'), 4200), 500);
      }
    }
    if (options.say) say(options.say);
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
    state.stats[key] = clamp(before + amount, 0, 100);
    updateVitals();
    saveState();
    const delta = Math.round(state.stats[key] - before);
    if (delta > 0 && showFloat) {
      floatPlus(`${label} +${delta}`);
    }
  }

  function petSeal() {
    const now = performance.now();
    if (now - motion.lastPet < 180) return;
    motion.lastPet = now;
    motion.petPulse = 1;
    motion.wave = Math.max(motion.wave, 0.55);
    motion.mouth = Math.max(motion.mouth, 0.65);
    motion.bounceStart = now;
    motion.squash = 0.06;
    audio.play('pet');
    spawnHearts(rand(3, 6));
    spawnSparkles(5);
    addStat('mood', 7, t('vital.mood'));
    addStat('energy', 2, t('vital.energy'), false);
    say(pick(lines('pet')));
  }

  function feedSeal() {
    const now = performance.now();
    if (now - motion.lastFeed < 800) return;
    motion.lastFeed = now;
    spawnFish();
  }

  function playSeal() {
    const now = performance.now();
    if (now - motion.lastPlay < 1000) return;
    motion.lastPlay = now;
    audio.play('play');
    spawnSnowball();
  }

  function danceSeal() {
    const now = performance.now();
    if (now - motion.lastDance < 1500) return;
    motion.lastDance = now;
    motion.danceStart = now;
    motion.excite = 1;
    motion.wave = 1;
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
    motion.bellyPatStart = now;
    motion.bounceStart = now;
    motion.squash = 0.05;
    motion.excite = Math.max(motion.excite, 0.7);
    audio.play('pat');
    spawnPats();
    spawnHearts(2);
    addStat('mood', 7, t('vital.mood'));
    addStat('energy', 1, t('vital.energy'), false);
    say(pick(lines('belly')));
  }

  function toggleFollow() {
    state.follow = !state.follow;
    if (!state.follow) {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    }
    syncFollowUI();
    saveState();
    audio.play('select');
    say(state.follow ? lines('followOn')[0] : lines('followOff')[0]);
  }

  function toggleSound() {
    state.sound = !state.sound;
    syncSoundUI();
    saveState();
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
    const a = anchorPoint();
    const baseX = a.x;
    const baseY = a.y + a.h * 0.17;
    for (let i = 0; i < 4; i += 1) {
      const el = document.createElement('span');
      el.className = 'fx-pat';
      el.innerHTML = PAW_SVG;
      el.style.left = `${baseX + rand(-46, 46)}px`;
      el.style.top = `${baseY + rand(-10, 12)}px`;
      el.style.setProperty('--pat-delay', `${i * 0.09}s`);
      dom.fx.appendChild(el);
      window.setTimeout(() => el.remove(), 1500);
    }
  }

  const FISH_SVG = `<svg viewBox="0 0 90 52" role="img" aria-label="小魚">
    <path d="M68 25c-8-12-22-17-38-12-8 2-14 7-17 13 3 7 10 12 19 14 15 4 28-2 36-15Z" fill="#ff9a68"/>
    <path d="M69 25c7-5 14-7 17-4 2 3-2 7-6 10 5 5 8 10 5 12-4 2-10-2-16-8Z" fill="#ff7b5c"/>
    <path d="M22 17c-1-8 3-12 9-12-1 5 1 9 5 12Z" fill="#ffc47c"/>
    <path d="M23 34c-4 6-2 11 3 13 1-5 4-8 8-9Z" fill="#ffc47c"/>
    <path d="M31 25c8 6 19 7 29 2-8 11-22 13-31 5Z" fill="#ffd3a4" opacity=".8"/>
    <circle cx="62" cy="21" r="2.6" fill="#343130"/>
    <circle cx="61.2" cy="20.2" r=".9" fill="#fff"/>
    <path d="M54 30c4 1 7 1 10 0" fill="none" stroke="#d95f49" stroke-width="1.4" stroke-linecap="round" opacity=".65"/>
    <circle cx="77" cy="11" r="3.2" fill="none" stroke="#fff" stroke-width="1.4" opacity=".55"/>
    <circle cx="83" cy="5" r="1.8" fill="none" stroke="#fff" stroke-width="1.2" opacity=".4"/>
  </svg>`;

  function spawnFish() {
    const a = anchorPoint();
    const fromLeft = Math.random() > 0.5;
    const fish = document.createElement('div');
    fish.className = 'fx-fish';
    fish.innerHTML = FISH_SVG;
    const startX = fromLeft ? -110 : a.w + 10;
    const startY = a.h * rand(0.14, 0.30);
    fish.style.left = `${startX}px`;
    fish.style.top = `${startY}px`;
    fish.style.transform = `rotate(${fromLeft ? -14 : 14}deg) scale(.72)`;
    dom.fx.appendChild(fish);
    const endX = a.x - (fromLeft ? -10 : 18);
    const endY = a.y + 12;
    const dx = endX - startX;
    const dy = endY - startY;

    if (fish.animate) {
      const animation = fish.animate([
        { transform: `translate(0, 0) rotate(${fromLeft ? -14 : 14}deg) scale(.72)`, opacity: 0, offset: 0 },
        { transform: `translate(${dx * 0.18}px, ${dy * 0.45 - 42}px) rotate(${fromLeft ? 4 : -4}deg) scale(.88)`, opacity: 1, offset: 0.24 },
        { transform: `translate(${dx * 0.64}px, ${dy * 0.7 - 14}px) rotate(${fromLeft ? -8 : 8}deg) scale(1)`, opacity: 1, offset: 0.7 },
        { transform: `translate(${dx}px, ${dy}px) rotate(8deg) scale(.18)`, opacity: 0, offset: 1 }
      ], {
        duration: 820,
        easing: 'cubic-bezier(.36,.02,.26,1)'
      });
      animation.onfinish = () => {
        fish.remove();
        fishCaught();
      };
      animation.oncancel = () => fish.remove();
    } else {
      window.setTimeout(() => {
        fish.remove();
        fishCaught();
      }, 820);
    }
  }

  function fishCaught() {
    motion.mouth = 1;
    motion.excite = Math.max(motion.excite, 0.9);
    motion.wave = Math.max(motion.wave, 0.55);
    motion.bounceStart = performance.now();
    audio.play('nom');
    spawnHearts(3);
    addStat('full', 16, t('vital.full'));
    addStat('mood', 3, t('vital.mood'), false);
    say(pick(lines('feed')));
    const a = anchorPoint();
    const pile = document.createElement('span');
    pile.className = 'fx-snowpile';
    pile.style.left = `${a.x - 40}px`;
    pile.style.top = `${a.y + 45}px`;
    dom.fx.appendChild(pile);
    window.setTimeout(() => pile.remove(), 1000);
  }

  function spawnSnowball() {
    const a = anchorPoint();
    const ball = document.createElement('span');
    ball.className = 'fx-snowball';
    const startX = a.w * 0.14;
    const startY = a.h * 0.76;
    const endX = a.x + 30;
    const endY = a.y + 25;
    ball.style.left = `${startX}px`;
    ball.style.top = `${startY}px`;
    dom.fx.appendChild(ball);
    const dx = endX - startX;
    const dy = endY - startY;

    if (ball.animate) {
      const anim = ball.animate([
        { transform: 'translate(0,0) scale(.7) rotate(0deg)', opacity: 0, offset: 0 },
        { transform: `translate(${dx * 0.45}px, ${dy * 0.5 - 90}px) scale(.95) rotate(140deg)`, opacity: 1, offset: 0.55 },
        { transform: `translate(${dx}px, ${dy}px) scale(.82) rotate(280deg)`, opacity: 1, offset: 1 }
      ], {
        duration: 650,
        easing: 'cubic-bezier(.22,.8,.36,1)'
      });
      anim.onfinish = () => {
        ball.remove();
        snowballHit();
      };
      anim.oncancel = () => ball.remove();
    } else {
      window.setTimeout(() => {
        ball.remove();
        snowballHit();
      }, 650);
    }
  }

  function snowballHit() {
    motion.wave = 1;
    motion.excite = 1;
    motion.bounceStart = performance.now();
    motion.squash = 0.08;
    audio.play('splash');
    spawnSparkles(12);
    spawnHearts(2);
    addStat('energy', 6, t('vital.energy'));
    addStat('mood', 5, t('vital.mood'), false);
    say(pick(lines('play')));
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
    const stars = [];
    for (let i = 0; i < 20; i += 1) {
      stars.push(`<span class="stage-star" style="left:${rand(6, 94)}%;top:${rand(4, 80)}%;animation-delay:${rand(-4, 0)}s"></span>`);
    }
    dom.stageStars.innerHTML = stars.join('');

    const snow = [];
    for (let i = 0; i < 30; i += 1) {
      snow.push(`<span class="snow-dot" style="left:${rand(2, 98)}%;--snow-size:${rand(2.5, 7)}px;--snow-duration:${rand(9, 18)}s;--snow-delay:${rand(-18, 0)}s;--snow-drift:${rand(-40, 50)}px"></span>`);
    }
    dom.snowField.innerHTML = snow.join('');

    const bubbles = [];
    for (let i = 0; i < 11; i += 1) {
      bubbles.push(`<span class="bubble" style="left:${rand(4, 96)}%;--bubble-size:${rand(5, 16)}px;--bubble-duration:${rand(11, 22)}s;--bubble-delay:${rand(-20, 0)}s"></span>`);
    }
    dom.bubbleField.innerHTML = bubbles.join('');
  }

  /* ---------------------------------------------------------
     12. WebGL renderer
     --------------------------------------------------------- */
  const VERTEX_SHADER = `
    attribute vec2 aPosition;
    void main() {
      gl_Position = vec4(aPosition, 0.0, 1.0);
    }
  `;

  const FRAGMENT_SHADER = `
    precision highp float;

    uniform vec2 uRes;
    uniform float uTime;
    uniform vec2 uPointer;
    uniform vec2 uOrbit;
    uniform float uZoom;
    uniform float uPet;
    uniform float uExcite;
    uniform float uWave;
    uniform float uSpinC;
    uniform float uSpinS;
    uniform float uBounce;
    uniform float uSquash;
    uniform float uEyeOpen;
    uniform float uMouth;
    uniform float uFollow;
    uniform vec3 uFur;
    uniform vec3 uBelly;
    uniform vec3 uAccent;
    uniform int uPattern;
    uniform float uGirth;
    uniform float uSnout;
    uniform float uEye;
    uniform float uWhisker;
    uniform float uTrunk;
    uniform float uHood;
    uniform float uFaceDark;
    uniform float uSmile;
    uniform float uBlushAmt;
    uniform float uBrowAngry;
    uniform float uBrowRaise;
    uniform float uWink;
    uniform float uRockC;
    uniform float uRockS;
    uniform float uBreath;
    uniform float uHeadYC;
    uniform float uHeadYS;
    uniform float uHeadZC;
    uniform float uHeadZS;
    uniform float uHeadBob;
    uniform float uTailC;
    uniform float uTailS;
    uniform float uWaveC;
    uniform float uWaveS;
    uniform float uWaveC2;
    uniform float uWaveS2;

    const float PI = 3.14159265359;
    const vec3 HEAD_PIVOT = vec3(0.0, 0.74, 0.42);

    /* -------- little helpers -------- */
    vec2 rot2(vec2 v, float c, float s) {
      return vec2(c * v.x + s * v.y, -s * v.x + c * v.y);
    }

    float smin(float a, float b, float k) {
      float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
      return mix(b, a, h) - k * h * (1.0 - h);
    }

    float sdEllipsoid(vec3 p, vec3 r) {
      float k0 = length(p / r);
      float k1 = length(p / (r * r));
      return k0 * (k0 - 1.0) / max(k1, 0.00001);
    }

    float sdCapsule(vec3 p, vec3 a, vec3 b, float r) {
      vec3 pa = p - a;
      vec3 ba = b - a;
      float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.00001), 0.0, 1.0);
      return length(pa - ba * h) - r;
    }

    float sdRoundBox(vec3 p, vec3 b, float r) {
      vec3 q = abs(p) - b + r;
      return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
    }

    float segDist2(vec2 p, vec2 a, vec2 b) {
      vec2 pa = p - a;
      vec2 ba = b - a;
      float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.00001), 0.0, 1.0);
      return length(pa - ba * h);
    }

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float vnoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash21(i);
      float b = hash21(i + vec2(1.0, 0.0));
      float c = hash21(i + vec2(0.0, 1.0));
      float d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    float fbm(vec2 p) {
      float s = 0.0;
      float a = 0.5;
      for (int i = 0; i < 4; i++) {
        s += a * vnoise(p);
        p = p * 2.03 + vec2(12.4, 7.2);
        a *= 0.5;
      }
      return s;
    }

    float spots2(vec2 uv, float density, float radius, float cut) {
      vec2 g = floor(uv * density);
      vec2 f = fract(uv * density);
      float m = 0.0;
      for (int j = -1; j <= 1; j++) {
        for (int i = -1; i <= 1; i++) {
          vec2 o = vec2(float(i), float(j));
          float h = hash21(g + o + 1.7);
          if (h > cut) {
            vec2 c = o + vec2(hash21(g + o + 4.1), hash21(g + o + 9.3));
            float d = length(f - c);
            m = max(m, 1.0 - smoothstep(radius, radius + 0.085, d));
          }
        }
      }
      return m;
    }

    float rings2(vec2 uv, float density, float cut) {
      vec2 g = floor(uv * density);
      vec2 f = fract(uv * density);
      float m = 0.0;
      for (int j = -1; j <= 1; j++) {
        for (int i = -1; i <= 1; i++) {
          vec2 o = vec2(float(i), float(j));
          float h = hash21(g + o + 7.1);
          if (h > cut) {
            vec2 c = o + vec2(hash21(g + o + 2.2), hash21(g + o + 5.7));
            float d = length(f - c);
            float ring = 1.0 - smoothstep(0.010, 0.030, abs(d - 0.19));
            m = max(m, ring);
          }
        }
      }
      return m;
    }

    /* -------- transforms -------- */
    vec3 rootInv(vec3 p) {
      vec3 q = p;
      q.y -= uBounce;
      q.xz = rot2(q.xz, uSpinC, uSpinS);
      q.xz = rot2(q.xz, uRockC, uRockS);
      q.y = 0.08 + (q.y - 0.08) / max(0.72, 1.0 - uSquash);
      q.xz /= (1.0 + 0.35 * uSquash);
      return q;
    }

    vec3 headInv(vec3 p) {
      vec3 q = p - HEAD_PIVOT - vec3(0.0, uHeadBob, 0.0);
      q.xz = rot2(q.xz, uHeadYC, uHeadYS);
      q.xy = rot2(q.xy, uHeadZC, uHeadZS);
      return q + HEAD_PIVOT;
    }

    float whiskerSet(vec3 p, float side) {
      float tipX = (0.30 + 0.09 * uWhisker) * side;
      float d = 1e5;
      d = min(d, sdCapsule(p, vec3(0.095 * side, 0.700, 1.125), vec3(tipX, 0.775, 1.150), 0.0032));
      d = min(d, sdCapsule(p, vec3(0.095 * side, 0.690, 1.130), vec3(tipX * 1.02, 0.705, 1.175), 0.0030));
      d = min(d, sdCapsule(p, vec3(0.095 * side, 0.680, 1.125), vec3(tipX * 0.94, 0.630, 1.155), 0.0028));
      if (uWhisker > 1.2) {
        d = min(d, sdCapsule(p, vec3(0.095 * side, 0.672, 1.115), vec3(tipX * 1.08, 0.570, 1.105), 0.0026));
      }
      return d;
    }

    /* -------- scene -------- */
    vec2 map(vec3 pw) {
      vec3 q = rootInv(pw);
      vec3 hq = headInv(q);

      float dBody = sdEllipsoid(q - vec3(0.0, 0.54, -0.08), vec3(0.52 * uGirth, 0.44 * uBreath, 0.92));
      float dChest = sdEllipsoid(q - vec3(0.0, 0.54, 0.30), vec3(0.46 * uGirth, 0.40 * uBreath, 0.44));
      float dHead = sdEllipsoid(hq - vec3(0.0, 0.81, 0.60), vec3(0.400, 0.380, 0.390));

      float d = smin(dBody, dChest, 0.15);
      d = smin(d, dHead, 0.12);

      float dMuzzle = sdEllipsoid(hq - vec3(0.0, 0.69, 0.97), vec3(0.215, 0.155, 0.215 * uSnout));
      d = smin(d, dMuzzle, 0.065);

      /* front flippers */
      {
        vec3 pivotR = vec3(0.43, 0.45, 0.30);
        vec3 fpR = q - pivotR;
        fpR.xy = rot2(fpR.xy, uWaveC, uWaveS);
        fpR.xz = rot2(fpR.xz, 0.984, 0.181);
        float dFR = sdEllipsoid(fpR - vec3(0.15, -0.075, 0.01), vec3(0.155, 0.050, 0.255));
        d = smin(d, dFR, 0.055);

        vec3 pivotL = vec3(-0.43, 0.45, 0.30);
        vec3 fpL = q - pivotL;
        fpL.xy = rot2(fpL.xy, uWaveC2, uWaveS2);
        fpL.xz = rot2(fpL.xz, 0.984, -0.181);
        float dFL = sdEllipsoid(fpL - vec3(-0.15, -0.075, 0.01), vec3(0.155, 0.050, 0.255));
        d = smin(d, dFL, 0.055);
      }

      /* tail flukes */
      {
        vec3 tp = q - vec3(0.0, 0.40, -1.02);
        tp.xz = rot2(tp.xz, uTailC, uTailS);
        float dTailBase = sdEllipsoid(q - vec3(0.0, 0.42, -0.99), vec3(0.30 * uGirth, 0.075, 0.24));
        d = smin(d, dTailBase, 0.06);
        float dFlukeL = sdEllipsoid(tp - vec3(-0.17, -0.015, -0.17), vec3(0.255, 0.043, 0.30));
        float dFlukeR = sdEllipsoid(tp - vec3(0.17, -0.015, -0.17), vec3(0.255, 0.043, 0.30));
        d = smin(d, smin(dFlukeL, dFlukeR, 0.03), 0.055);
      }

      vec2 res = vec2(d, 0.0);

      /* nose + optional elephant trunk + hood
         The muzzle's forward reach scales with uSnout, so the nose must
         ride on the front of it — otherwise long-snouted species bury it. */
      float muzzleZ = 0.215 * uSnout;
      float noseZ = 0.97 + muzzleZ - 0.026;
      vec3 noseP = hq - vec3(0.0, 0.724, noseZ);
      float dNose = sdEllipsoid(noseP, vec3(0.062, 0.040, 0.036));
      if (uTrunk > 0.01) {
        float trunkR = 0.046 + 0.008 * uTrunk;
        vec3 trA = vec3(0.0, 0.716, 1.158);
        vec3 trB = vec3(0.0, 0.655 - 0.012 * uTrunk, 1.220);
        float dTrunk = sdCapsule(hq, trA, trB, trunkR);
        float dTip = length(hq - vec3(0.0, 0.644 - 0.012 * uTrunk, 1.232)) - (0.050 + 0.006 * uTrunk);
        dTrunk = smin(dTrunk, dTip, 0.012);
        dNose = smin(dNose, dTrunk, 0.020);
      }
      if (uHood > 0.01) {
        float inflate = 0.64 + 0.36 * max(0.0, sin(uTime * 7.0)) * (0.35 + 0.65 * uExcite);
        float dHood = sdEllipsoid(hq - vec3(0.0, 0.792, 1.105), vec3(0.082, 0.076 * inflate + 0.020, 0.080));
        dNose = smin(dNose, dHood, 0.021);
      }
      if (dNose < res.x) res = vec2(dNose, 2.0);

      /* eyes: big glossy beads, with a vertical squash for blinks */
      vec2 eyeShift = vec2(uPointer.x * 0.014, uPointer.y * 0.010) * uFollow;
      float eyeOpenL = max(0.06, uEyeOpen * (1.0 - 0.94 * uWink));
      float eyeOpenR = max(0.06, uEyeOpen);
      vec3 eyeRadL = vec3(0.073 * uEye, 0.079 * uEye * eyeOpenL, 0.058 * uEye);
      vec3 eyeRadR = vec3(0.073 * uEye, 0.079 * uEye * eyeOpenR, 0.058 * uEye);
      vec3 eyeL = hq - vec3(-0.170 + eyeShift.x, 0.855 + eyeShift.y, 0.955);
      vec3 eyeR = hq - vec3(0.170 + eyeShift.x, 0.855 + eyeShift.y, 0.955);
      float dEye = min(sdEllipsoid(eyeL, eyeRadL), sdEllipsoid(eyeR, eyeRadR));
      if (dEye < res.x) res = vec2(dEye, 1.0);

      /* whiskers */
      float dWhisk = min(whiskerSet(hq, -1.0), whiskerSet(hq, 1.0));
      if (dWhisk < res.x) res = vec2(dWhisk, 3.0);

      /* ice floe & snow cap */
      float dIce = sdRoundBox(pw - vec3(0.0, -0.15, 0.0), vec3(1.12, 0.15, 0.94), 0.12);
      float dSnow = sdEllipsoid(pw - vec3(0.0, 0.018, 0.0), vec3(1.04, 0.075, 0.86));
      if (dIce < res.x) res = vec2(dIce, 4.0);
      if (dSnow < res.x) res = vec2(dSnow, 5.0);

      return res;
    }

    vec3 calcNormal(vec3 p) {
      float e = 0.0014;
      vec2 k = vec2(1.0, -1.0);
      return normalize(
        k.xyy * map(p + k.xyy * e).x +
        k.yyx * map(p + k.yyx * e).x +
        k.yxy * map(p + k.yxy * e).x +
        k.xxx * map(p + k.xxx * e).x
      );
    }

    float calcAO(vec3 p, vec3 n) {
      float occ = 0.0;
      float sca = 1.0;
      for (int i = 0; i < 4; i++) {
        float h = 0.018 + 0.115 * float(i) / 3.0;
        float d = map(p + n * h).x;
        occ += (h - d) * sca;
        sca *= 0.70;
      }
      return clamp(1.0 - 2.35 * occ, 0.0, 1.0);
    }

    vec2 trace(vec3 ro, vec3 rd) {
      /* Skip the empty air before the scene with a cheap bounding sphere. */
      vec3 oc = ro - vec3(0.0, 0.45, 0.0);
      float b = dot(oc, rd);
      float c = dot(oc, oc) - 2.45 * 2.45;
      float disc = b * b - c;
      if (disc < 0.0) return vec2(-1.0, 0.0);
      float t = max(0.02, -b - sqrt(disc));
      for (int i = 0; i < 96; i++) {
        vec3 p = ro + rd * t;
        vec2 h = map(p);
        if (h.x < 0.0006 + t * 0.00035) return vec2(t, h.y);
        t += max(h.x * 0.92, 0.002);
        if (t > 6.6) break;
      }
      return vec2(-1.0, 0.0);
    }

    /* -------- patterns -------- */
    float patternMask(vec3 q, vec3 n, float belly) {
      if (uPattern == 0) return 0.0;

      vec3 tw = pow(abs(n), vec3(3.0));
      tw /= max(0.0001, tw.x + tw.y + tw.z);

      if (uPattern == 1) {
        float a = spots2(q.zy, 17.0, 0.075, 0.46);
        float b = spots2(q.xz, 17.0, 0.075, 0.46);
        float c = spots2(q.xy, 17.0, 0.075, 0.46);
        return (a * tw.x + b * tw.y + c * tw.z) * (1.0 - belly * 0.84) * 0.62;
      }
      if (uPattern == 2) {
        float a = spots2(q.zy, 12.0, 0.100, 0.42);
        float b = spots2(q.xz, 12.0, 0.100, 0.42);
        float c = spots2(q.xy, 12.0, 0.100, 0.42);
        return (a * tw.x + b * tw.y + c * tw.z) * (1.0 - belly * 0.84) * 0.72;
      }
      if (uPattern == 3) {
        float a = rings2(q.zy, 14.0, 0.34);
        float b = rings2(q.xz, 14.0, 0.34);
        float c = rings2(q.xy, 14.0, 0.34);
        return (a * tw.x + b * tw.y + c * tw.z) * (1.0 - belly * 0.88) * 0.92;
      }
      if (uPattern == 4) {
        float zz = q.z + 0.055 * sin(q.y * 7.0 + q.x * 4.0);
        float band = max(
          smoothstep(0.085, 0.0, abs(zz - 0.16)),
          smoothstep(0.075, 0.0, abs(zz + 0.34))
        );
        float band2 = smoothstep(0.042, 0.0, abs(zz - 0.64));
        band = max(band, band2 * 0.75);
        return band * (1.0 - belly * 0.9) * 0.78;
      }
      if (uPattern == 5) {
        float width = 0.37 + 0.09 * sin(q.z * 3.4 + 0.7);
        float harp = smoothstep(width, 0.05, abs(q.x));
        harp *= smoothstep(0.95, 0.22, q.z);
        harp *= smoothstep(-1.0, -0.78, q.z);
        harp *= smoothstep(0.34, 0.54, q.y);
        return harp * 0.94;
      }
      if (uPattern == 6) {
        float a = spots2(q.zy + fbm(q.xy * 3.0) * 0.16, 9.2, 0.145, 0.36);
        float b = spots2(q.xz + fbm(q.zy * 3.0) * 0.16, 9.2, 0.145, 0.36);
        return max(a, b) * (1.0 - belly * 0.72) * 0.82;
      }
      if (uPattern == 7) {
        float f = fbm(q.xz * 4.2 + q.y * 2.4);
        return smoothstep(0.50, 0.58, f) * smoothstep(0.30, 0.55, q.y) * (1.0 - belly * 0.8) * 0.70;
      }
      if (uPattern == 8) {
        float f = fbm(q.zy * 8.5) * 0.65 + fbm(q.xz * 18.0) * 0.35;
        return smoothstep(0.48, 0.56, f) * (1.0 - belly * 0.82) * 0.64;
      }
      if (uPattern == 9) {
        float scar = smoothstep(0.024, 0.0, abs(sin(q.z * 14.0 + q.y * 8.0 + fbm(q.xy * 2.0) * 2.0)));
        return scar * smoothstep(0.38, 0.62, q.y) * (1.0 - belly * 0.85) * 0.42;
      }
      return 0.0;
    }

    /* -------- shading -------- */
    vec3 shadeFur(vec3 p, vec3 n, vec3 rd) {
      vec3 q = rootInv(p);
      vec3 hq = headInv(q);

      float bellyBody = smoothstep(0.06, -0.30, q.y - 0.54) * smoothstep(-0.88, 0.30, q.z);
      float bellyHead = smoothstep(0.05, -0.17, hq.y - 0.69) * smoothstep(0.60, 0.96, hq.z);
      float belly = clamp(max(bellyBody, bellyHead * 0.96), 0.0, 1.0);

      vec3 base = mix(uFur, uBelly, belly);
      float pat = patternMask(q, n, belly);
      float headPatternFade = 1.0 - 0.52 * smoothstep(0.60, 0.97, hq.z) * smoothstep(0.52, 0.80, hq.y);
      pat *= headPatternFade;
      base = mix(base, uAccent, pat * 0.88);

      float faceMask = smoothstep(0.60, 0.97, hq.z) * smoothstep(0.50, 0.82, hq.y);
      base = mix(base, uAccent, uFaceDark * faceMask * 0.62);

      /* plushy, slightly uneven fur color */
      float furNoise = fbm(q.xy * 7.0 + q.z * 3.1);
      base *= 0.965 + 0.07 * furNoise;

      /* rosy cheeks */
      float cheeks = 1.0 - smoothstep(0.055, 0.115, length(vec2(abs(hq.x) - 0.255, (hq.y - 0.725) * 1.42)));
      cheeks *= smoothstep(0.74, 0.97, hq.z) * (1.0 - belly * 0.3);
      float cheekStrength = 0.10 + 0.35 * clamp(uBlushAmt, 0.0, 1.0);
      base = mix(base, vec3(1.0, 0.59, 0.55), cheeks * cheekStrength);

      /* the smile / open mouth / little philtrum */
      float front = smoothstep(1.04, 1.14, hq.z);
      float smileCurve = mix(-1.1, 1.45, clamp(uSmile * 0.5 + 0.5, 0.0, 1.0));
      float smile = smoothstep(0.014, 0.0, abs(hq.y - (0.646 + smileCurve * hq.x * hq.x))) * smoothstep(0.100, 0.025, abs(hq.x));
      float open = (1.0 - smoothstep(0.55, 1.0, length((hq.xy - vec2(0.0, 0.642)) / vec2(0.060, 0.040)))) * smoothstep(0.12, 0.35, uMouth);
      float philtrum = smoothstep(0.005, 0.0, abs(hq.x)) * smoothstep(0.640, 0.655, hq.y) * (1.0 - smoothstep(0.680, 0.695, hq.y));
      float mouth = max(max(smile * 0.95, open), philtrum * 0.52) * front * smoothstep(0.775, 0.675, hq.y);
      base = mix(base, vec3(0.135, 0.055, 0.065), mouth * 0.95);

      float tongue = open * smoothstep(0.642, 0.610, hq.y) * 0.35;
      base = mix(base, vec3(0.88, 0.42, 0.43), tongue);

      /* expressive eyebrows */
      float browVisible = step(0.02, abs(uBrowRaise) + uBrowAngry);
      if (browVisible > 0.5) {
        float browBaseY = 0.925 + uBrowRaise * 0.035;
        for (int s = -1; s <= 1; s += 2) {
          float side = float(s);
          float innerY = browBaseY - uBrowAngry * 0.05;
          float outerY = browBaseY + uBrowAngry * 0.05;
          float d = segDist2(hq.xy, vec2(0.30 * side, outerY), vec2(0.065 * side, innerY));
          float brow = (1.0 - smoothstep(0.013, 0.022, d)) * smoothstep(0.85, 1.0, hq.z);
          base = mix(base, vec3(0.12, 0.08, 0.09), brow * 0.75);
        }
      }

      vec3 key = normalize(vec3(-0.48, 0.82, 0.56));
      vec3 fill = normalize(vec3(0.80, 0.18, 0.48));
      float ndl = clamp(dot(n, key), 0.0, 1.0);
      float ndf = clamp(dot(n, fill), 0.0, 1.0);
      float ao = calcAO(p, n);

      vec3 col = base * (0.38 + 0.80 * ndl + 0.12 * ndf);
      col += base * vec3(0.10, 0.16, 0.15) * (1.0 - n.y) * 0.34;
      col *= mix(0.46, 1.0, ao);

      float fres = pow(1.0 - max(dot(n, -rd), 0.0), 2.7);
      col += vec3(0.58, 0.86, 1.0) * fres * 0.21;

      float spec = pow(max(dot(reflect(rd, n), key), 0.0), 26.0) * 0.055;
      col += vec3(1.0, 0.96, 0.86) * spec;

      return col;
    }

    vec3 shadeEye(vec3 p, vec3 n, vec3 rd) {
      vec3 base = vec3(0.032, 0.028, 0.032);
      float spec = pow(max(dot(reflect(rd, n), normalize(vec3(-0.48, 0.82, 0.56))), 0.0), 80.0);
      base += vec3(1.0, 0.93, 0.82) * spec * 1.15;
      float fres = pow(1.0 - max(dot(n, -rd), 0.0), 2.0);
      base += vec3(0.28, 0.38, 0.42) * fres * 0.34;

      /* Painted catchlights: they live on the eye surface, not as floating beads. */
      vec3 hq = headInv(rootInv(p));
      float side = hq.x < 0.0 ? -1.0 : 1.0;
      vec2 es = vec2(uPointer.x * 0.014, uPointer.y * 0.010) * uFollow;
      vec3 gp1 = vec3(0.152 * side + es.x, 0.884 + es.y, 1.012);
      vec3 gp2 = vec3(0.190 * side + es.x, 0.842 + es.y, 1.018);
      float openHere = uEyeOpen * (side < 0.0 ? mix(1.0, 0.06, uWink) : 1.0);
      float open = smoothstep(0.38, 0.62, openHere);
      float g1 = (1.0 - smoothstep(0.008, 0.016, length(hq - gp1))) * open;
      float g2 = (1.0 - smoothstep(0.003, 0.008, length(hq - gp2))) * open;
      base = mix(base, vec3(1.0, 0.995, 0.94), clamp(g1 + g2 * 0.85, 0.0, 1.0));
      return base;
    }

    vec3 shadeDark(vec3 p, vec3 n, vec3 rd, float faceMask) {
      vec3 hq = headInv(rootInv(p));
      float hoodMask = uHood * smoothstep(0.765, 0.820, hq.y) * smoothstep(1.035, 1.095, hq.z);
      vec3 base = mix(vec3(0.095, 0.085, 0.095), vec3(0.20, 0.10, 0.12), faceMask);
      base = mix(base, vec3(0.48, 0.14, 0.17), hoodMask * (0.20 + 0.50 * uExcite));
      float spec = pow(max(dot(reflect(rd, n), normalize(vec3(-0.48, 0.82, 0.56))), 0.0), 42.0);
      base += vec3(1.0, 0.86, 0.74) * spec * 0.55;
      return base;
    }

    vec3 shadeWhisker(vec3 p, vec3 n) {
      float ndl = clamp(dot(n, normalize(vec3(-0.48, 0.82, 0.56))), 0.0, 1.0);
      return vec3(0.95, 0.985, 1.0) * (0.70 + 0.30 * ndl);
    }

    vec3 shadeIce(vec3 p, vec3 n, vec3 rd, float snow) {
      vec3 base = mix(vec3(0.47, 0.77, 0.82), vec3(0.83, 0.96, 0.97), smoothstep(-0.1, 0.12, p.y));
      float n1 = fbm(p.xz * 5.0);
      float n2 = fbm(p.xy * 9.0 + p.zz * 3.0);
      base = mix(base, vec3(0.86, 0.985, 0.99), snow * 0.82);
      base = mix(base, base * vec3(0.90, 0.96, 1.02), n1 * 0.18);

      float crack = smoothstep(0.017, 0.0, abs(sin(p.x * 8.0 + p.z * 3.2 + n2 * 2.2))) * 0.12;
      base = mix(base, vec3(0.35, 0.65, 0.73), crack * (1.0 - snow * 0.6));

      vec3 key = normalize(vec3(-0.48, 0.82, 0.56));
      float ndl = clamp(dot(n, key), 0.0, 1.0);
      vec3 col = base * (0.72 + 0.32 * ndl);

      float contact = exp(-2.8 * length((p.xz - vec2(0.0, -0.05)) * vec2(1.0, 0.82)));
      col *= 1.0 - 0.24 * contact;

      float sparkle = pow(max(0.0, sin(p.x * 31.0) * sin(p.z * 37.0)), 18.0);
      col += vec3(1.0, 1.0, 0.92) * sparkle * 0.55;

      float fres = pow(1.0 - max(dot(n, -rd), 0.0), 3.0);
      col += vec3(0.80, 0.97, 1.0) * fres * 0.20;
      return col;
    }

    void main() {
      vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
      float aspect = uRes.x / max(1.0, uRes.y);
      float fit = clamp(1.0 + max(0.0, 1.08 - aspect) * 1.40, 1.0, 1.46);
      vec3 target = vec3(0.0, 0.58, 0.0);
      float yaw = -0.56 + uOrbit.x + uPointer.x * 0.030 * uFollow;
      float pitch = 0.16 + uOrbit.y + uPointer.y * 0.015 * uFollow;
      float dist = 3.52 * fit / uZoom;

      vec3 ro = target + dist * vec3(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch));
      vec3 ww = normalize(target - ro);
      vec3 uu = normalize(cross(vec3(0.0, 1.0, 0.0), ww));
      vec3 vv = cross(ww, uu);
      vec3 rd = normalize(uv.x * uu + uv.y * vv + 1.75 * ww);

      vec2 hit = trace(ro, rd);
      if (hit.x < 0.0) {
        gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
        return;
      }

      vec3 p = ro + rd * hit.x;
      vec3 n = calcNormal(p);
      vec3 col;

      if (hit.y < 0.5) {
        col = shadeFur(p, n, rd);
      } else if (hit.y < 1.5) {
        col = shadeEye(p, n, rd);
      } else if (hit.y < 2.5) {
        col = shadeDark(p, n, rd, smoothstep(0.78, 1.02, p.z));
      } else if (hit.y < 3.5) {
        col = shadeWhisker(p, n);
      } else if (hit.y < 4.5) {
        col = shadeIce(p, n, rd, 0.0);
      } else if (hit.y < 5.5) {
        col = shadeIce(p, n, rd, 1.0);
      } else {
        col = vec3(1.0, 0.99, 0.94);
      }

      col = pow(clamp(col, 0.0, 1.0), vec3(0.95));
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const glState = {
    gl: null,
    program: null,
    uniforms: {},
    dpr: (() => {
      const coarse = window.innerWidth <= 720 || (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
      return Math.min(window.devicePixelRatio || 1, coarse ? 1.4 : 1.55);
    })(),
    maxDpr: (() => {
      const coarse = window.innerWidth <= 720 || (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
      return Math.min(window.devicePixelRatio || 1, coarse ? 1.4 : 1.55);
    })(),
    started: false,
    raf: 0,
    lastTime: 0,
    frames: 0,
    fpsClock: 0,
    lastQualityCheck: 0,
    width: 0,
    height: 0,
    visible: true
  };

  function compileShader(gl, type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error(`Shader compile failed: ${log}`);
    }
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

  function fallbackTo2D(message) {
    if (message) console.warn(message);
    dom.fallback.hidden = false;
    dom.canvas.style.display = 'none';
    dom.zeroClipBadge.textContent = t('badge.2d');
    dom.loadingText.textContent = t('fallback.loading');
    finishLoading(500);
  }

  function initGL() {
    const canvas = dom.canvas;
    let gl = null;
    try {
      gl = canvas.getContext('webgl', {
        alpha: true,
        antialias: true,
        depth: false,
        premultipliedAlpha: false,
        powerPreference: 'high-performance'
      }) || canvas.getContext('experimental-webgl');
    } catch (err) {
      gl = null;
    }
    if (!gl) {
      fallbackTo2D('WebGL unavailable');
      return;
    }

    try {
      const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
      const program = gl.createProgram();
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(`Program link failed: ${gl.getProgramInfoLog(program)}`);
      }
      gl.deleteShader(vs);
      gl.deleteShader(fs);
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

      gl.disable(gl.DEPTH_TEST);
      gl.disable(gl.CULL_FACE);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.clearColor(0, 0, 0, 0);

      const names = [
        'uRes', 'uTime', 'uPointer', 'uOrbit', 'uZoom', 'uPet', 'uExcite',
        'uWave', 'uSpinC', 'uSpinS', 'uBounce', 'uSquash', 'uEyeOpen',
        'uMouth', 'uFollow', 'uFur', 'uBelly', 'uAccent', 'uPattern',
        'uGirth', 'uSnout', 'uEye', 'uWhisker', 'uTrunk', 'uHood',
        'uFaceDark', 'uSmile', 'uBlushAmt', 'uBrowAngry', 'uBrowRaise', 'uWink',
        'uRockC', 'uRockS', 'uBreath', 'uHeadYC', 'uHeadYS', 'uHeadZC', 'uHeadZS',
        'uHeadBob', 'uTailC', 'uTailS', 'uWaveC', 'uWaveS', 'uWaveC2', 'uWaveS2'
      ];
      const uniforms = {};
      names.forEach((name) => {
        uniforms[name] = gl.getUniformLocation(program, name);
      });

      glState.gl = gl;
      glState.program = program;
      glState.uniforms = uniforms;
      glState.started = true;
      resizeGL();
      glState.raf = requestAnimationFrame(renderFrame);
      finishLoading(850);
    } catch (err) {
      console.error(err);
      fallbackTo2D('Unable to initialise the seal shader.');
    }
  }

  function resizeGL() {
    const gl = glState.gl;
    if (!gl) return;
    const w = Math.max(1, dom.stage.clientWidth);
    const h = Math.max(1, dom.stage.clientHeight);
    const nextDpr = Math.max(0.82, Math.min(glState.maxDpr, glState.dpr || glState.maxDpr));
    const pixelW = Math.max(1, Math.round(w * nextDpr));
    const pixelH = Math.max(1, Math.round(h * nextDpr));
    if (glState.width === pixelW && glState.height === pixelH) return;
    glState.width = pixelW;
    glState.height = pixelH;
    dom.canvas.width = pixelW;
    dom.canvas.height = pixelH;
    gl.viewport(0, 0, pixelW, pixelH);
  }

  function setUniform1f(name, value) {
    const gl = glState.gl;
    const loc = glState.uniforms[name];
    if (gl && loc) gl.uniform1f(loc, value);
  }

  function setUniform2f(name, a, b) {
    const gl = glState.gl;
    const loc = glState.uniforms[name];
    if (gl && loc) gl.uniform2f(loc, a, b);
  }

  function setUniform3f(name, v) {
    const gl = glState.gl;
    const loc = glState.uniforms[name];
    if (gl && loc) gl.uniform3f(loc, v[0], v[1], v[2]);
  }

  function setUniform1i(name, value) {
    const gl = glState.gl;
    const loc = glState.uniforms[name];
    if (gl && loc) gl.uniform1i(loc, value);
  }

  function updateMotion(now, dt) {
    const seconds = now * 0.001;

    motion.petPulse *= Math.exp(-dt * 2.1);
    motion.excite *= Math.exp(-dt * 1.5);
    motion.wave *= Math.exp(-dt * 2.0);
    motion.mouth *= Math.exp(-dt * 3.4);
    motion.squash *= Math.exp(-dt * 6.0);

    if (now > motion.nextBlink && now - motion.blinkStart > 320) {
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
    if (motion.bounceStart) {
      const age = (now - motion.bounceStart) / 1000;
      if (age < 0.78) {
        bounce = Math.abs(Math.sin(age / 0.78 * Math.PI * 1.5)) * 0.085 * (1 - age / 0.78);
      } else {
        motion.bounceStart = 0;
      }
    }

    let spinAngle = 0;
    if (motion.danceStart) {
      const age = (now - motion.danceStart) / 1000;
      if (age < 1.35) {
        spinAngle = easeOutCubic(age / 1.35) * Math.PI * 2;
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
    const exprTarget = EXPRESSIONS[state.expression] || EXPRESSIONS.happy;
    const exprEase = 1 - Math.exp(-dt * 6);
    for (const key of Object.keys(exprState)) {
      exprState[key] = lerp(exprState[key], exprTarget[key], exprEase);
    }

    /* Belly pat: a gentle, happy rock back and forth. */
    let rockAngle = 0;
    if (motion.bellyPatStart) {
      const age = (now - motion.bellyPatStart) / 1000;
      if (age < 1.5) {
        rockAngle = Math.sin(age * 9.0) * 0.11 * Math.sin(age / 1.5 * Math.PI);
      } else {
        motion.bellyPatStart = 0;
      }
    }

    const follow = state.follow ? 1 : 0;
    const headYaw = pointerSmooth.x * 0.105 * follow + Math.sin(seconds * 0.58) * 0.015;
    const headTilt = -pointerSmooth.y * 0.055 * follow + Math.sin(seconds * 0.71 + 1.2) * 0.012;
    const headBob = 0.010 * Math.sin(seconds * 1.35) + motion.excite * 0.016 * Math.sin(seconds * 7.4);
    const tailAngle = 0.075 * Math.sin(seconds * 1.55) + motion.excite * 0.20 * Math.sin(seconds * 8.2);
    const waveAngle = 0.24 + motion.wave * 0.92;
    const waveAngle2 = -(0.20 + motion.wave * 0.30);

    const eyeOpen = clamp(
      blinkOpen * (1 - motion.petPulse * 0.94) * (1 - motion.excite * 0.08) * exprState.eyeFactor + exprState.eyesWide,
      0.06, 1.35
    );
    const mouth = clamp(Math.max(motion.mouth, exprState.mouthOpen), 0, 1);
    const breath = 1 + 0.012 * Math.sin(seconds * 1.5);
    const spinC = Math.cos(spinAngle);
    const spinS = Math.sin(spinAngle);
    const rockC = Math.cos(rockAngle);
    const rockS = Math.sin(rockAngle);

    const gl = glState.gl;
    if (!gl) return;
    const u = glState.uniforms;
    gl.uniform2f(u.uRes, glState.width, glState.height);
    gl.uniform1f(u.uTime, seconds);
    gl.uniform2f(u.uPointer, pointerSmooth.x, pointerSmooth.y);
    gl.uniform2f(u.uOrbit, orbit.x, orbit.y);
    gl.uniform1f(u.uZoom, zoom);
    gl.uniform1f(u.uPet, motion.petPulse);
    gl.uniform1f(u.uExcite, motion.excite);
    gl.uniform1f(u.uWave, motion.wave);
    gl.uniform1f(u.uSpinC, spinC);
    gl.uniform1f(u.uSpinS, spinS);
    gl.uniform1f(u.uRockC, rockC);
    gl.uniform1f(u.uRockS, rockS);
    gl.uniform1f(u.uBounce, bounce);
    gl.uniform1f(u.uSquash, motion.squash);
    gl.uniform1f(u.uEyeOpen, eyeOpen);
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
    gl.uniform1f(u.uSmile, exprState.smile);
    gl.uniform1f(u.uBlushAmt, exprState.blush);
    gl.uniform1f(u.uBrowAngry, exprState.angry);
    gl.uniform1f(u.uBrowRaise, exprState.browRaise);
    gl.uniform1f(u.uWink, exprState.wink);
    gl.uniform1f(u.uBreath, breath);
    gl.uniform1f(u.uHeadYC, Math.cos(headYaw));
    gl.uniform1f(u.uHeadYS, Math.sin(headYaw));
    gl.uniform1f(u.uHeadZC, Math.cos(headTilt));
    gl.uniform1f(u.uHeadZS, Math.sin(headTilt));
    gl.uniform1f(u.uHeadBob, headBob);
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

  function renderFrame(now) {
    if (!glState.started) return;
    const dt = Math.min(0.06, Math.max(0.001, (now - glState.lastTime) / 1000 || 0.016));
    glState.lastTime = now;

    if (!document.hidden) {
      updateVisualTween(dt);
      updateMotion(now, dt);
      const gl = glState.gl;
      if (gl) {
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }

      glState.frames += 1;
      glState.fpsClock += dt;
      if (glState.fpsClock > 2.8 && now - glState.lastQualityCheck > 6000) {
        const fps = glState.frames / glState.fpsClock;
        if (fps < 39 && glState.dpr > 0.82) {
          glState.dpr = Math.max(0.82, glState.dpr - 0.14);
          glState.maxDpr = Math.min(glState.maxDpr, glState.dpr);
          resizeGL();
        } else if (fps > 57 && glState.dpr < Math.min(window.devicePixelRatio || 1, 1.55) - 0.01) {
          glState.dpr = Math.min(Math.min(window.devicePixelRatio || 1, 1.6), glState.dpr + 0.08);
          resizeGL();
        }
        glState.frames = 0;
        glState.fpsClock = 0;
        glState.lastQualityCheck = now;
      }
    }
    glState.raf = requestAnimationFrame(renderFrame);
  }

  /* ---------------------------------------------------------
     13. Input
     --------------------------------------------------------- */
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
      if (e.target.closest('button')) return;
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

      if (!pointerDown) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > 6) moved = true;
      if (moved && e.pointerType !== 'touch') {
        orbitTarget.x = clamp(orbitTarget.x + dx * 0.0055, -0.62, 0.34);
        orbitTarget.y = clamp(orbitTarget.y + dy * 0.0045, -0.10, 0.26);
      }
    });

    const endPointer = (e) => {
      if (!pointerDown) return;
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
    stage.addEventListener('pointercancel', () => {
      pointerDown = false;
      dom.canvas.classList.remove('dragging');
      activePointer = null;
    });

    stage.addEventListener('pointerleave', (e) => {
      if (!pointerDown && e.pointerType === 'mouse') {
        pointerTarget.x = 0;
        pointerTarget.y = 0;
      }
    });

    stage.addEventListener('wheel', (e) => {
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
      if (action === 'random') randomSpecies();
    });

    dom.soundBtn.addEventListener('click', toggleSound);

    dom.desktopBtn.addEventListener('click', enterDesktopMode);
    dom.exitDesktop.addEventListener('click', exitDesktopMode);

    dom.aboutBtn.addEventListener('click', openAbout);
    dom.dialogClose.addEventListener('click', closeAbout);
    dom.aboutDialog.addEventListener('click', (e) => {
      if (e.target === dom.aboutDialog) closeAbout();
    });

    document.addEventListener('keydown', (e) => {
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

    window.addEventListener('visibilitychange', () => {
      glState.lastTime = performance.now();
    });

    document.addEventListener('pointerdown', () => {
      if (state.sound) audio.ensure();
    }, { once: true });

    window.setInterval(() => {
      if (document.hidden) return;
      state.stats.mood = clamp(state.stats.mood - 1, 20, 100);
      state.stats.full = clamp(state.stats.full - 1, 15, 100);
      state.stats.energy = clamp(state.stats.energy - 0.5, 15, 100);
      updateVitals();
      saveState();
    }, 45000);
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
    window.setTimeout(() => {
      resizeGL();
      if (dom.stage.requestFullscreen) {
        /* Do not force fullscreen; the in-page mode is intentionally non-intrusive. */
      }
    }, 80);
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
    applyI18n();
    renderLangOptions();
    renderExpressions();
    syncExpressionUI();
    if (window.innerWidth <= 720 || (window.matchMedia && window.matchMedia('(pointer: coarse)').matches)) {
      dom.stageHint.textContent = t('hint.mobile');
    } else {
      dom.stageHint.textContent = t('hint.desktop');
    }
    renderAll();
    updateLibraryRead();
    setupUI();
    setupStageInteraction();
    initGL();

    window.setTimeout(() => {
      if (state.collected.length === SPECIES.length) {
        say(lines('all20')[0], 5000);
      } else {
        say(lines('hello')[0], 5000);
      }
    }, 1600);

    window.setTimeout(() => {
      if (!dom.speech.classList.contains('hidden')) dom.speech.classList.add('hidden');
    }, 7800);
  }

  boot();
})();


