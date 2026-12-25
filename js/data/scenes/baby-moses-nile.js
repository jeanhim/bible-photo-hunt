export default {
  id: 'baby-moses-nile',
  title: {
    zh: '嬰孩摩西在尼羅河蒲草箱中',
    en: 'Baby Moses in the Nile Reeds',
  },
  subtitle: {
    zh: '找出左圖中 8 處與《出埃及記》2 章記載不符的細節',
    en: 'Spot 8 inaccuracies on the left that conflict with Exodus 2',
  },
  scriptureRef: {
    zh: '出埃及記 2:1–10',
    en: 'Exodus 2:1–10',
  },
  categories: {
    book: 'exodus',
    characters: ['moses', 'miriam', 'pharaohs-daughter'],
    place: 'nile-river',
    era: 'exodus',
  },
  images: {
    wrong: 'assets/scenes/baby-moses-nile/wrong.webp',
    right: 'assets/scenes/baby-moses-nile/right.webp',
  },
  differences: [
    {
      id: 'crane-skyscraper',
      x: 75.5,
      y: 14.5,
      rx: 14.5,
      ry: 10.5,
      title: { zh: '右上方古埃及金字塔旁的建築', en: 'Modern Structures by the Pyramids' },
      wrong: {
        zh: '左圖金字塔兩側冒出黃色高聳建築塔式吊車與藍色玻璃摩天大樓',
        en: 'Left adds a yellow tower crane and a blue glass skyscraper beside the pyramids',
      },
      right: {
        zh: '右圖為寧靜沙漠地平線上的古埃及金字塔、土磚建築與棗椰樹',
        en: 'Right shows only ancient pyramids, mudbrick dwellings, and desert palms',
      },
      verse: { zh: '出埃及記 2:1–3', en: 'Exodus 2:1–3' },
    },
    {
      id: 'speedboat-nile',
      x: 49,
      y: 28.5,
      rx: 6.5,
      ry: 4.5,
      title: { zh: '尼羅河遠處水面行駛的船隻', en: 'Vessel on the Nile River' },
      wrong: {
        zh: '左圖平靜的尼羅河面上疾駛過一艘紅白雙色現代機動快艇',
        en: 'Left shows a red-and-white modern motor speedboat skimming the Nile',
      },
      right: {
        zh: '右圖為波光粼粼、微風輕拂的平靜尼羅河水面',
        en: 'Right depicts calm, sunlit rippling water along the quiet river',
      },
      verse: { zh: '出埃及記 2:3, 5', en: 'Exodus 2:3, 5' },
    },
    {
      id: 'dinghy-basket',
      x: 37.5,
      y: 70.5,
      rx: 16.5,
      ry: 18,
      title: { zh: '嬰孩摩西漂浮的水上容器', en: "Baby Moses's Floating Vessel" },
      wrong: {
        zh: '左圖蒲草箱變成亮藍色現代塑膠充氣橡皮艇，襁褓上還夾著彩色奶嘴',
        en: 'Left swaps the papyrus basket for a blue inflatable dinghy and pacifier clip',
      },
      right: {
        zh: '右圖依經文「取一個蒲草箱，抹上石漆和石油」，呈現手工編織防水蒲草籃',
        en: 'Right shows a hand-woven papyrus reed basket coated with dark waterproof pitch',
      },
      verse: { zh: '出埃及記 2:3', en: 'Exodus 2:3' },
    },
    {
      id: 'binoculars-miriam',
      x: 20.5,
      y: 43,
      rx: 5.5,
      ry: 6,
      title: { zh: '左岸蘆葦旁米利暗手中的物件', en: "Item in Miriam's Hands" },
      wrong: {
        zh: '左圖米利暗舉起黑色現代雙筒望遠鏡透過蘆葦叢觀察河面',
        en: 'Left puts black modern binoculars in Miriam’s hands as she watches',
      },
      right: {
        zh: '右圖米利暗雙手緊握胸前，焦急又忠心地站在蘆葦旁遠遠守望弟弟',
        en: 'Right shows Miriam clasping her hands faithfully behind the tall reeds',
      },
      verse: { zh: '出埃及記 2:4', en: 'Exodus 2:4' },
    },
    {
      id: 'umbrella-phone-princess',
      x: 62.5,
      y: 46.5,
      rx: 13.5,
      ry: 22,
      title: { zh: '法老的女兒手中的現代用品', en: "Items Held by Pharaoh's Daughter" },
      wrong: {
        zh: '左圖公主右手撐著粉紅現代折疊防曬陽傘，左手拿著發光智慧型手機',
        en: 'Left gives the princess a pink folding sun umbrella and a glowing smartphone',
      },
      right: {
        zh: '右圖法老的女兒張開雙手，滿懷憐惜地準備抱起箱中的嬰孩',
        en: 'Right shows Pharaoh’s daughter reaching out with empty compassionate hands',
      },
      verse: { zh: '出埃及記 2:5–6', en: 'Exodus 2:5–6' },
    },
    {
      id: 'sunscreen-flask-tray',
      x: 84,
      y: 49.5,
      rx: 5.5,
      ry: 7,
      title: { zh: '右側侍女托盤上端著的物品', en: "Items on Handmaidens' Tray" },
      wrong: {
        zh: '左圖托盤上換成橘色塑膠防曬乳瓶與銀色不鏽鋼現代保溫瓶',
        en: 'Left places an orange sunscreen bottle and stainless-steel flask on the tray',
      },
      right: {
        zh: '右圖擺放著古代埃及香膏小玉瓶與折疊整齊的白色亞麻浴巾',
        en: 'Right holds ancient alabaster ointment jars and folded linen cloths',
      },
      verse: { zh: '出埃及記 2:5', en: 'Exodus 2:5' },
    },
    {
      id: 'swimring-flippers',
      x: 15,
      y: 85,
      rx: 10.5,
      ry: 13,
      title: { zh: '左下河畔蓮花與石塊旁的物品', en: 'Gear at Bottom-Left Riverbank' },
      wrong: {
        zh: '左圖河岸邊放著亮黃色充氣游泳圈與一雙藍色橡膠潛水蛙鞋',
        en: 'Left adds a bright yellow inflatable swim ring and blue rubber diving flippers',
      },
      right: {
        zh: '右圖只有清雅綻放的尼羅河白蓮、粉蓮與天然河畔石塊',
        en: 'Right shows only blooming water lilies, reeds, and river stones',
      },
      verse: { zh: '出埃及記 2:3', en: 'Exodus 2:3' },
    },
    {
      id: 'cooler-beachball',
      x: 85.5,
      y: 83,
      rx: 11.5,
      ry: 12.5,
      title: { zh: '右下河岸石階上擺放的物件', en: 'Items on Bottom-Right Steps' },
      wrong: {
        zh: '左圖石階換成紅色帶輪拉桿海灘冰桶與彩色條紋充氣沙灘球',
        en: 'Left swaps in a red rolling beach cooler box and a striped beach ball',
      },
      right: {
        zh: '右圖放著古樸的紅陶小水罐與一雙埃及傳統編織蘆葦涼鞋',
        en: 'Right rests a small terracotta water jar beside woven reed sandals',
      },
      verse: { zh: '出埃及記 2:5', en: 'Exodus 2:5' },
    },
  ],
  completionStudy: {
    passageRef: {
      zh: '出埃及記 2:3–6, 9–10（和合本）',
      en: 'Exodus 2:3–6, 9–10 (Summary / Public Domain)',
    },
    passages: [
      {
        ref: { zh: '出埃及記 2:3–4', en: 'Exodus 2:3–4' },
        zh: '「後來不能再藏，就取了一個蒲草箱，抹上石漆和石油，將孩子放在裡頭，把箱子擱在河邊的蘆荻中。孩子的姊姊遠遠站著，要知道他究竟怎麼樣。」',
        en: '"When she could hide him no longer, his mother coated a papyrus basket with tar and pitch, placed the baby inside, and set it among the reeds along the Nile while his sister watched from a distance."',
      },
      {
        ref: { zh: '出埃及記 2:5–6, 10', en: 'Exodus 2:5–6, 10' },
        zh: '「法老的女兒來到河邊洗澡……看見箱子在蘆荻中，就打發一個婢女拿來。她打開箱子，看見那孩子……就可憐他……給他起名叫摩西，意思說：『因我把他從水裡拉出來。』」',
        en: '"Pharaoh’s daughter saw the basket among the reeds, opened it, and felt deep compassion for the crying child. Later she named him Moses, explaining that she had drawn him out of the water."',
      },
    ],
    commentaryTitle: {
      zh: '經文與歷史背景解說',
      en: 'Scripture & Historical Commentary',
    },
    commentary: [
      {
        heading: {
          zh: '「蒲草箱」與「方舟」是同一個希伯來字',
          en: 'The Basket Shares the Same Word as Noah’s Ark',
        },
        zh: '希伯來文裡摩西所躺的蒲草箱（tebah），與創世記挪亞的「方舟」完全同字。母親約基別細心用尼羅河蘆葦編織、抹上石漆與瀝青防水，把孩子全然交託在神保守的恩典裡。',
        en: 'The Hebrew word for Moses’ papyrus basket (tebah) is the exact same word used for Noah’s ark. Waterproofed with pitch, it became a tiny vessel of deliverance floating entirely under God’s protection.',
      },
      {
        heading: {
          zh: '勇敢機智的姊姊米利暗',
          en: 'Miriam’s Faithful Watch',
        },
        zh: '年幼的米利暗守候在蘆葦叢旁，看見法老的女兒動了慈心後，立刻挺身而出提議找一位希伯來奶媽，讓生母約基別既能光明正大親手撫養摩西，還能從王宮領受工價。',
        en: 'Watching faithfully from the reeds, young Miriam stepped forward at the crucial moment to offer a Hebrew nurse—reuniting baby Moses with his own mother under royal protection.',
      },
      {
        heading: {
          zh: '神在最危難中預備拯救者',
          en: 'God Prepares a Deliverer in Pharaoh’s Own Court',
        },
        zh: '法老原想藉尼羅河滅絕以色列男嬰，神卻奇妙地使用法老的女兒在尼羅河畔救起摩西，並在埃及王宮中培育他成為日後帶領百姓出埃及的領袖。',
        en: 'What Pharaoh intended for destruction along the Nile became the very setting where God rescued Moses and raised him inside Egypt’s royal household to lead Israel to freedom.',
      },
    ],
  },
};
