export default {
  id: 'ascension-of-jesus',
  title: {
    zh: '耶穌升天',
    en: 'The Ascension of Jesus',
  },
  subtitle: {
    zh: '找出左圖中 8 處與《使徒行傳》1 章記載不符的細節',
    en: 'Spot 8 inaccuracies on the left that conflict with Acts 1',
  },
  scriptureRef: {
    zh: '使徒行傳 1:6–12；路加福音 24:50–53',
    en: 'Acts 1:6–12; Luke 24:50–53',
  },
  categories: {
    book: 'acts',
    characters: ['jesus', 'disciples', 'angel'],
    place: 'mt-of-olives',
    era: 'early-church',
  },
  images: {
    wrong: 'assets/scenes/ascension-of-jesus/wrong.webp',
    right: 'assets/scenes/ascension-of-jesus/right.webp',
  },
  differences: [
    {
      id: 'airplane-sky',
      x: 24,
      y: 16.5,
      rx: 11.5,
      ry: 6.5,
      title: { zh: '左上耶路撒冷上方的天空', en: 'Sky Above Jerusalem' },
      wrong: {
        zh: '左圖上方藍天中有一架拖著白色凝結尾的現代藍白塗裝民航客機飛過',
        en: 'Left shows a modern blue-and-white commercial jet airliner with contrail',
      },
      right: {
        zh: '右圖是遠方耶路撒冷古城穹頂之上晴朗潔淨的藍天與柔和白雲',
        en: 'Right displays clear sunlit sky and soft clouds over ancient Jerusalem',
      },
      verse: { zh: '使徒行傳 1:9, 12', en: 'Acts 1:9, 12' },
    },
    {
      id: 'balloon-cloud',
      x: 50,
      y: 24.5,
      rx: 17,
      ry: 24.5,
      title: { zh: '耶穌升往高天時的承載景象', en: 'How Jesus Ascends' },
      wrong: {
        zh: '左圖耶穌站在紅黃相間條紋的現代大型熱氣球吊籃中升空',
        en: 'Left lifts Jesus inside the basket of a red-and-yellow hot-air balloon',
      },
      right: {
        zh: '右圖應合經文「有一朵雲彩把他接去」，耶穌舉手賜福於榮耀雲光中升天',
        en: 'Right fulfills Scripture as Jesus ascends into a radiant heavenly cloud',
      },
      verse: { zh: '使徒行傳 1:9；路加福音 24:50–51', en: 'Acts 1:9; Luke 24:50–51' },
    },
    {
      id: 'drone-doves',
      x: 76.5,
      y: 18.5,
      rx: 12.5,
      ry: 8.5,
      title: { zh: '右上空中的飛行景物', en: 'In the Upper-Right Sky' },
      wrong: {
        zh: '左圖空中懸停著一台閃爍紅綠燈號、裝有攝影鏡頭的現代四軸空拍無人機',
        en: 'Left hovers a modern white-and-black quadcopter camera drone in the sky',
      },
      right: {
        zh: '右圖只有兩隻潔白和平的小白鴿在橄欖山上空展翅飛翔',
        en: 'Right shows two peaceful white doves soaring above the hillside',
      },
      verse: { zh: '使徒行傳 1:9–10', en: 'Acts 1:9–10' },
    },
    {
      id: 'marshallers-angels',
      x: 25.5,
      y: 55,
      rx: 9.5,
      ry: 16.5,
      title: { zh: '左側指天宣告的兩位使者', en: 'Two Figures on the Left' },
      wrong: {
        zh: '左圖站著兩位穿螢光黃反光背心、戴耳罩並舉起發光指揮棒的現代機場地勤員',
        en: 'Left places two airport marshallers in safety vests waving glowing wands',
      },
      right: {
        zh: '右圖為經文記載的「兩個人身穿白衣」，兩位白袍天使指天向門徒宣告主必再來',
        en: 'Right depicts two shining white-robed angels pointing toward heaven',
      },
      verse: { zh: '使徒行傳 1:10–11', en: 'Acts 1:10–11' },
    },
    {
      id: 'celltower-olivetree',
      x: 84,
      y: 47.5,
      rx: 15,
      ry: 23.5,
      title: { zh: '右側山坡上矗立的景物', en: 'Landmark on Right Hillside' },
      wrong: {
        zh: '左圖山坡豎立著一座掛滿白色圓形微波天線碟盤的紅白鋼架行動通訊基地台',
        en: 'Left erects a tall red-and-white lattice cell tower with microwave dishes',
      },
      right: {
        zh: '右圖是一棵盤根錯節、結實纍纍的古老橄欖樹，呼應事發地點橄欖山',
        en: 'Right features an ancient gnarled olive tree on the Mount of Olives',
      },
      verse: { zh: '使徒行傳 1:12', en: 'Acts 1:12' },
    },
    {
      id: 'glassespopcorn-disciples',
      x: 51.5,
      y: 67.5,
      rx: 21.5,
      ry: 11.5,
      title: { zh: '仰望升天時門徒的裝扮與手中物', en: "Disciples' Gear While Watching" },
      wrong: {
        zh: '左圖四位門徒戴著紅藍鏡片現代 3D 電影眼鏡，手捧紅白條紋爆米花桶觀看',
        en: 'Left gives the disciples 3D movie glasses and striped popcorn buckets',
      },
      right: {
        zh: '右圖門徒們身著樸實古衣，敬畏歡喜地舉起空手「定睛望天」敬拜主',
        en: 'Right shows the disciples in ancient tunics lifting bare hands in worship',
      },
      verse: { zh: '使徒行傳 1:10；路加福音 24:52', en: 'Acts 1:10; Luke 24:52' },
    },
    {
      id: 'telescope-props',
      x: 17.5,
      y: 85.5,
      rx: 13.5,
      ry: 13.5,
      title: { zh: '左下角山石旁的擺放物品', en: 'Items Beside Bottom-Left Rocks' },
      wrong: {
        zh: '左圖岩石旁架設著一台架在金屬三腳架上的藍白現代天文折射望遠鏡',
        en: 'Left sets up a modern astronomical telescope on a metal tripod by rocks',
      },
      right: {
        zh: '右圖放著古樸紅陶水壺、手工編織草籃與兩根旅行木手杖',
        en: 'Right rests an ancient clay water jug, woven wicker basket, and staffs',
      },
      verse: { zh: '使徒行傳 1:12', en: 'Acts 1:12' },
    },
    {
      id: 'busstop-sheep',
      x: 85.5,
      y: 81.5,
      rx: 14,
      ry: 17.5,
      title: { zh: '右下角山徑旁的設施與動物', en: 'By the Bottom-Right Path' },
      wrong: {
        zh: '左圖立著藍底白字「BUS STOP」現代公車站牌與金屬候車長椅',
        en: 'Left places a blue "BUS STOP" transit sign post and modern metal bench',
      },
      right: {
        zh: '右圖是一隻低頭吃草的小白綿羊、山坡野花與古老石碑路標',
        en: 'Right depicts a grazing white lamb, wildflowers, and weathered stone marker',
      },
      verse: { zh: '使徒行傳 1:12', en: 'Acts 1:12' },
    },
  ],
  completionStudy: {
    passageRef: {
      zh: '使徒行傳 1:8–11（和合本）',
      en: 'Acts 1:8–11 (Summary / Public Domain)',
    },
    passages: [
      {
        ref: { zh: '使徒行傳 1:8–9', en: 'Acts 1:8–9' },
        zh: '「『但聖靈降臨在你們身上，你們就必得著能力，並要在耶路撒冷、猶太全地，和撒馬利亞，直到地極，作我的見證。』說了這話，他們正看的時候，他就被取上升，有一朵雲彩把他接去，便看不見他了。」',
        en: '"But you will receive power when the Holy Spirit comes on you; and you will be my witnesses in Jerusalem, and in all Judea and Samaria, and to the ends of the earth." After he said this, he was taken up before their very eyes, and a cloud hid him from their sight.',
      },
      {
        ref: { zh: '使徒行傳 1:10–11', en: 'Acts 1:10–11' },
        zh: '「當他往上去，他們定睛望天的時候，忽然有兩個人身穿白衣，站在他們旁邊，說：『加利利人哪，你們為什麼站著望天呢？這離開你們被接升天的耶穌，你們見他怎樣往天上去，他還要怎樣來。』」',
        en: '"They were looking intently up into the sky as he was going, when suddenly two men dressed in white stood beside them. Men of Galilee, they said, why do you stand here looking into the sky? This same Jesus, who has been taken from you into heaven, will come back in the same way you have seen him go into heaven."',
      },
    ],
    commentaryTitle: {
      zh: '經文與歷史背景解說',
      en: 'Scripture & Historical Commentary',
    },
    commentary: [
      {
        heading: { zh: '橄欖山與雲彩接去：神榮耀同在的記號', en: 'Mount of Olives & the Cloud of Glory' },
        zh: '橄欖山位於耶路撒冷東側，距離聖城約「安息日可走的路程」（約一公里，徒 1:12）。正是在這座主耶穌曾為耶路撒冷哀哭、又於客西馬尼園禱告的山上，祂舉手為門徒祝福並被「雲彩」接去。舊約中雲彩（Shekinah）象徵神的榮耀同在，宣告耶穌已完成救贖並升入天上榮耀寶座。',
        en: 'The Mount of Olives rises just east of Jerusalem across the Kidron Valley—a Sabbath day’s walk (Acts 1:12). Here Jesus blessed His disciples before a cloud received Him. Throughout Scripture, the cloud signifies God’s glorious presence, marking Christ’s exaltation at the Father’s right hand.',
      },
      {
        heading: { zh: '直到地極作見證：大使命與聖靈能力的應許', en: 'Witnesses to the Ends of the Earth' },
        zh: '主耶穌沒有立刻建立地上的政治王國，而是將福音擴展的藍圖交給門徒：「耶路撒冷、猶太全地、撒馬利亞，直到地極」——這正是整卷《使徒行傳》的地理與敘事綱領。同時祂應許門徒不必靠血氣之勇，乃要等候「聖靈降臨」所賜的能力為主作見證。',
        en: 'Rather than restoring an earthly political throne right away, Jesus gave His followers the Spirit-empowered mission that structures the entire Book of Acts: spreading from Jerusalem to Judea, Samaria, and the ends of the earth.',
      },
      {
        heading: { zh: '兩位白衣天使的應許：祂還要怎樣再來', en: 'Two Angels in White & the Promise of Return' },
        zh: '兩位白衣天使溫柔喚醒「定睛望天」的門徒，指出耶穌的升天不是消極的離別，而是榮耀再臨的保證：「你們見他怎樣往天上去，他還要怎樣來。」門徒隨即「大大的歡喜，回耶路撒冷去」（路 24:52），同心合意恆切禱告，迎接十天後五旬節的聖靈澆灌。',
        en: 'The two angels gently turned the disciples’ gaze from passive longing to active hope: the same Jesus will return in glory just as He ascended. Full of great joy (Luke 24:52), the disciples returned to Jerusalem to pray together until Pentecost.',
      },
    ],
  },
};
