export default {
  id: 'healing-the-paralytic',
  title: {
    zh: '四友拆屋頂缒下癱子得醫治',
    en: 'Jesus Heals the Paralytic',
  },
  subtitle: {
    zh: '找出左圖中 8 處與《馬可福音》2 章記載不符的細節',
    en: 'Spot 8 inaccuracies on the left that conflict with Mark 2',
  },
  scriptureRef: {
    zh: '馬可福音 2:1–12；路加福音 5:17–26',
    en: 'Mark 2:1–12; Luke 5:17–26',
  },
  categories: {
    book: 'mark',
    characters: ['jesus', 'disciples', 'paralytic'],
    place: 'capernaum',
    era: 'gospels',
  },
  images: {
    wrong: 'assets/scenes/healing-the-paralytic/wrong.webp',
    right: 'assets/scenes/healing-the-paralytic/right.webp',
  },
  differences: [
    {
      id: 'hardhats-winch',
      x: 51.5,
      y: 16,
      rx: 17.5,
      ry: 16,
      title: { zh: '屋頂上四位朋友的裝備', en: 'Gear on the Roof Above' },
      wrong: {
        zh: '左圖四位朋友都戴上黃色工地安全帽，並操作黃色電動捲揚吊車',
        en: 'Left puts yellow hard hats on the friends using a yellow electric winch',
      },
      right: {
        zh: '右圖四位朋友徒手合力拉著粗麻繩，將癱子穩穩缒進屋內',
        en: 'Right shows the friends lowering their friend manually with hemp ropes',
      },
      verse: { zh: '馬可福音 2:3–4', en: 'Mark 2:3–4' },
    },
    {
      id: 'solar-satellite',
      x: 89,
      y: 13.5,
      rx: 10.8,
      ry: 13.4,
      title: { zh: '右上方屋頂邊緣的設施', en: 'Fixtures on Upper-Right Roof' },
      wrong: {
        zh: '左圖屋頂裝設藍色現代太陽能板，下方平台架起白色衛星電視天線',
        en: 'Left installs blue solar panels and a white satellite TV dish on the roof',
      },
      right: {
        zh: '右圖為迦百農傳統泥磚平屋頂、陶瓦與曬乾的草捆',
        en: 'Right shows traditional clay roof tiles and dried straw bundles',
      },
      verse: { zh: '馬可福音 2:4', en: 'Mark 2:4' },
    },
    {
      id: 'gurney-iv',
      x: 53.5,
      y: 59.5,
      rx: 16,
      ry: 14.5,
      title: { zh: '缒降中的癱子所躺床具', en: 'Bed Suspended in Midair' },
      wrong: {
        zh: '左圖換成附護欄與滾輪的現代醫院病床擔架，上方還吊著點滴袋',
        en: 'Left replaces the mat with a wheeled hospital gurney and IV drip pole',
      },
      right: {
        zh: '右圖為輕便的編織草蓆褥子，四角綁著麻繩緩緩降下',
        en: 'Right lowers the man on a simple woven straw sleeping mat tied with ropes',
      },
      verse: { zh: '馬可福音 2:4, 11', en: 'Mark 2:4, 11' },
    },
    {
      id: 'ac-unit',
      x: 34,
      y: 46.5,
      rx: 7.5,
      ry: 8.5,
      title: { zh: '左上室內石牆壁龕的器具', en: 'Item on Upper-Left Interior Wall' },
      wrong: {
        zh: '左圖拱形壁龕變成白色壁掛式現代分離式冷氣機，還吹出冷風',
        en: 'Left mounts a white wall-mounted split air conditioner blowing cool air',
      },
      right: {
        zh: '右圖為溫暖照亮屋內的傳統紅陶油燈壁龕',
        en: 'Right glows softly with a traditional terracotta oil lamp in a niche',
      },
      verse: { zh: '馬可福音 2:2', en: 'Mark 2:2' },
    },
    {
      id: 'podium-mic',
      x: 46.5,
      y: 73.5,
      rx: 5.5,
      ry: 9.5,
      title: { zh: '耶穌木凳右前方的設施', en: 'Item Next to Jesus’s Bench' },
      wrong: {
        zh: '左圖多了一座附鵝頸麥克風的現代木製演講台',
        en: 'Left adds a modern wooden podium with a slender gooseneck microphone',
      },
      right: {
        zh: '右圖耶穌直接坐在矮木凳上講道，面前並無講台或麥克風',
        en: 'Right leaves the stone floor clear before Jesus on his low wooden bench',
      },
      verse: { zh: '馬可福音 2:2, 5', en: 'Mark 2:2, 5' },
    },
    {
      id: 'laptop-tablet-scribes',
      x: 73,
      y: 69.5,
      rx: 9.5,
      ry: 7.5,
      title: { zh: '右側兩位文士手中的物件', en: "Items in Scribes' Hands" },
      wrong: {
        zh: '左圖兩位文士各自捧著銀色筆記型電腦與發光平板電腦',
        en: 'Left gives the scribes a silver laptop and a glowing tablet with stylus',
      },
      right: {
        zh: '右圖兩位文士手持羊皮經卷與蘆葦筆低頭記錄議論',
        en: 'Right shows them holding rolled parchment scrolls and reed pens',
      },
      verse: { zh: '馬可福音 2:6', en: 'Mark 2:6' },
    },
    {
      id: 'vip-full-door',
      x: 18,
      y: 61,
      rx: 7.5,
      ry: 25.5,
      title: { zh: '左側擠滿人群門廊的設施', en: 'Fixtures at Crowded Doorway' },
      wrong: {
        zh: '左圖門楣掛著紅色霓虹「FULL」燈牌，地上拉起紅絨 VIP 排隊繩柱',
        en: 'Left mounts a glowing "FULL" sign and velvet queue stanchion ropes',
      },
      right: {
        zh: '右圖為自然敞開的樸素木門石框，擠滿渴慕聽道的百姓',
        en: 'Right shows an open plain doorway packed with eager local townsfolk',
      },
      verse: { zh: '馬可福音 2:2', en: 'Mark 2:2' },
    },
    {
      id: 'vacuums-floor',
      x: 61,
      y: 88,
      rx: 16.5,
      ry: 11.5,
      title: { zh: '前景石地板上擺放的物品', en: 'Items on Foreground Floor' },
      wrong: {
        zh: '左圖原本的陶罐與草蓆換成紅色拖式吸塵器與白色掃地機器人',
        en: 'Left places a red canister vacuum cleaner and white robot vacuum',
      },
      right: {
        zh: '右圖放著兩只樸素紅陶水罐與一捲編織草蓆',
        en: 'Right rests two terracotta water jars beside a rolled woven straw mat',
      },
      verse: { zh: '馬可福音 2:11–12', en: 'Mark 2:11–12' },
    },
  ],
  completionStudy: {
    passageRef: {
      zh: '馬可福音 2:4–5, 10–12（和合本）',
      en: 'Mark 2:4–5, 10–12 (Summary / Public Domain)',
    },
    passages: [
      {
        ref: { zh: '馬可福音 2:4–5', en: 'Mark 2:4–5' },
        zh: '「因為人多，不得近前，就把耶穌所在的房子，拆了房頂，既拆通了，就把癱子連所躺臥的褥子都縋下來。耶穌見他們的信心，就對癱子說：『小子，你的罪赦了。』」',
        en: '"Unable to reach Jesus because of the crowd, they uncovered the roof above him and lowered the mat the paralyzed man lay on. Seeing their faith, Jesus told the man his sins were forgiven."',
      },
      {
        ref: { zh: '馬可福音 2:11–12', en: 'Mark 2:11–12' },
        zh: '「『我吩咐你，起來，拿你的褥子回家去吧。』那人就起來，立刻拿著褥子，當眾人面前出去了，以致眾人都驚奇，歸榮耀與神。」',
        en: '"Jesus commanded him to rise, pick up his mat, and walk home. He immediately stood up and walked out before everyone, and they praised God in amazement."',
      },
    ],
    commentaryTitle: {
      zh: '經文與歷史背景解說',
      en: 'Scripture & Historical Commentary',
    },
    commentary: [
      {
        heading: {
          zh: '迦百農的平屋頂：為什麼能夠「拆通」？',
          en: 'How Friends Dug Through a Flat Roof',
        },
        zh: '第一世紀加利利石屋多為平屋頂，通常在橫樑上鋪設樹枝、蘆葦與夯實泥土，屋旁設有室外石階可登上屋頂。因此四位朋友才得以抬著輕便褥子爬上屋頂，撥開泥層與枝條把癱子縋下去。',
        en: 'First-century Galilean houses had flat roofs made of wooden beams overlaid with branches and packed clay, accessible by exterior stairs—making it practical for determined friends to dig an opening overhead.',
      },
      {
        heading: {
          zh: '「見他們的信心」：同心代求的力量',
          en: 'Seeing Their Faith Together',
        },
        zh: '經文特別強調耶穌看見的是「他們」（複數）的信心。癱子本身無力靠近耶穌，卻因四位不肯放棄的朋友協力拆頂抬入，不僅身體得著醫治，靈魂也先得著最寶貴的赦罪平安。',
        en: 'Mark highlights that Jesus saw "their" faith—plural. When one person cannot move forward alone, loyal friends who carry them to Jesus participate in miraculous grace.',
      },
      {
        heading: {
          zh: '先赦罪、後醫治：顯明彌賽亞的權柄',
          en: 'Authority Both to Forgive and to Heal',
        },
        zh: '文士心裡疑惑「除了神以外，誰能赦罪呢？」耶穌洞悉他們的心思，立刻叫癱子當眾「起來，拿你的褥子回家去」，用肉眼可見的醫治神蹟，印證祂同樣擁有赦免罪惡的屬天權柄。',
        en: 'While scribes quietly questioned who could forgive sins besides God, Jesus paired forgiveness with an instant visible healing—proving his divine authority over both soul and body.',
      },
    ],
  },
};
