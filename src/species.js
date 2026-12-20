  // Phocidae, SMM Committee on Taxonomy, April 2026. Keep IDs stable for saves.
  const SPECIES = [
  {
    "id": "harbor-seal",
    "scientific": "Phoca vitulina",
    "habitat": "temperate",
    "pattern": "fine-spots",
    "bodyHex": "#9A968B",
    "bellyHex": "#D3CFC3",
    "accentHex": "#59544A",
    "bodyShape": "compact",
    "extinct": false,
    "length": "≤1.83 m",
    "weight": "≤129 kg",
    "iucn": "LC",
    "names": {
      "zh-Hant": "港海豹",
      "zh-Hans": "港海豹",
      "en": "Harbor seal",
      "ja": "ゼニガタアザラシ"
    }
  },
  {
    "id": "spotted-seal",
    "scientific": "Phoca largha",
    "habitat": "arctic",
    "pattern": "spots",
    "bodyHex": "#A8A599",
    "bellyHex": "#D9D6CB",
    "accentHex": "#47443B",
    "bodyShape": "compact",
    "extinct": false,
    "length": "1.37–1.68 m",
    "weight": "64–113 kg",
    "iucn": "LC",
    "names": {
      "zh-Hant": "斑海豹",
      "zh-Hans": "斑海豹",
      "en": "Spotted seal",
      "ja": "ゴマフアザラシ"
    }
  },
  {
    "id": "ringed-seal",
    "scientific": "Pusa hispida",
    "habitat": "arctic",
    "pattern": "rings",
    "bodyHex": "#A4A8AA",
    "bellyHex": "#D8DBDD",
    "accentHex": "#3B4044",
    "bodyShape": "compact",
    "extinct": false,
    "length": "1.22–1.37 m",
    "weight": "50–68 kg",
    "iucn": "LC",
    "names": {
      "zh-Hant": "環斑海豹",
      "zh-Hans": "环斑海豹",
      "en": "Ringed seal",
      "ja": "ワモンアザラシ"
    }
  },
  {
    "id": "saimaa-ringed-seal",
    "scientific": "Pusa saimensis",
    "habitat": "temperate",
    "pattern": "rings",
    "bodyHex": "#6E7275",
    "bellyHex": "#AAAEB0",
    "accentHex": "#393D40",
    "bodyShape": "compact",
    "extinct": false,
    "length": "1.3–1.45 m",
    "weight": "50–90 kg",
    "iucn": "EN",
    "names": {
      "zh-Hant": "塞馬環斑海豹",
      "zh-Hans": "塞马环斑海豹",
      "en": "Saimaa ringed seal",
      "ja": "サイマーワモンアザラシ"
    }
  },
  {
    "id": "baikal-seal",
    "scientific": "Pusa sibirica",
    "habitat": "temperate",
    "pattern": "plain",
    "bodyHex": "#6A6D6F",
    "bellyHex": "#B4B7B9",
    "accentHex": "#3D4043",
    "bodyShape": "compact",
    "extinct": false,
    "length": "≈1.3 m",
    "weight": "50–130 kg",
    "iucn": "LC",
    "names": {
      "zh-Hant": "貝加爾海豹",
      "zh-Hans": "贝加尔海豹",
      "en": "Baikal seal",
      "ja": "バイカルアザラシ"
    }
  },
  {
    "id": "caspian-seal",
    "scientific": "Pusa caspica",
    "habitat": "temperate",
    "pattern": "spots",
    "bodyHex": "#9CA2A5",
    "bellyHex": "#D0D5D7",
    "accentHex": "#4C5255",
    "bodyShape": "compact",
    "extinct": false,
    "length": "≤1.5 m",
    "weight": "≤86 kg",
    "iucn": "EN",
    "names": {
      "zh-Hant": "裏海海豹",
      "zh-Hans": "里海海豹",
      "en": "Caspian seal",
      "ja": "カスピカイアザラシ"
    }
  },
  {
    "id": "ribbon-seal",
    "scientific": "Histriophoca fasciata",
    "habitat": "arctic",
    "pattern": "ribbons",
    "bodyHex": "#453D36",
    "bellyHex": "#C8BEA9",
    "accentHex": "#E9E0C9",
    "bodyShape": "slender",
    "extinct": false,
    "length": "1.52–1.83 m",
    "weight": "91–150 kg",
    "iucn": "LC",
    "names": {
      "zh-Hant": "帶紋海豹",
      "zh-Hans": "带纹海豹",
      "en": "Ribbon seal",
      "ja": "クラカケアザラシ"
    }
  },
  {
    "id": "harp-seal",
    "scientific": "Pagophilus groenlandicus",
    "habitat": "arctic",
    "pattern": "harp",
    "bodyHex": "#B9BEC2",
    "bellyHex": "#E5E8EA",
    "accentHex": "#282D32",
    "bodyShape": "slender",
    "extinct": false,
    "length": "1.52–1.83 m",
    "weight": "118–136 kg",
    "iucn": "NT",
    "names": {
      "zh-Hant": "豎琴海豹",
      "zh-Hans": "竖琴海豹",
      "en": "Harp seal",
      "ja": "タテゴトアザラシ"
    }
  },
  {
    "id": "hooded-seal",
    "scientific": "Cystophora cristata",
    "habitat": "arctic",
    "pattern": "mottled",
    "bodyHex": "#A9B2B8",
    "bellyHex": "#DCE1E4",
    "accentHex": "#232A31",
    "bodyShape": "robust",
    "extinct": false,
    "length": "2–2.6 m",
    "weight": "145–352 kg",
    "iucn": "EN",
    "names": {
      "zh-Hant": "冠海豹",
      "zh-Hans": "冠海豹",
      "en": "Hooded seal",
      "ja": "ズキンアザラシ"
    }
  },
  {
    "id": "bearded-seal",
    "scientific": "Erignathus barbatus",
    "habitat": "arctic",
    "pattern": "plain",
    "bodyHex": "#8B8478",
    "bellyHex": "#BDB6A8",
    "accentHex": "#565044",
    "bodyShape": "robust",
    "extinct": false,
    "length": "2.1–2.4 m",
    "weight": "261–363 kg",
    "iucn": "NT",
    "names": {
      "zh-Hant": "髯海豹",
      "zh-Hans": "髯海豹",
      "en": "Bearded seal",
      "ja": "アゴヒゲアザラシ"
    }
  },
  {
    "id": "grey-seal",
    "scientific": "Halichoerus grypus",
    "habitat": "temperate",
    "pattern": "blotches",
    "bodyHex": "#9BA1A4",
    "bellyHex": "#CBCFD1",
    "accentHex": "#454C52",
    "bodyShape": "long-snout",
    "extinct": false,
    "length": "2.3–3 m",
    "weight": "249–399 kg",
    "iucn": "LC",
    "names": {
      "zh-Hant": "灰海豹",
      "zh-Hans": "灰海豹",
      "en": "Grey seal",
      "ja": "ハイイロアザラシ"
    }
  },
  {
    "id": "mediterranean-monk-seal",
    "scientific": "Monachus monachus",
    "habitat": "temperate",
    "pattern": "plain",
    "bodyHex": "#4A4238",
    "bellyHex": "#6F6659",
    "accentHex": "#2C2621",
    "bodyShape": "robust",
    "extinct": false,
    "length": "♂ ≈2.4 m",
    "weight": "300–315 kg",
    "iucn": "VU",
    "names": {
      "zh-Hant": "地中海僧海豹",
      "zh-Hans": "地中海僧海豹",
      "en": "Mediterranean monk seal",
      "ja": "チチュウカイモンクアザラシ"
    }
  },
  {
    "id": "hawaiian-monk-seal",
    "scientific": "Neomonachus schauinslandi",
    "habitat": "tropical",
    "pattern": "plain",
    "bodyHex": "#8D8678",
    "bellyHex": "#C3BCAD",
    "accentHex": "#585146",
    "bodyShape": "compact",
    "extinct": false,
    "length": "1.8–2.1 m",
    "weight": "181–272 kg",
    "iucn": "VU",
    "names": {
      "zh-Hant": "夏威夷僧海豹",
      "zh-Hans": "夏威夷僧海豹",
      "en": "Hawaiian monk seal",
      "ja": "ハワイモンクアザラシ"
    }
  },
  {
    "id": "caribbean-monk-seal",
    "scientific": "Neomonachus tropicalis",
    "habitat": "tropical",
    "pattern": "plain",
    "bodyHex": "#7A6E5D",
    "bellyHex": "#AFA38E",
    "accentHex": "#4C4336",
    "bodyShape": "compact",
    "extinct": true,
    "length": "—",
    "weight": "—",
    "iucn": "EX",
    "names": {
      "zh-Hant": "加勒比僧海豹",
      "zh-Hans": "加勒比僧海豹",
      "en": "Caribbean monk seal",
      "ja": "カリブモンクアザラシ"
    }
  },
  {
    "id": "northern-elephant-seal",
    "scientific": "Mirounga angustirostris",
    "habitat": "temperate",
    "pattern": "plain",
    "bodyHex": "#7B6B59",
    "bellyHex": "#A9977F",
    "accentHex": "#4C4033",
    "bodyShape": "huge",
    "extinct": false,
    "length": "3–4 m",
    "weight": "590–2,000 kg",
    "iucn": "LC",
    "names": {
      "zh-Hant": "北象海豹",
      "zh-Hans": "北象海豹",
      "en": "Northern elephant seal",
      "ja": "キタゾウアザラシ"
    }
  },
  {
    "id": "southern-elephant-seal",
    "scientific": "Mirounga leonina",
    "habitat": "antarctic",
    "pattern": "plain",
    "bodyHex": "#6A5D4F",
    "bellyHex": "#9B8C79",
    "accentHex": "#42382E",
    "bodyShape": "huge",
    "extinct": false,
    "length": "♂ ≤6 m",
    "weight": "♂ ≈3,000 kg",
    "iucn": "LC",
    "names": {
      "zh-Hant": "南象海豹",
      "zh-Hans": "南象海豹",
      "en": "Southern elephant seal",
      "ja": "ミナミゾウアザラシ"
    }
  },
  {
    "id": "leopard-seal",
    "scientific": "Hydrurga leptonyx",
    "habitat": "antarctic",
    "pattern": "leopard",
    "bodyHex": "#C7CCD1",
    "bellyHex": "#E7EAEC",
    "accentHex": "#363B41",
    "bodyShape": "slender",
    "extinct": false,
    "length": "2.8–3 m",
    "weight": "320–370 kg",
    "iucn": "LC",
    "names": {
      "zh-Hant": "豹海豹",
      "zh-Hans": "豹海豹",
      "en": "Leopard seal",
      "ja": "ヒョウアザラシ"
    }
  },
  {
    "id": "weddell-seal",
    "scientific": "Leptonychotes weddellii",
    "habitat": "antarctic",
    "pattern": "mottled",
    "bodyHex": "#5F6764",
    "bellyHex": "#B8BEBB",
    "accentHex": "#878F8C",
    "bodyShape": "robust",
    "extinct": false,
    "length": "≈3 m",
    "weight": "400–500 kg",
    "iucn": "LC",
    "names": {
      "zh-Hant": "威德爾海豹",
      "zh-Hans": "威德尔海豹",
      "en": "Weddell seal",
      "ja": "ウェッデルアザラシ"
    }
  },
  {
    "id": "crabeater-seal",
    "scientific": "Lobodon carcinophaga",
    "habitat": "antarctic",
    "pattern": "scars",
    "bodyHex": "#B7B1A4",
    "bellyHex": "#E3DED3",
    "accentHex": "#746C5E",
    "bodyShape": "slender",
    "extinct": false,
    "length": "≤2.5 m",
    "weight": "≤400 kg",
    "iucn": "LC",
    "names": {
      "zh-Hant": "食蟹海豹",
      "zh-Hans": "食蟹海豹",
      "en": "Crabeater seal",
      "ja": "カニクイアザラシ"
    }
  },
  {
    "id": "ross-seal",
    "scientific": "Ommatophoca rossii",
    "habitat": "antarctic",
    "pattern": "plain",
    "bodyHex": "#5B5651",
    "bellyHex": "#D9D4CA",
    "accentHex": "#8C867D",
    "bodyShape": "big-eyes",
    "extinct": false,
    "length": "≤3 m",
    "weight": "≤200 kg",
    "iucn": "LC",
    "names": {
      "zh-Hant": "羅斯海豹",
      "zh-Hans": "罗斯海豹",
      "en": "Ross seal",
      "ja": "ロスアザラシ"
    }
  }
];
  const SPECIES_BY_ID = new Map(SPECIES.map((s) => [s.id, s]));

  /* Detailed library articles in field.js. */
