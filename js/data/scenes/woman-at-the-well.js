export default {
  id: 'woman-at-the-well',
  title: {
    zh: '耶穌在雅各井旁與撒馬利亞婦人談道',
    en: 'Jesus and the Samaritan Woman at the Well',
  },
  subtitle: {
    zh: '找出左圖中 8 處與《約翰福音》4 章記載不符的細節',
    en: 'Spot 8 inaccuracies on the left that conflict with John 4',
  },
  scriptureRef: {
    zh: '約翰福音 4:1–30',
    en: 'John 4:1–30',
  },
  categories: {
    book: 'john',
    characters: ['jesus', 'samaritan-woman', 'disciples'],
    place: 'sychar',
    era: 'gospels',
  },
  images: {
    wrong: 'assets/scenes/woman-at-the-well/wrong.webp',
    right: 'assets/scenes/woman-at-the-well/right.webp',
  },
  differences: [
    {
      id: 'watertower-turbine',
      x: 88.5,
      y: 16,
      rx: 8.5,
      ry: 7.5,
      title: { zh: '右上基利心山坡的現代設施', en: 'Structures on Distant Hillside' },
      wrong: {
        zh: '左圖敘加村後方的山丘豎著藍白大型水塔與白色風力發電機',
        en: 'Left places a blue-and-white water tower and wind turbine on the hill',
      },
      right: {
        zh: '右圖為寧靜陽光下的基利心山坡與古老石砌敘加村莊',
        en: 'Right shows peaceful sunlit hills above the stone village of Sychar',
      },
      verse: { zh: '約翰福音 4:5, 20', en: 'John 4:5, 20' },
    },
    {
      id: 'electric-pump',
      x: 48,
      y: 29,
      rx: 7.5,
      ry: 11.5,
      title: { zh: '雅各井木架中央的取水裝置', en: 'Mechanism on Well Frame' },
      wrong: {
        zh: '左圖木樑下裝著銀色不鏽鋼電動抽水幫浦與現代水龍頭',
        en: 'Left mounts a stainless-steel electric water pump and chrome faucet',
      },
      right: {
        zh: '右圖為綁著麻繩的古樸木製滑輪，讓人將水桶垂入深井',
        en: 'Right uses a rustic wooden pulley wheel and hemp rope to draw water',
      },
      verse: { zh: '約翰福音 4:11', en: 'John 4:11' },
    },
    {
      id: 'waterjug-bottle',
      x: 62,
      y: 56.5,
      rx: 5.5,
      ry: 11.5,
      title: { zh: '撒馬利亞婦人手中的盛水容器', en: "Woman's Water Container" },
      wrong: {
        zh: '左圖婦人抱著一只透明藍色大號飲水機礦泉水桶',
        en: 'Left swaps in a giant blue plastic 5-gallon water-cooler dispenser bottle',
      },
      right: {
        zh: '右圖為古代婦人日常打水使用的雙耳紅陶水罐',
        en: 'Right shows a traditional two-handled terracotta water jar',
      },
      verse: { zh: '約翰福音 4:7, 28', en: 'John 4:7, 28' },
    },
    {
      id: 'tumbler-curb',
      x: 24.5,
      y: 65.5,
      rx: 6,
      ry: 7.5,
      title: { zh: '耶穌身旁石井沿上的飲具', en: 'Drinks on Stone Well Curb' },
      wrong: {
        zh: '左圖井沿放著青綠色不鏽鋼保溫隨行杯與藍色塑膠運動飲料瓶',
        en: 'Left sets a teal insulated travel tumbler and plastic sports-drink bottle',
      },
      right: {
        zh: '右圖只有一只樸素的小紅陶飲水杯靜置在井沿石上',
        en: 'Right rests a single simple small terracotta drinking cup on the curb',
      },
      verse: { zh: '約翰福音 4:7–10', en: 'John 4:7–10' },
    },
    {
      id: 'fastfood-disciples',
      x: 20.5,
      y: 45,
      rx: 7,
      ry: 6,
      title: { zh: '遠處歸來的門徒手上食物', en: 'Food Carried by Returning Disciples' },
      wrong: {
        zh: '左圖門徒提著速食紙袋與插著吸管的飲料紙托架',
        en: 'Left gives them a fast-food takeout bag and soda cup carrier with straws',
      },
      right: {
        zh: '右圖門徒抱著裝滿餅食的編織布籃從敘加城買食物歸來',
        en: 'Right shows them carrying woven baskets of flatbread from town',
      },
      verse: { zh: '約翰福音 4:8, 27', en: 'John 4:8, 27' },
    },
    {
      id: 'freewater-sign',
      x: 11,
      y: 43.5,
      rx: 6,
      ry: 7,
      title: { zh: '左側橄欖樹幹上釘著的標牌', en: 'Sign on Olive Tree Trunk' },
      wrong: {
        zh: '左圖樹幹釘著彩色金屬牌「FREE WATER」與箭頭指示牌',
        en: 'Left nails a bright modern "FREE WATER" sign and arrow onto the trunk',
      },
      right: {
        zh: '右圖為自然蒼勁的古老橄欖樹幹，並無現代看板',
        en: 'Right shows only the natural gnarled bark of the ancient olive tree',
      },
      verse: { zh: '約翰福音 4:10, 14', en: 'John 4:10, 14' },
    },
    {
      id: 'gardenhose-bucket',
      x: 20,
      y: 81.5,
      rx: 12.5,
      ry: 16,
      title: { zh: '左下草地上的取水工具', en: 'Tools on Bottom-Left Grass' },
      wrong: {
        zh: '左圖換成帶輪捲盤式綠色橡膠澆花水管與噴水槍頭',
        en: 'Left replaces them with a green coiled garden hose on a wheeled reel',
      },
      right: {
        zh: '右圖整齊擺放著盤好的麻繩與傳統木箍汲水桶',
        en: 'Right rests neatly coiled hemp rope beside a rustic wooden well bucket',
      },
      verse: { zh: '約翰福音 4:11', en: 'John 4:11' },
    },
    {
      id: 'cooler-flipflops',
      x: 82,
      y: 85,
      rx: 12.5,
      ry: 12,
      title: { zh: '右下石徑旁的隨身用品', en: 'Items at Bottom-Right Path' },
      wrong: {
        zh: '左圖換成紅白硬殼現代露營保冷箱與亮青色橡膠夾腳拖',
        en: 'Left swaps in a red-and-white camping cooler and bright cyan flip-flops',
      },
      right: {
        zh: '右圖為折疊整齊的旅行亞麻披布與一雙編織皮涼鞋',
        en: 'Right shows a folded linen travel wrap beside woven brown leather sandals',
      },
      verse: { zh: '約翰福音 4:6', en: 'John 4:6' },
    },
  ],
  completionStudy: {
    passageRef: {
      zh: '約翰福音 4:13–14, 23–24（和合本）',
      en: 'John 4:13–14, 23–24 (Summary / Public Domain)',
    },
    passages: [
      {
        ref: { zh: '約翰福音 4:13–14', en: 'John 4:13–14' },
        zh: '「耶穌回答說：『凡喝這水的還要再渴；人若喝我所賜的水就永遠不渴。我所賜的水要在他裡頭成為泉源，直湧到永生。』」',
        en: '"Jesus answered that everyone who drinks this well water will thirst again, yet whoever drinks the water he gives will never thirst—it becomes a spring welling up to eternal life."',
      },
      {
        ref: { zh: '約翰福音 4:23–24', en: 'John 4:23–24' },
        zh: '「時候將到，如今就是了，那真正拜父的，要用心靈和誠實拜他……神是個靈，所以拜他的必須用心靈和誠實拜他。」',
        en: '"Yet a time is coming and has now come when true worshipers will worship the Father in spirit and in truth, for God is spirit and seeks such worshipers."',
      },
    ],
    commentaryTitle: {
      zh: '經文與歷史背景解說',
      en: 'Scripture & Historical Commentary',
    },
    commentary: [
      {
        heading: {
          zh: '正午的雅各井：跨越隔閡的對話',
          en: 'Noon at Jacob’s Well: Crossing Every Barrier',
        },
        zh: '第一世紀的猶太人通常避開撒馬利亞地區，而婦人也多在清早或傍晚結伴打水。這名婦人卻在正午約第六時獨自前來；耶穌不顧種族、性別與過往的隔閡，主動向她要水喝，溫柔地展開改變她一生的對話。',
        en: 'Most villagers drew water in the cool morning or evening, yet this Samaritan woman came alone at midday. Breaking cultural and ethnic barriers, Jesus graciously spoke with her and offered her acceptance and hope.',
      },
      {
        heading: {
          zh: '「活水」與「水罐」的象徵',
          en: 'Living Water and the Left-Behind Jar',
        },
        zh: '猶太語境裡「活水」原指流動的泉水，耶穌藉著雅各深井引導她看見靈裡真正的乾渴。當婦人認出耶穌正是盼望中的彌賽亞時，經文特別記下她「留下水罐子」，奔回城裡向眾人作見證。',
        en: 'In everyday speech, "living water" meant flowing spring water. Jesus used the well to point her toward eternal satisfaction. Once she recognized the Messiah, she joyfully left her water jar behind to tell the town.',
      },
      {
        heading: {
          zh: '用心靈和誠實敬拜神',
          en: 'Worship in Spirit and Truth',
        },
        zh: '面對撒馬利亞人重視的基利心山與猶太人重視的耶路撒冷之爭，耶穌宣告真正的敬拜不受地理聖所限制，而在乎我們以真誠的心與聖靈的引導來敬拜天父。',
        en: 'When asked whether to worship on Mount Gerizim or in Jerusalem, Jesus revealed that true worship transcends geography—it flows from a sincere heart renewed by God’s Spirit and truth.',
      },
    ],
  },
};
