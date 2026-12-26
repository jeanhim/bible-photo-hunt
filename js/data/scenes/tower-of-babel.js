export default {
  id: 'tower-of-babel',
  title: {
    zh: '巴別塔：變亂口音的示拿平原',
    en: 'The Tower of Babel on the Plain of Shinar',
  },
  subtitle: {
    zh: '找出左圖中 8 處與《創世記》11 章記載不符的細節',
    en: 'Spot 8 inaccuracies on the left that conflict with Genesis 11',
  },
  scriptureRef: {
    zh: '創世記 11:1–9',
    en: 'Genesis 11:1–9',
  },
  categories: {
    book: 'genesis',
    characters: ['babel-builders'],
    place: 'shinar',
    era: 'patriarchs',
  },
  images: {
    wrong: 'assets/scenes/tower-of-babel/wrong.webp',
    right: 'assets/scenes/tower-of-babel/right.webp',
  },
  differences: [
    {
      id: 'antenna-summit',
      x: 54,
      y: 15,
      rx: 14.5,
      ry: 13.5,
      title: { zh: '高塔頂端的建築設施', en: 'Structures on the Tower Summit' },
      wrong: {
        zh: '左圖塔頂架設紅白相間的金屬廣播天線鐵塔與衛星碟形天線',
        en: 'Left tops the tower with a red-and-white metal radio antenna spire and satellite dishes',
      },
      right: {
        zh: '右圖為古代木造鷹架與兩座木製滑輪吊臂正在砌磚施工',
        en: 'Right shows wooden scaffolding and two timber pulley cranes on the summit',
      },
      verse: { zh: '創世記 11:4', en: 'Genesis 11:4' },
    },
    {
      id: 'helicopter-sky',
      x: 83.5,
      y: 15.5,
      rx: 9.5,
      ry: 7.5,
      title: { zh: '右上方天空中的飛行物', en: 'Aircraft in the Upper Sky' },
      wrong: {
        zh: '左圖天空飛著一架紅白雙色的現代直升機',
        en: 'Left puts a red-and-white modern helicopter flying across the sky',
      },
      right: {
        zh: '右圖為晴朗明亮、點綴白雲的古代示拿平原天空',
        en: 'Right shows only peaceful sunlit clouds over the plain of Shinar',
      },
      verse: { zh: '創世記 11:2, 4', en: 'Genesis 11:2, 4' },
    },
    {
      id: 'elevator-shaft',
      x: 30,
      y: 27.5,
      rx: 7.5,
      ry: 12,
      title: { zh: '塔身左側的升降設施', en: 'Lift on the Left Side of the Tower' },
      wrong: {
        zh: '左圖塔身側面加裝了現代玻璃與鋼構室外電梯井及空橋',
        en: 'Left attaches a modern glass-and-steel outdoor elevator shaft and walkway to the tower',
      },
      right: {
        zh: '右圖為土磚露台與簡易木製滑輪吊架',
        en: 'Right displays a plain mudbrick terrace with a small wooden pulley crane',
      },
      verse: { zh: '創世記 11:3–4', en: 'Genesis 11:3–4' },
    },
    {
      id: 'forklift-yard',
      x: 48.5,
      y: 64,
      rx: 9.5,
      ry: 10.5,
      title: { zh: '工地中央的搬磚方式', en: 'Brick Transport in the Yard' },
      wrong: {
        zh: '左圖一名工人開著橘色現代堆高機搬運整疊紅磚',
        en: 'Left has a worker driving an orange forklift loaded with stacked bricks',
      },
      right: {
        zh: '右圖為古代工人以雙手與竹籃親力親為搬運泥磚',
        en: 'Right depicts ancient builders carrying clay bricks by hand and basket',
      },
      verse: { zh: '創世記 11:3', en: 'Genesis 11:3' },
    },
    {
      id: 'smartphones-builders',
      x: 69.5,
      y: 65,
      rx: 10,
      ry: 6.5,
      title: { zh: '兩位困惑工匠手中的工具', en: 'Objects Held by Confused Builders' },
      wrong: {
        zh: '左圖兩位聽不懂彼此話語的工匠各拿著一支現代智慧型手機查看翻譯',
        en: 'Left gives both confused builders modern smartphones in their hands',
      },
      right: {
        zh: '右圖兩人空著雙手比手畫腳，彼此驚訝言語不通',
        en: 'Right shows them gesturing empty-handed in bewilderment over different languages',
      },
      verse: { zh: '創世記 11:7', en: 'Genesis 11:7' },
    },
    {
      id: 'toybricks-left',
      x: 16.5,
      y: 81.5,
      rx: 16.4,
      ry: 16.5,
      title: { zh: '左下角堆放的建材', en: 'Building Blocks at Bottom Left' },
      wrong: {
        zh: '左圖擺滿巨大的彩色塑膠互鎖積木玩具',
        en: 'Left replaces the bricks with giant colorful interlocking plastic toy bricks',
      },
      right: {
        zh: '右圖為整齊堆放的燒成黏土磚與木製製磚模具',
        en: 'Right shows sun-dried clay bricks stacked beside wooden brick molds',
      },
      verse: { zh: '創世記 11:3', en: 'Genesis 11:3' },
    },
    {
      id: 'paint-hydrant',
      x: 51,
      y: 86.5,
      rx: 17.5,
      ry: 13,
      title: { zh: '前景中央的塗料與管線設備', en: 'Materials & Fixture in Front Center' },
      wrong: {
        zh: '左圖地面放著金屬油漆桶與滾筒刷，旁邊還立著紅色街頭消防栓',
        en: 'Left places a silver paint bucket with roller next to a red street fire hydrant',
      },
      right: {
        zh: '右圖為架在營火上熬煮黑色石漆（瀝青）的陶鍋與木勺',
        en: 'Right shows a bubbling cauldron of black bitumen over fire with wooden ladles',
      },
      verse: { zh: '創世記 11:3', en: 'Genesis 11:3' },
    },
    {
      id: 'laptop-surveyor',
      x: 89,
      y: 82,
      rx: 10.8,
      ry: 13.5,
      title: { zh: '右下角木桌上的設計測量器具', en: 'Tools on the Right Workbench' },
      wrong: {
        zh: '左圖木桌上擺著顯示高塔藍圖的銀色筆電，旁立黃色三腳架雷射水準儀',
        en: 'Left puts a silver laptop showing tower plans beside a yellow surveyor laser level on a tripod',
      },
      right: {
        zh: '右圖為黏土高塔模型、蘆葦束與木製量尺工具',
        en: 'Right shows a clay tower model, reed bundles, and wooden measuring tools',
      },
      verse: { zh: '創世記 11:4', en: 'Genesis 11:4' },
    },
  ],
  completionStudy: {
    passageRef: {
      zh: '創世記 11:3–4, 7–9（和合本）',
      en: 'Genesis 11:3–4, 7–9 (Summary / Public Domain)',
    },
    passages: [
      {
        ref: { zh: '創世記 11:3–4', en: 'Genesis 11:3–4' },
        zh: '「他們彼此商量說：『來吧！我們要做磚，把磚燒透了。』他們就拿磚當石頭，又拿石漆當灰泥。他們說：『來吧！我們要建造一座城和一座塔，塔頂通天，為要傳揚我們的名，免得我們分散在全地上。』」',
        en: '"They said to one another, Come, let us make bricks and bake them thoroughly, using brick for stone and tar for mortar. Let us build a city and a tower reaching the sky to make a name for ourselves and avoid scattering across the earth."',
      },
      {
        ref: { zh: '創世記 11:8–9', en: 'Genesis 11:8–9' },
        zh: '「於是耶和華使他們從那裡分散在全地上；他們就停工，不造那城了。因為耶和華在那裡變亂天下人的言語，使眾人分散在全地上，所以那城名叫巴別。」',
        en: '"So the Lord scattered them from that place over all the earth, and they stopped building the city. It was named Babel because there God confused the language of the whole world."',
      },
    ],
    commentaryTitle: {
      zh: '經文與歷史背景解說',
      en: 'Scripture & Historical Commentary',
    },
    commentary: [
      {
        heading: {
          zh: '美索不達米亞的磚與石漆工藝',
          en: 'Brick and Bitumen in Ancient Shinar',
        },
        zh: '示拿平原（古代巴比倫一帶）缺乏天然石材，考古發現當地高塔（階梯形塔廟）確實採用窯燒泥磚作為結構，並以天然瀝青「石漆」充當防水灰泥，印證創世記生動的歷史細節。',
        en: 'Because the alluvial plain of Shinar lacked stone quarries, ancient Mesopotamian builders baked clay bricks and mortared them with natural bitumen tar—matching the exact construction method recorded in Genesis.',
      },
      {
        heading: {
          zh: '問題不在於建築，而在於驕傲抗命',
          en: 'Pride Against God’s Command to Fill the Earth',
        },
        zh: '神曾吩咐人類「遍滿地面」（創 9:1），但眾人卻想聚在一起「傳揚自己的名，免得分散」。人若將科技與成就用來高舉自己、取代神，反而會導致分裂與混亂。',
        en: 'God had told humanity to spread out and fill the earth (Genesis 9:1). Instead, the builders united around self-glory and fear of scattering—showing how prideful autonomy breeds confusion rather than unity.',
      },
      {
        heading: {
          zh: '從巴別分散到五旬節的合一',
          en: 'From Babel’s Confusion to Pentecost’s Unity',
        },
        zh: '希伯來文「巴別」音近「變亂」。神雖然在巴別打散驕傲的語言，卻在數千年後的五旬節，藉著聖靈讓各國眾人聽見自己的鄉談述說神的大作為（徒 2），以福音重新凝聚萬族。',
        en: 'Babel echoes the Hebrew word for "confuse." Thousands of years later at Pentecost (Acts 2), the Spirit reversed Babel’s division, enabling people of every tongue to hear and celebrate God’s mighty works together.',
      },
    ],
  },
};
