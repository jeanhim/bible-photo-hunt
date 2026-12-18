export default {
  id: 'peter-heals-lame-man',
  title: {
    zh: '彼得與約翰在美門醫治瘸腿的人',
    en: 'Peter and John Heal the Lame Man at the Beautiful Gate',
  },
  subtitle: {
    zh: '找出左圖中 8 處與《使徒行傳》3 章記載不符的細節',
    en: 'Spot 8 inaccuracies on the left that conflict with Acts 3',
  },
  scriptureRef: {
    zh: '使徒行傳 3:1–10',
    en: 'Acts 3:1–10',
  },
  categories: {
    book: 'acts',
    characters: ['peter', 'john', 'disciples'],
    place: 'jerusalem',
    era: 'early-church',
  },
  images: {
    wrong: 'assets/scenes/peter-heals-lame-man/wrong.webp',
    right: 'assets/scenes/peter-heals-lame-man/right.webp',
  },
  differences: [
    {
      id: 'cctv-arch',
      x: 14,
      y: 17,
      rx: 6,
      ry: 10.5,
      title: { zh: '左上石拱門懸掛的器具', en: 'Fixtures Under Upper-Left Arch' },
      wrong: {
        zh: '左圖拱頂裝著白色圓頂現代 CCTV 監視器攝影機與發光綠色「OPEN」招牌',
        en: 'Left mounts a white dome CCTV security camera and green LED "OPEN" sign',
      },
      right: {
        zh: '右圖是耶路撒冷聖殿石拱門下垂掛的溫馨古典銅製吊油燈',
        en: 'Right hangs a warm traditional brass oil lamp beneath the limestone arch',
      },
      verse: { zh: '使徒行傳 3:1–2', en: 'Acts 3:1–2' },
    },
    {
      id: 'slidingdoors-gate',
      x: 50.5,
      y: 34.5,
      rx: 9.5,
      ry: 24.5,
      title: { zh: '中間聖殿門廊的大門樣式', en: 'Doors of the Beautiful Gate' },
      wrong: {
        zh: '左圖換成現代商場常見的透明玻璃自動感應滑門與感應橫桿',
        en: 'Left replaces the gate with modern automatic sliding glass mall doors',
      },
      right: {
        zh: '右圖為聖殿聞名的宏偉雕花哥林多銅製雙開「美門」',
        en: 'Right displays the ornate hammered Corinthian bronze Beautiful Gate doors',
      },
      verse: { zh: '使徒行傳 3:2, 10', en: 'Acts 3:2, 10' },
    },
    {
      id: 'qrkiosk-wall',
      x: 89,
      y: 46.5,
      rx: 4,
      ry: 7,
      title: { zh: '右側石牆拱龕裡擺放的物品', en: 'Item Inside Right Wall Niche' },
      wrong: {
        zh: '左圖石龕裡放著一台寫著「DONATE」的藍色現代 QR Code 數位掃碼捐款機',
        en: 'Left puts a blue digital "DONATE" QR-code touchscreen payment kiosk',
      },
      right: {
        zh: '右圖為古樸雕紋的傳統紅陶大香爐寶瓶',
        en: 'Right holds a carved ancient terracotta temple urn inside the niche',
      },
      verse: { zh: '使徒行傳 3:6', en: 'Acts 3:6' },
    },
    {
      id: 'doctorcoat-peter',
      x: 27.5,
      y: 65,
      rx: 8.5,
      ry: 13.5,
      title: { zh: '使徒彼得身上穿的服裝', en: "Apostle Peter's Attire" },
      wrong: {
        zh: '左圖彼得穿上白色現代醫生白袍，脖子上還掛著銀色醫療聽診器',
        en: 'Left dresses Peter in a white doctor lab coat with a silver stethoscope',
      },
      right: {
        zh: '右圖彼得穿著樸素藍袍披巾，伸手扶起瘸腿者宣告「金銀我都沒有」',
        en: 'Right shows Peter in humble blue Galilean robes extending a helping hand',
      },
      verse: { zh: '使徒行傳 3:6–7', en: 'Acts 3:6–7' },
    },
    {
      id: 'firstaid-john',
      x: 43,
      y: 64,
      rx: 9.5,
      ry: 12,
      title: { zh: '使徒約翰雙手中拿著的物件', en: "Items in Apostle John's Hands" },
      wrong: {
        zh: '左圖約翰右手提著紅十字白色現代醫藥急救箱，左手拿著金屬病歷夾板',
        en: 'Left gives John a white red-cross first-aid box and metal clipboard',
      },
      right: {
        zh: '右圖約翰張開雙手微笑見證主耶穌基督之名所行的醫治神蹟',
        en: 'Right depicts John lifting empty hands joyfully beside Peter',
      },
      verse: { zh: '使徒行傳 3:1, 4, 6', en: 'Acts 3:1, 4, 6' },
    },
    {
      id: 'pogostick-leaping',
      x: 62,
      y: 73,
      rx: 10,
      ry: 17.5,
      title: { zh: '得醫治的瘸腿者如何跳起讚美', en: 'How the Healed Man Leaps' },
      wrong: {
        zh: '左圖他腳踩著一根紅黃配色的現代彈簧跳跳桿（Pogo Stick）往上彈跳',
        en: 'Left puts him bouncing on a red-and-yellow modern spring pogo stick',
      },
      right: {
        zh: '右圖應驗「他的腳和踝子骨立刻健壯了，就跳起來，站著，又行走」，赤足跳躍讚美神',
        en: 'Right shows him leaping barefoot with newly strengthened ankles in praise',
      },
      verse: { zh: '使徒行傳 3:7–8', en: 'Acts 3:7–8' },
    },
    {
      id: 'wheelchair-mat',
      x: 21,
      y: 81.5,
      rx: 18.5,
      ry: 16,
      title: { zh: '左下角台階旁的代步物品', en: 'Items at Bottom-Left Steps' },
      wrong: {
        zh: '左圖台階旁停著一台藍銀色可折疊的現代金屬輪椅',
        en: 'Left parks a modern foldable blue-and-silver metal wheelchair by steps',
      },
      right: {
        zh: '右圖為素樸的捲邊草蓆、兩根木製枴杖與討飯用的小陶碗',
        en: 'Right rests a woven straw begging mat, wooden crutches, and clay bowl',
      },
      verse: { zh: '使徒行傳 3:2, 5', en: 'Acts 3:2, 5' },
    },
    {
      id: 'piggybank-basket',
      x: 86,
      y: 85.5,
      rx: 11,
      ry: 11.5,
      title: { zh: '右下角地面擺放的物品', en: 'Items at Bottom-Right Courtyard' },
      wrong: {
        zh: '左圖地上放著一隻插滿綠色紙鈔與信用卡的粉紅現代小豬撲滿',
        en: 'Left sets a pink piggy bank overflowing with paper bills and credit cards',
      },
      right: {
        zh: '右圖擺放著手工編織草籃、紅陶水壺與折好的禱告巾',
        en: 'Right displays a woven basket, terracotta jug, and folded prayer shawl',
      },
      verse: { zh: '使徒行傳 3:6', en: 'Acts 3:6' },
    },
  ],
  completionStudy: {
    passageRef: {
      zh: '使徒行傳 3:6–8（和合本）',
      en: 'Acts 3:6–8 (Summary / Public Domain)',
    },
    passages: [
      {
        ref: { zh: '使徒行傳 3:6–7', en: 'Acts 3:6–7' },
        zh: '「彼得說：『金銀我都沒有，只把我所有的給你：我奉拿撒勒人耶穌基督的名，叫你起來行走！』於是拉著他的右手，扶他起來；他的腳和踝子骨立刻健壯了。」',
        en: '"Peter said: Silver and gold I have none, but what I have I give you—in the name of Jesus Christ of Nazareth, rise up and walk! Taking him by the right hand, Peter lifted him up, and instantly the man’s feet and ankles grew strong."',
      },
      {
        ref: { zh: '使徒行傳 3:8–9', en: 'Acts 3:8–9' },
        zh: '「就跳起來，站著，又行走，同他們進了殿，走著，跳著，讚美神。百姓都看見他行走，讚美神。」',
        en: '"He leaped up, stood, and began to walk, entering the temple courts with them—walking and jumping and praising God as all the people looked on in wonder."',
      },
    ],
    commentaryTitle: {
      zh: '經文與歷史背景解說',
      en: 'Scripture & Historical Commentary',
    },
    commentary: [
      {
        heading: { zh: '申初禱告的時候與宏偉的「美門」', en: 'The Hour of Prayer & the Corinthian Bronze Beautiful Gate' },
        zh: '「申初」約為下午三點猶太人獻晚祭與禱告的時刻。這名生來瘸腿的人（年過四十，徒 4:22）天天被人抬到香客眾多的聖殿「美門」外求賙濟。據猶太史學家約瑟夫記載，美門以極珍貴的哥林多銅打造、高約二十多公尺，金碧輝煌，與門外卑微無助的乞丐形成強烈對比。',
        en: 'At 3 p.m., the afternoon hour of prayer, crowds streamed through the Temple’s "Beautiful Gate"—described by Josephus as towering Corinthian bronze doors gleaming richer than gold. Outside that dazzling gate sat a man lame from birth for over forty years.',
      },
      {
        heading: { zh: '「金銀我都沒有，只把我所有的給你」：耶穌基督之名', en: '"Silver and Gold Have I None": Power in the Name of Jesus' },
        zh: '乞丐原只盼望得到幾枚銅錢度日，彼得與約翰卻定睛看他，坦然說出「金銀我都沒有」，並奉「拿撒勒人耶穌基督的名」拉他起來。教會最寶貴的資產從來不是世上的金錢權勢，而是復活主耶穌基督親自同在並賜下整全生命的救恩大能。',
        en: 'The beggar hoped only for a few coins, yet Peter and John offered something far greater than money: full restoration through the name of the risen Jesus Christ. The church’s true treasure is never wealth or status, but the living power of Christ.',
      },
      {
        heading: { zh: '走著、跳著、讚美神：將一切榮耀單單歸給主', en: 'Walking, Leaping & Praising God: Pointing Spectators to Christ' },
        zh: '醫治神蹟發生後，這名從未走過路的人「走著、跳著、讚美神」，引起全院百姓驚訝聚攏。彼得立刻抓住機會在所羅門廊下講道，澄清這神蹟不是靠使徒自己的能力或虔誠，乃是因信神所高舉的聖者耶穌之名（徒 3:12, 16），那天男丁信主數目便增至約五千人。',
        en: 'Once healed, the man walked and leaped inside the Temple praising God—not glorifying Peter and John, who quickly told the amazed crowd that faith in Jesus’s name alone had made the man completely whole (Acts 3:16).',
      },
    ],
  },
};
