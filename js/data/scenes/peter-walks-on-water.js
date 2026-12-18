export default {
  id: 'peter-walks-on-water',
  title: {
    zh: '彼得履海見主',
    en: 'Peter Walks on Water',
  },
  subtitle: {
    zh: '找出左圖中 8 處與《馬太福音》14 章記載不符的細節',
    en: 'Spot 8 inaccuracies on the left that conflict with Matthew 14',
  },
  scriptureRef: {
    zh: '馬太福音 14:22–33',
    en: 'Matthew 14:22–33',
  },
  categories: {
    book: 'matthew',
    characters: ['jesus', 'peter', 'disciples'],
    place: 'sea-of-galilee',
    era: 'gospels',
  },
  images: {
    wrong: 'assets/scenes/peter-walks-on-water/wrong.webp',
    right: 'assets/scenes/peter-walks-on-water/right.webp',
  },
  differences: [
    {
      id: 'wifi-sky',
      x: 82.5,
      y: 15.5,
      rx: 6.5,
      ry: 8,
      title: { zh: '右上夜空發光的圖案', en: 'Glowing Symbol in Night Sky' },
      wrong: {
        zh: '左圖夜空亮起發藍光的現代 Wi-Fi 無線網路訊號與綠色電池電量圖示',
        en: 'Left lights up neon cyan Wi-Fi signal bars and a green battery icon',
      },
      right: {
        zh: '右圖是加利利海四更天夜空中靜靜高掛的發光彎月與璀璨星光',
        en: 'Right displays a luminous crescent moon and twinkling stars in night sky',
      },
      verse: { zh: '馬太福音 14:25', en: 'Matthew 14:25' },
    },
    {
      id: 'submarine-sea',
      x: 87.5,
      y: 42.5,
      rx: 9,
      ry: 5.5,
      title: { zh: '右方遠處海平面的景物', en: 'Object on Distant Right Horizon' },
      wrong: {
        zh: '左圖遠海平線上浮出了一艘亮黃色現代潛水艇與潛望鏡',
        en: 'Left surfaces a bright yellow modern submarine with periscope on horizon',
      },
      right: {
        zh: '右圖只有映著月光的深藍夜海與遠處靜謐的加利利山岸',
        en: 'Right shows only moonlit dark-blue water and quiet Galilean hills',
      },
      verse: { zh: '馬太福音 14:24–25', en: 'Matthew 14:24–25' },
    },
    {
      id: 'lifeguard-disciples',
      x: 20,
      y: 45,
      rx: 12,
      ry: 11.5,
      title: { zh: '左側木船上門徒們的裝備', en: "Disciples' Gear in Left Boat" },
      wrong: {
        zh: '左圖船上三位門徒戴著藍黃條紋現代泳帽，手裡還抱著紅白救生魚雷浮標',
        en: 'Left puts striped swim caps on the disciples holding lifeguard tubes',
      },
      right: {
        zh: '右圖門徒們頂著風浪趴在木船邊，滿臉驚奇伸手指著走向耶穌的彼得',
        en: 'Right shows the disciples gripping the boat side in awe as Peter steps out',
      },
      verse: { zh: '馬太福音 14:26–27', en: 'Matthew 14:26–27' },
    },
    {
      id: 'surfboard-peter',
      x: 41.5,
      y: 81,
      rx: 14,
      ry: 5,
      title: { zh: '彼得雙腳所踏的海面位置', en: "Beneath Peter's Feet on Water" },
      wrong: {
        zh: '左圖彼得雙腳踩在一塊粉紅配黃色條紋的現代衝浪板上滑浪',
        en: 'Left places a neon-pink-and-yellow striped surfboard under Peter’s feet',
      },
      right: {
        zh: '右圖應驗「彼得就從船上下去，在水面上走，要到耶穌那裡去」，赤腳踏浪而行',
        en: 'Right fulfills Scripture as Peter walks barefoot directly on the waves',
      },
      verse: { zh: '馬太福音 14:29', en: 'Matthew 14:29' },
    },
    {
      id: 'paddleboard-jesus',
      x: 69,
      y: 79.5,
      rx: 14.5,
      ry: 6.5,
      title: { zh: '耶穌雙腳所站立的水面位置', en: "Beneath Jesus' Feet on Water" },
      wrong: {
        zh: '左圖耶穌腳下踩著一塊藍白相間的現代充氣立槳滑板（SUP）',
        en: 'Left puts a blue-and-white inflatable paddleboard under Jesus’s feet',
      },
      right: {
        zh: '右圖耶穌「在海面上走」迎向門徒，赤足安穩站在發光的水波之上',
        en: 'Right depicts Jesus walking barefoot directly atop the shimmering sea',
      },
      verse: { zh: '馬太福音 14:25', en: 'Matthew 14:25' },
    },
    {
      id: 'buoy-waves',
      x: 91,
      y: 62.5,
      rx: 5.5,
      ry: 9.5,
      title: { zh: '右側翻湧海浪上的設施', en: 'Object in Right Waves' },
      wrong: {
        zh: '左圖海浪間漂浮著一座頂端閃爍紅光的橘白色現代海上航標浮筒',
        en: 'Left bobs an orange-and-white maritime navigation buoy with red light',
      },
      right: {
        zh: '右圖為夜間翻滾起白沫的純淨加利利海波浪',
        en: 'Right shows only churning white-capped nocturnal Sea of Galilee waves',
      },
      verse: { zh: '馬太福音 14:24', en: 'Matthew 14:24' },
    },
    {
      id: 'beachball-waves',
      x: 27,
      y: 88,
      rx: 9,
      ry: 8.5,
      title: { zh: '左下浪花上漂浮的物件', en: 'Items in Bottom-Left Waves' },
      wrong: {
        zh: '左圖海面上漂著紅白藍充氣海灘球與一條螢光綠色泡棉浮力棒',
        en: 'Left floats a striped inflatable beach ball and green foam pool noodle',
      },
      right: {
        zh: '右圖只有船頭撞擊激起的深青色水波與白色浪花',
        en: 'Right keeps only dark-teal swirling wave foam in front of the boat bow',
      },
      verse: { zh: '馬太福音 14:24', en: 'Matthew 14:24' },
    },
    {
      id: 'scubagear-waves',
      x: 85,
      y: 86,
      rx: 12.5,
      ry: 10.5,
      title: { zh: '右下海浪中漂浮的裝備', en: 'Gear in Bottom-Right Waves' },
      wrong: {
        zh: '左圖水面浮著黃色現代潛水氧氣瓶、藍色潛水蛙鏡與一對紅色蛙鞋',
        en: 'Left floats a yellow scuba oxygen tank, blue snorkel mask & red flippers',
      },
      right: {
        zh: '右圖為銀色月光斜映在深藍波浪上的閃爍水光',
        en: 'Right shows only silver moonlight reflections across dark foreground waves',
      },
      verse: { zh: '馬太福音 14:25', en: 'Matthew 14:25' },
    },
  ],
  completionStudy: {
    passageRef: {
      zh: '馬太福音 14:27–33（和合本）',
      en: 'Matthew 14:27–33 (Summary / Public Domain)',
    },
    passages: [
      {
        ref: { zh: '馬太福音 14:27–29', en: 'Matthew 14:27–29' },
        zh: '「耶穌連忙對他們說：『你們放心，是我，不要怕！』彼得說：『主，如果是你，請叫我從水面上走到你那裡去。』耶穌說：『你來吧。』彼得就從船上下去，在水面上走，要到耶穌那裡去。」',
        en: '"But Jesus immediately said to them: Take courage! It is I. Don’t be afraid. Lord, if it’s you, Peter replied, tell me to come to you on the water. Come, he said. Then Peter got down out of the boat, walked on the water and came toward Jesus."',
      },
      {
        ref: { zh: '馬太福音 14:30–33', en: 'Matthew 14:30–33' },
        zh: '「只因見風甚大，就害怕，將要沉下去，便喊著說：『主啊，救我！』耶穌趕緊伸手拉住他，說：『你這小信的人哪，為什麼疑惑呢？』他們上了船，風就住了。在船上的人都拜他，說：『你真是神的兒子了。』」',
        en: '"But when he saw the wind, he was afraid and, beginning to sink, cried out, Lord, save me! Immediately Jesus reached out his hand and caught him. You of little faith, he said, why did you doubt? And when they climbed into the boat, the wind died down. Then those who were in the boat worshiped him, saying, Truly you are the Son of God."',
      },
    ],
    commentaryTitle: {
      zh: '經文與歷史背景解說',
      en: 'Scripture & Historical Commentary',
    },
    commentary: [
      {
        heading: { zh: '夜裡四更天：在最黑暗時刻親近門徒的主', en: 'The Fourth Watch of the Night: Help When Strength Fails' },
        zh: '羅馬計時法的「夜裡四更天」約在凌晨三點至六點，門徒自傍晚划船至此已逆風苦戰整個黑夜。就在門徒筋疲力竭、甚至誤把耶穌當成鬼魂的時刻，主親自從海面上走來並宣告「是我（I AM），不要怕！」——提醒我們沒有任何風浪能攔阻主來到我們身邊。',
        en: 'The fourth watch (3–6 a.m.) meant the disciples had rowed against headwinds all night until exhaustion set in. At their darkest hour, Jesus walked across the raging lake and spoke the reassuring words "It is I—do not be afraid."',
      },
      {
        heading: { zh: '定睛在耶穌身上 vs. 看見風甚大就下沉', en: 'Fixing Eyes on Jesus vs. Watching the Wind' },
        zh: '只要彼得回應主「你來吧」的呼召並定睛望向耶穌，他竟真能跨出安穩的木船行走在水面上。但當他的目光從主轉向周圍的「風甚大」，懼怕便瞬間取代信心。幸好在信心動搖的瞬間，「主啊，救我！」立刻迎來耶穌趕緊伸手拉住他的恩典。',
        en: 'As long as Peter kept his eyes fixed on Jesus, he walked miraculously on the waves. When his focus shifted to the howling wind, fear pulled him down—yet even his short cry, "Lord, save me!" met Jesus’ immediate outstretched hand.',
      },
      {
        heading: { zh: '「你真是神的兒子了」：群體首次齊聲敬拜', en: '"Truly You Are the Son of God": First Corporate Worship' },
        zh: '前幾個月耶穌平靜風浪時，門徒曾彼此驚問「這到底是誰？」（可 4:41）；到了馬太福音 14:33，經歷主行走海面並救起彼得後，在船上的眾門徒首次齊聲俯伏敬拜宣告：「你真是神的兒子了！」信心就在一次次風浪與主的同在中被堅固成熟。',
        en: 'Earlier, calming a storm made the disciples ask, "Who is this?" (Mark 4:41). Here, after seeing Jesus tread the waves and rescue Peter, the entire boat bowed in worship with a clear confession: "Truly you are the Son of God."',
      },
    ],
  },
};
