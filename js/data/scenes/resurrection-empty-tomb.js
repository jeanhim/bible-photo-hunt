export default {
  id: 'resurrection-empty-tomb',
  title: {
    zh: '復活清晨：空墳墓與馬利亞見復活主',
    en: 'The Empty Tomb on Resurrection Morning',
  },
  subtitle: {
    zh: '找出左圖中 8 處與《約翰福音》20 章及《馬太福音》28 章記載不符的細節',
    en: 'Spot 8 inaccuracies on the left that conflict with John 20 & Matthew 28',
  },
  scriptureRef: {
    zh: '約翰福音 20:1–18；馬太福音 28:1–10',
    en: 'John 20:1–18; Matthew 28:1–10',
  },
  categories: {
    book: 'john',
    characters: ['jesus', 'mary-magdalene', 'angel'],
    place: 'jerusalem',
    era: 'gospels',
  },
  images: {
    wrong: 'assets/scenes/resurrection-empty-tomb/wrong.webp',
    right: 'assets/scenes/resurrection-empty-tomb/right.webp',
  },
  differences: [
    {
      id: 'plane-balloon',
      x: 76.5,
      y: 14,
      rx: 14.5,
      ry: 10,
      title: { zh: '右上方黎明天空中的飛行物', en: 'Aircraft in Sunrise Sky' },
      wrong: {
        zh: '左圖朝霞雲端飛過紅色現代螺旋槳小飛機與彩色條紋熱氣球',
        en: 'Left adds a red propeller airplane and a striped hot-air balloon',
      },
      right: {
        zh: '右圖為寧靜祥和的耶路撒冷黎明金色晨光與彩雲',
        en: 'Right shows a serene golden dawn sky glowing over Jerusalem',
      },
      verse: { zh: '約翰福音 20:1', en: 'John 20:1' },
    },
    {
      id: 'vault-door',
      x: 51.5,
      y: 54.5,
      rx: 12,
      ry: 19.5,
      title: { zh: '墓穴門口滾開的巨大圓形物', en: 'Rolled-Away Tomb Entrance Door' },
      wrong: {
        zh: '左圖換成附轉盤密碼鎖與厚重鋼栓的銀色銀行金庫圓形鋼門',
        en: 'Left replaces the stone with a gleaming silver steel bank-vault door',
      },
      right: {
        zh: '右圖為古代鑿刻的厚重圓形石灰岩巨石墓門',
        en: 'Right displays the massive round carved limestone tomb stone',
      },
      verse: { zh: '約翰福音 20:1', en: 'John 20:1' },
    },
    {
      id: 'lantern-flashlight',
      x: 31,
      y: 60.5,
      rx: 7.5,
      ry: 11,
      title: { zh: '空墳墓內天使身旁的照明器具', en: 'Lights Inside the Tomb' },
      wrong: {
        zh: '左圖天使捧著發光黃色現代 LED 露營燈，石階上放著黑色手電筒',
        en: 'Left puts a glowing yellow camping lantern and a black flashlight inside',
      },
      right: {
        zh: '右圖天使本身散發柔和聖潔榮光，並無任何現代燈具',
        en: 'Right radiates soft heavenly light with no modern lanterns or flashlights',
      },
      verse: { zh: '約翰福音 20:12', en: 'John 20:12' },
    },
    {
      id: 'towels-hangers',
      x: 23,
      y: 67,
      rx: 6.5,
      ry: 6.5,
      title: { zh: '墓內石台上折疊的布巾', en: 'Cloths on the Tomb Slab' },
      wrong: {
        zh: '左圖換成彩色條紋現代浴巾疊與兩支塑膠衣架',
        en: 'Left swaps the linens for striped modern bath towels and plastic hangers',
      },
      right: {
        zh: '右圖整齊放置著純白乾淨的細麻布裹屍巾',
        en: 'Right shows neatly folded pure white linen grave cloths glowing gently',
      },
      verse: { zh: '約翰福音 20:6–7', en: 'John 20:6–7' },
    },
    {
      id: 'caution-tape',
      x: 6.5,
      y: 64.5,
      rx: 6.4,
      ry: 6,
      title: { zh: '左側石拱門柱上的警戒帶', en: 'Tape on Left Archway Pillar' },
      wrong: {
        zh: '左圖石門柱拉著黃黑條紋「DO NOT CROSS」現代警戒線',
        en: 'Left stretches yellow-and-black "DO NOT CROSS" tape across the pillar',
      },
      right: {
        zh: '右圖為爬滿橄欖枝與野花的古樸長苔石門柱',
        en: 'Right shows only mossy stone wrapped in wild vines and olive leaves',
      },
      verse: { zh: '馬太福音 28:2–3', en: 'Matthew 28:2–3' },
    },
    {
      id: 'perfume-bag',
      x: 61,
      y: 69,
      rx: 7,
      ry: 12.5,
      title: { zh: '抹大拉的馬利亞隨身攜帶的物件', en: "Mary Magdalene's Items" },
      wrong: {
        zh: '左圖馬利亞拿著粉紅玻璃現代噴霧香水瓶，手腕提著彩色紙提袋',
        en: 'Left swaps in a pink spray perfume bottle and colorful shopping bag',
      },
      right: {
        zh: '右圖馬利亞雙手捧著素雅的古代玉膏香料瓶',
        en: 'Right shows her cradling a simple alabaster spice jar',
      },
      verse: { zh: '約翰福音 20:11, 16', en: 'John 20:11, 16' },
    },
    {
      id: 'lawnmower-hoes',
      x: 92,
      y: 70,
      rx: 7.8,
      ry: 10.5,
      title: { zh: '復活耶穌右側樹樁旁的園藝工具', en: 'Tools Beside the Tree Stump' },
      wrong: {
        zh: '左圖樹樁旁停著一台紅色現代推式割草機',
        en: 'Left parks a bright red modern gas push lawnmower by the stump',
      },
      right: {
        zh: '右圖為兩把倚靠樹樁的傳統木柄園藝鋤頭',
        en: 'Right leans two simple wooden garden hoes against the tree stump',
      },
      verse: { zh: '約翰福音 20:15', en: 'John 20:15' },
    },
    {
      id: 'wateringcan-lights',
      x: 83,
      y: 87,
      rx: 16.8,
      ry: 12,
      title: { zh: '右下百合花叢與石徑旁的物件', en: 'Items Among Foreground Lilies' },
      wrong: {
        zh: '左圖多了藍色現代塑膠澆花壺與兩盞太陽能金屬草坪燈',
        en: 'Left adds a blue plastic watering can and two solar pathway stake lights',
      },
      right: {
        zh: '右圖只有盛開的潔白百合花、小野花與天然庭園石板路',
        en: 'Right shows blooming white lilies, wildflowers, and stepping stones',
      },
      verse: { zh: '約翰福音 20:15–17', en: 'John 20:15–17' },
    },
  ],
  completionStudy: {
    passageRef: {
      zh: '約翰福音 20:14–18；馬太福音 28:5–6（和合本）',
      en: 'John 20:14–18; Matthew 28:5–6 (Summary / Public Domain)',
    },
    passages: [
      {
        ref: { zh: '馬太福音 28:5–6', en: 'Matthew 28:5–6' },
        zh: '「天使對婦女說：『不要害怕！我知道你們是尋找那釘十字架的耶穌。他不在這裡，照他所說的，已經復活了。』」',
        en: '"The angel told the women not to be afraid, for Jesus who was crucified is not here—he has risen, just as he said."',
      },
      {
        ref: { zh: '約翰福音 20:16–18', en: 'John 20:16–18' },
        zh: '「耶穌說：『馬利亞。』馬利亞就轉過來，用希伯來話對他說：『拉波尼！』……抹大拉的馬利亞就去告訴門徒說：『我已經看見了主。』」',
        en: '"Jesus called her by name: Mary! Turning around, she cried out Rabboni (Teacher). She then ran to tell the disciples: I have seen the Lord!"',
      },
    ],
    commentaryTitle: {
      zh: '經文與歷史背景解說',
      en: 'Scripture & Historical Commentary',
    },
    commentary: [
      {
        heading: {
          zh: '「石頭已經滾開」：沒有任何門能關住復活主',
          en: 'The Stone Rolled Away',
        },
        zh: '第一世紀猶太岩洞墓穴常以厚重圓石沿石槽封住洞口。復活清晨天還黑時，圓石已被滾開——不是為了讓耶穌出來，而是讓門徒與婦女親眼見證：死亡已經被得勝的救主勝過。',
        en: 'First-century rock-cut tombs were sealed with heavy rolling limestone disks. On resurrection morning the stone was rolled away so witnesses could step inside and see that death could not hold Jesus.',
      },
      {
        heading: {
          zh: '為什麼馬利亞起初以為祂是「看園的」？',
          en: 'Why Mary First Mistook Him for the Gardener',
        },
        zh: '抹大拉的馬利亞滿眼淚水站在清晨昏暗的橄欖花園裡，直到耶穌溫柔地喚出她的名字「馬利亞」，她才立刻認出熟悉的聲音。正如耶穌曾說：「好牧人按著名叫自己的羊，羊也認識他的聲音。」',
        en: 'Through tears at dawn in a quiet garden, Mary failed to recognize Jesus visually—until he spoke her name with familiar tenderness. The Good Shepherd calls his own by name.',
      },
      {
        heading: {
          zh: '復活的第一位見證人',
          en: 'The First Witness of the Resurrection',
        },
        zh: '耶穌把宣告復活的第一份榮耀使命交託給忠心守候的抹大拉的馬利亞。從那天清晨起，「我已經看見了主」成了基督信仰最核心的盼望與喜樂根基。',
        en: 'Jesus entrusted the first announcement of his resurrection to devoted Mary Magdalene. Her joyful message—"I have seen the Lord!"—remains the beating heart of Christian hope.',
      },
    ],
  },
};
