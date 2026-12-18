export default {
  id: 'jesus-washes-disciples-feet',
  title: {
    zh: '耶穌為門徒洗腳',
    en: "Jesus Washes the Disciples' Feet",
  },
  subtitle: {
    zh: '找出左圖中 8 處與《約翰福音》13 章記載不符的細節',
    en: 'Spot 8 inaccuracies on the left that conflict with John 13',
  },
  scriptureRef: {
    zh: '約翰福音 13:1–17',
    en: 'John 13:1–17',
  },
  categories: {
    book: 'john',
    characters: ['jesus', 'peter', 'disciples'],
    place: 'jerusalem',
    era: 'gospels',
  },
  images: {
    wrong: 'assets/scenes/jesus-washes-disciples-feet/wrong.webp',
    right: 'assets/scenes/jesus-washes-disciples-feet/right.webp',
  },
  differences: [
    {
      id: 'handdryer-wall',
      x: 15.5,
      y: 24,
      rx: 6.5,
      ry: 8.5,
      title: { zh: '左上石壁神龕裡的物件', en: 'Fixture in Upper-Left Wall Niche' },
      wrong: {
        zh: '左圖石壁拱龕裡裝著一台白色現代感應擦手紙機與自動烘手機',
        en: 'Left mounts a white modern automatic paper towel dispenser in the niche',
      },
      right: {
        zh: '右圖是古樸溫暖燃燒著的傳統紅陶油燈',
        en: 'Right holds a warm flickering traditional terracotta clay oil lamp',
      },
      verse: { zh: '約翰福音 13:2, 30', en: 'John 13:2, 30' },
    },
    {
      id: 'skyscrapers-window',
      x: 85.5,
      y: 29,
      rx: 7,
      ry: 13.5,
      title: { zh: '右上石窗望出去的夜景', en: 'City View Outside Arched Window' },
      wrong: {
        zh: '左圖窗外聳立著閃耀霓虹燈招牌與塔吊的現代都市玻璃摩天大樓',
        en: 'Left views glowing modern glass skyscrapers and neon city signs at night',
      },
      right: {
        zh: '右圖為暮色下寧靜古樸的耶路撒冷石灰岩圓頂屋舍與橄欖樹',
        en: 'Right shows quiet ancient Jerusalem limestone domes and olive trees',
      },
      verse: { zh: '約翰福音 13:1–2', en: 'John 13:1–2' },
    },
    {
      id: 'fastfood-table',
      x: 84.5,
      y: 49,
      rx: 7.5,
      ry: 8.5,
      title: { zh: '後方餐桌右側擺放的食物', en: 'Food on Right Side of Back Table' },
      wrong: {
        zh: '左圖餐桌右側放著現代白色漢堡盒、紅色薯條盒與插吸管外帶飲料杯',
        en: 'Left sets a white burger box, red French fries carton, and takeout cup',
      },
      right: {
        zh: '右圖擺著逾越節筵席使用的古老陶碗、苦菜與葡萄酒杯',
        en: 'Right holds traditional Passover pottery bowls and simple wine goblets',
      },
      verse: { zh: '約翰福音 13:2, 26', en: 'John 13:2, 26' },
    },
    {
      id: 'bathrobes-disciples',
      x: 19.5,
      y: 53.5,
      rx: 16,
      ry: 20,
      title: { zh: '左側坐著的三位門徒裝扮', en: 'Three Seated Disciples on Left' },
      wrong: {
        zh: '左圖三位門徒改穿柔色現代水療浴袍，腳上穿著粉紅色兔耳朵室內拖鞋',
        en: 'Left dresses them in pastel spa bathrobes and pink bunny-ear slippers',
      },
      right: {
        zh: '右圖門徒們身著樸實古長袍、赤足或穿皮涼鞋安靜注視主耶穌服事',
        en: 'Right depicts the disciples in simple ancient tunics watching reverently',
      },
      verse: { zh: '約翰福音 13:4–5, 12', en: 'John 13:4–5, 12' },
    },
    {
      id: 'footspa-basin',
      x: 51.5,
      y: 83.5,
      rx: 9.5,
      ry: 7,
      title: { zh: '耶穌用來替門徒洗腳的盆具', en: 'Basin Used to Wash Feet' },
      wrong: {
        zh: '左圖耶穌面前擺著一台粉白配色、附電源線與數位面板的電動氣泡足浴機',
        en: 'Left puts a pink-and-white plug-in electric bubbling foot-spa massager',
      },
      right: {
        zh: '右圖應合經文「把水倒在盆裡」，使用簡樸的古銅圓形洗腳盆',
        en: 'Right pours water into a simple hammered bronze washbasin',
      },
      verse: { zh: '約翰福音 13:5', en: 'John 13:5' },
    },
    {
      id: 'showergel-peter',
      x: 62.5,
      y: 55.5,
      rx: 9.5,
      ry: 5.5,
      title: { zh: '彼得雙手中拿著的物品', en: "Items in Peter's Hands" },
      wrong: {
        zh: '左圖彼得一手拿著藍色按壓式現代沐浴乳瓶，另一手捧著黃色橡皮小鴨',
        en: 'Left places a blue pump bottle of shower gel and rubber duck in Peter’s hands',
      },
      right: {
        zh: '右圖彼得驚訝又敬畏地張開雙手說：「你永不可洗我的腳！」',
        en: 'Right shows Peter lifting empty open hands in humble protest',
      },
      verse: { zh: '約翰福音 13:6–8', en: 'John 13:6–8' },
    },
    {
      id: 'mopbucket-amphora',
      x: 16,
      y: 85.5,
      rx: 15,
      ry: 12.5,
      title: { zh: '左下角地板擺放的清潔器皿', en: 'Objects at Bottom-Left Floor' },
      wrong: {
        zh: '左圖放著藍色現代帶輪旋轉拖把桶與黃色「WET FLOOR」小心地滑立牌',
        en: 'Left places a blue rolling mop bucket and yellow "WET FLOOR" warning sign',
      },
      right: {
        zh: '右圖為傳統雙耳大陶土水甕、編織草墊與一雙脫下的古皮涼鞋',
        en: 'Right keeps a large terracotta water amphora, straw mat, and leather sandals',
      },
      verse: { zh: '約翰福音 13:5', en: 'John 13:5' },
    },
    {
      id: 'hairdryer-towel',
      x: 90,
      y: 82,
      rx: 9,
      ry: 12,
      title: { zh: '右下角木凳上擺設的用品', en: 'Items on Bottom-Right Stool' },
      wrong: {
        zh: '左圖木凳上放著紫色現代電吹風機、粉紅沐浴球與捲成捲的水療毛巾',
        en: 'Left puts a purple electric hair dryer, pink loofah, and rolled spa towels',
      },
      right: {
        zh: '右圖放著預備擦乾雙腳的素淨粗麻折疊手巾與小陶水壺',
        en: 'Right displays a folded coarse linen towel and small ceramic water pitcher',
      },
      verse: { zh: '約翰福音 13:4–5', en: 'John 13:4–5' },
    },
  ],
  completionStudy: {
    passageRef: {
      zh: '約翰福音 13:4–5, 14–15（和合本）',
      en: 'John 13:4–5, 14–15 (Summary / Public Domain)',
    },
    passages: [
      {
        ref: { zh: '約翰福音 13:4–5', en: 'John 13:4–5' },
        zh: '「就離席站起來，脫了衣服，拿一條手巾束腰，隨後把水倒在盆裡，就洗門徒的腳，並用自己所束的手巾擦乾。」',
        en: '"So he got up from the meal, took off his outer clothing, and wrapped a towel around his waist. After that, he poured water into a basin and began to wash his disciples’ feet, drying them with the towel that was wrapped around him."',
      },
      {
        ref: { zh: '約翰福音 13:14–15', en: 'John 13:14–15' },
        zh: '「我是你們的主，你們的夫子，尚且洗你們的腳，你們也當彼此洗腳。我給你們作了榜樣，叫你們照著我向你們所做的去做。」',
        en: '"Now that I, your Lord and Teacher, have washed your feet, you also should wash one another’s feet. I have set you an example that you should do as I have done for you."',
      },
    ],
    commentaryTitle: {
      zh: '經文與歷史背景解說',
      en: 'Scripture & Historical Commentary',
    },
    commentary: [
      {
        heading: { zh: '連猶太僕人都不必做的卑微服事', en: 'A Task Reserved Even Below Jewish Servants' },
        zh: '在第一世紀猶太文化裡，客人走過塵土飛揚的道路來到宴席，通常由位階最低的外邦奴隸替賓客洗腳；門徒彼此之間正在爭論誰為大（路 22:24），沒有人願意拿水壺與手巾。耶穌竟親自離席脫去外衣、拿手巾束腰，甘願站在最低微奴僕的位置服事他們。',
        en: 'Washing dusty traveler feet in first-century Judea was considered so lowly that even Jewish household servants were often exempt. While the disciples argued over who was greatest (Luke 22:24), Jesus wrapped a towel around His waist and took the servant’s place.',
      },
      {
        heading: { zh: '彼得從推辭到全心降服：洗腳預表十字架的潔淨', en: 'From Refusal to Surrender: Foreshadowing the Cross' },
        zh: '彼得起初覺得讓夫子跪在自己腳前太有失尊榮而連連搖手；但耶穌嚴肅指出「我若不洗你，你就與我無分了」。洗腳不僅是謙卑愛的榜樣，更預表耶穌隔日即將在十字架上為門徒徹底洗淨罪污的大愛。',
        en: 'Peter felt shocked seeing his Master kneel at his feet and protested. Jesus replied that unless He washed Peter, Peter had no part with Him—pointing ahead not only to humble love, but to the cleansing sacrifice of the cross the very next day.',
      },
      {
        heading: { zh: '「愛他們到底」：彼此洗腳成為新約教會的記號', en: '"Loved Them to the End": Mutual Humility as Disciples’ Mark' },
        zh: '約翰寫道耶穌在極其清楚自己將面對背叛與十架的時刻，依然「愛世間屬自己的人，就愛他們到底」（約 13:1），甚至連即將賣祂的猶大也包含在其中。主呼召門徒領受這份愛後，也要在日常彼此包容與卑微服事中活出基督的樣式。',
        en: 'Knowing betrayal and crucifixion lay hours away, Jesus loved His disciples—even Judas—"to the end" (John 13:1). By saying "you also should wash one another’s feet," He established sacrificial, humble service as the unmistakable badge of Christian leadership.',
      },
    ],
  },
};
