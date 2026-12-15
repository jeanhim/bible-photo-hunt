export default {
  id: 'jacobs-ladder',
  title: {
    zh: '雅各的伯特利天梯',
    en: "Jacob's Ladder at Bethel",
  },
  subtitle: {
    zh: '找出左圖中 8 處與《創世記》28 章記載不符的細節',
    en: 'Spot 8 inaccuracies on the left that conflict with Genesis 28',
  },
  scriptureRef: {
    zh: '創世記 28:10–19',
    en: 'Genesis 28:10–19',
  },
  categories: {
    book: 'genesis',
    characters: ['jacob', 'angel'],
    place: 'bethel',
    era: 'patriarchs',
  },
  images: {
    wrong: 'assets/scenes/jacobs-ladder/wrong.webp',
    right: 'assets/scenes/jacobs-ladder/right.webp',
  },
  differences: [
    {
      id: 'satellite-moon',
      x: 19,
      y: 19,
      rx: 12.5,
      ry: 12,
      title: { zh: '夜晚高掛空中的景物', en: 'Object in the Night Sky' },
      wrong: {
        zh: '左圖左上夜空懸浮著張開藍色太陽能板的現代銀色人造衛星',
        en: 'Left places a modern metallic space satellite with solar panels in the sky',
      },
      right: {
        zh: '右圖為寧靜繁星與發光的彎月照耀伯特利曠野夜晚',
        en: 'Right depicts a glowing crescent moon and stars over ancient Bethel',
      },
      verse: { zh: '創世記 28:11', en: 'Genesis 28:11' },
    },
    {
      id: 'astronauts-angels',
      x: 62,
      y: 31,
      rx: 14.5,
      ry: 16,
      title: { zh: '梯子上上下往來的使者', en: 'Figures Ascending & Descending' },
      wrong: {
        zh: '左圖穿白色太空衣並背著噴射背包的兩位太空人在梯旁攀行',
        en: 'Left shows two astronauts in white spacesuits and rocket jetpacks',
      },
      right: {
        zh: '右圖是耶和華的使者「在梯子上，上去下來」守護雅各',
        en: 'Right shows angels of God with white wings ascending and descending',
      },
      verse: { zh: '創世記 28:12', en: 'Genesis 28:12' },
    },
    {
      id: 'escalator-ladder',
      x: 59,
      y: 62,
      rx: 9.5,
      ry: 13,
      title: { zh: '連接天地之間的階梯', en: 'Stairway Between Earth and Heaven' },
      wrong: {
        zh: '左圖是附帶黑色扶手與不鏽鋼踏階的現代電動手扶梯',
        en: 'Left installs a modern metallic shopping-mall escalator with handrails',
      },
      right: {
        zh: '右圖為「一個梯子立在地上，梯子的頭頂著天」的金色木天梯',
        en: 'Right portrays the radiant golden wooden ladder set up on earth to heaven',
      },
      verse: { zh: '創世記 28:12', en: 'Genesis 28:12' },
    },
    {
      id: 'tent-wilderness',
      x: 17,
      y: 56,
      rx: 14,
      ry: 12.5,
      title: { zh: '伯特利山坡上的宿處', en: 'Hillside Around Bethel' },
      wrong: {
        zh: '左圖山坡搭著一頂配掛發光露營燈的紅色現代露營帳篷',
        en: 'Left adds a bright red modern dome camping tent with an electric lantern',
      },
      right: {
        zh: '右圖只是路斯城外荒涼安靜的野外草坡與低矮灌木',
        en: 'Right shows open quiet wilderness hills with simple shrubs and rocks',
      },
      verse: { zh: '創世記 28:11, 19', en: 'Genesis 28:11, 19' },
    },
    {
      id: 'pillow-blanket-stone',
      x: 40,
      y: 80,
      rx: 14,
      ry: 8,
      title: { zh: '雅各睡覺的枕頭與被褥', en: "Jacob's Pillow and Bedding" },
      wrong: {
        zh: '左圖雅各頭枕粉白條紋軟枕頭，身上還蓋著舒適的藍色棉被',
        en: 'Left gives Jacob a striped bedroom pillow and a cozy blue quilted blanket',
      },
      right: {
        zh: '右圖雅各遠行露宿，直接「拾起那地方的一塊石頭枕在頭下」躺臥',
        en: 'Right shows Jacob sleeping outdoors with his head resting on a rough field stone',
      },
      verse: { zh: '創世記 28:11', en: 'Genesis 28:11' },
    },
    {
      id: 'clock-phone-waterskin',
      x: 19,
      y: 89,
      rx: 11,
      ry: 8,
      title: { zh: '雅各身旁的隨行物品', en: "Items Beside Jacob's Bed" },
      wrong: {
        zh: '左圖草地上放著紅色雙鈴鬧鐘與螢幕亮著的現代智慧型手機',
        en: 'Left places a red twin-bell alarm clock and a glowing smartphone on grass',
      },
      right: {
        zh: '右圖為古時旅人使用的縫製皮革水袋與木頭牧羊手杖',
        en: 'Right shows a traditional leather waterskin and wooden walking staff',
      },
      verse: { zh: '創世記 28:10；32:10', en: 'Genesis 28:10; 32:10' },
    },
    {
      id: 'streetlamp-olive',
      x: 85,
      y: 47,
      rx: 10,
      ry: 16,
      title: { zh: '右側山坡上的景觀', en: 'Right Hillside Landmark' },
      wrong: {
        zh: '左圖右側立著發亮現代鐵製路燈柱與藍色高速公路標誌牌',
        en: 'Left puts up a glowing iron streetlamp and blue highway directional sign',
      },
      right: {
        zh: '右圖為月光下一棵自然生長的古老橄欖樹與天然大石塊',
        en: 'Right shows an ancient gnarly olive tree and natural boulders in moonlight',
      },
      verse: { zh: '創世記 28:11', en: 'Genesis 28:11' },
    },
    {
      id: 'suitcases-oilflask',
      x: 79,
      y: 83,
      rx: 10.5,
      ry: 12.5,
      title: { zh: '右下角攜帶的行囊器皿', en: 'Travel Gear in Foreground' },
      wrong: {
        zh: '左圖地上放著貼滿貼紙的黃色與藍綠色現代滾輪硬殼行李箱',
        en: 'Left sits two colorful modern rolling hardshell suitcases with travel stickers',
      },
      right: {
        zh: '右圖是一個簡樸束口布包袱與晨起澆石為柱所用的小陶油瓶',
        en: 'Right displays a simple cloth travel sack and terracotta olive-oil flask',
      },
      verse: { zh: '創世記 28:18', en: 'Genesis 28:18' },
    },
  ],
  completionStudy: {
    passageRef: {
      zh: '創世記 28:11–16（和合本）',
      en: 'Genesis 28:11–16 (Summary / Public Domain)',
    },
    passages: [
      {
        ref: { zh: '創世記 28:11–12', en: 'Genesis 28:11–12' },
        zh: '「到了一個地方，因為太陽落了，就在那裡住宿，便拾起那地方的一塊石頭枕在頭下，在那裡躺臥睡了，夢見一個梯子立在地上，梯子的頭頂著天，有神的使者在梯子上，上去下來。」',
        en: '"He reached a certain place and stayed there all night because the sun had set. Taking one of the stones of the place, he put it under his head and lay down to sleep. And he dreamed of a stairway set upon the earth with its top reaching to heaven, and angels of God ascending and descending on it."',
      },
      {
        ref: { zh: '創世記 28:15–16', en: 'Genesis 28:15–16' },
        zh: '「『我也與你同在。你無論往哪裡去，我必保佑你，領你歸回這地，總不離棄你，直到我成全了向你所應許的。』雅各睡醒了，說：『耶和華真在這裡，我竟不知道！』」',
        en: '"I am with you and will watch over you wherever you go, and bring you back to this land; I will not leave you until I have fulfilled what I promised. When Jacob awoke from his sleep he said, Surely the LORD is in this place, and I did not know it!"',
      },
    ],
    commentaryTitle: {
      zh: '經文與歷史背景解說',
      en: 'Scripture & Historical Commentary',
    },
    commentary: [
      {
        heading: { zh: '曠野的石枕頭：孤單逃亡中的遇見', en: 'A Stone Pillow in the Wilderness: Grace in Exile' },
        zh: '雅各當時因騙取長子祝福、躲避哥哥以掃追殺而獨自逃往巴旦亞蘭。夜間露宿在名為路斯的荒郊，身無帳篷與軟枕，只能拾起野外石頭當枕頭。就在人看來最孤單軟弱、前路未卜的曠野夜晚，神主動向這位不完美的逃亡者顯現並重申亞伯拉罕之約。',
        en: 'Fleeing alone from his brother Esau without shelter or comfort, Jacob slept outdoors on a hard stone near Luz. Precisely when he felt most isolated and undeserving, God initiated an encounter of grace and reaffirmed the covenant promises.',
      },
      {
        heading: { zh: '伯特利——「神的殿」與天門的記號', en: 'Bethel ("House of God") & The Stairway Between Worlds' },
        zh: '這座頂天立地的天梯說明並非人靠自己的能力攀登至高天，而是神主動敞開天地相通的道路，差派使者護衛祂所揀選的子民。次日清晨，雅各把昨晚枕頭用的石頭立作柱子、澆油在上面，給這地方改名為「伯特利」（Bethel），意思是「神的殿」。',
        en: 'The ladder bridging earth and sky revealed that heaven reaches down to earth, not human merit climbing up. At dawn Jacob stood his stone pillow upright as a memorial pillar, poured olive oil over it, and renamed the place Bethel—"House of God."',
      },
      {
        heading: { zh: '預表耶穌基督：真正連接天地的橋樑', en: 'Foreshadowing Christ: The True Way to Heaven' },
        zh: '新約約翰福音 1:51 中，耶穌親自將雅各的天梯指向自己：「你們將要看見天開了，神的使者上去下來在人子身上。」基督正是那位使有限的人能與聖潔神相交的唯一中保，確保我們無論走到何處都有神「同在與不離棄」的應許。',
        en: 'In John 1:51, Jesus identified Himself as the fulfillment of Jacob’s vision—heaven opening with angels ascending and descending upon the Son of Man. Through Christ, God stays present with His people wherever their journey leads.',
      },
    ],
  },
};
