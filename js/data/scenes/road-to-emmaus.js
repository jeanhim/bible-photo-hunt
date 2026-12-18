export default {
  id: 'road-to-emmaus',
  title: {
    zh: '以馬忤斯路上遇見復活主',
    en: 'The Road to Emmaus',
  },
  subtitle: {
    zh: '找出左圖中 8 處與《路加福音》24 章記載不符的細節',
    en: 'Spot 8 inaccuracies on the left that conflict with Luke 24',
  },
  scriptureRef: {
    zh: '路加福音 24:13–35',
    en: 'Luke 24:13–35',
  },
  categories: {
    book: 'luke',
    characters: ['jesus', 'cleopas', 'disciples'],
    place: 'emmaus',
    era: 'gospels',
  },
  images: {
    wrong: 'assets/scenes/road-to-emmaus/wrong.webp',
    right: 'assets/scenes/road-to-emmaus/right.webp',
  },
  differences: [
    {
      id: 'highway-jerusalem',
      x: 18,
      y: 24,
      rx: 18,
      ry: 8,
      title: { zh: '左上遠方山丘上的景觀', en: 'Distant Hills on Upper-Left' },
      wrong: {
        zh: '左圖遠山上架著一條行駛汽車的現代混凝土高架高速公路大橋',
        en: 'Left places a concrete highway overpass bridge with cars across the hills',
      },
      right: {
        zh: '右圖為夕陽餘暉映照下的耶路撒冷古城牆與金色聖殿穹頂',
        en: 'Right displays sunlit ancient stone walls and domes of Jerusalem',
      },
      verse: { zh: '路加福音 24:13, 18', en: 'Luke 24:13, 18' },
    },
    {
      id: 'gasstation-emmaus',
      x: 76.5,
      y: 24.5,
      rx: 16.5,
      ry: 10.5,
      title: { zh: '右上山坡上的聚落建築', en: 'Village on Upper-Right Hillside' },
      wrong: {
        zh: '左圖山坡蓋著一座紅藍配色發光的現代路邊加油站雨棚與加油機',
        en: 'Left builds a glowing red-and-blue modern roadside gas station canopy',
      },
      right: {
        zh: '右圖為黃昏暖光點亮的古樸石造村落「以馬忤斯」',
        en: 'Right depicts the quaint warm lantern-lit stone village of Emmaus',
      },
      verse: { zh: '路加福音 24:13, 28–29', en: 'Luke 24:13, 28–29' },
    },
    {
      id: 'roadsign-milestone',
      x: 11,
      y: 55.5,
      rx: 7.5,
      ry: 12.5,
      title: { zh: '左側路旁的指示標誌', en: 'Roadside Marker on the Left' },
      wrong: {
        zh: '左圖立著一塊寫有「EMMAUS 11 KM」的反光綠色現代公路牌與太陽能路燈',
        en: 'Left installs a green metal "EMMAUS 11 KM" road sign and solar lamp',
      },
      right: {
        zh: '右圖是橄欖枝旁斑駁風化的古羅馬石灰岩里程碑石柱',
        en: 'Right keeps a weathered ancient carved limestone milestone by olive twigs',
      },
      verse: { zh: '路加福音 24:13', en: 'Luke 24:13' },
    },
    {
      id: 'tandembike-disciples',
      x: 37.5,
      y: 62.5,
      rx: 16,
      ry: 25,
      title: { zh: '兩位同行門徒的前行方式', en: 'How the Two Disciples Travel' },
      wrong: {
        zh: '左圖革流巴與同伴頭戴單車安全帽，共騎一台藍色現代雙人協力腳踏車',
        en: 'Left puts helmets on the disciples riding a blue tandem bicycle',
      },
      right: {
        zh: '右圖兩人拄著木製行路手杖並肩徒步同行，低聲談論主復活的事',
        en: 'Right shows them walking on foot with wooden staffs talking intently',
      },
      verse: { zh: '路加福音 24:13–17', en: 'Luke 24:13–17' },
    },
    {
      id: 'tablet-jesus',
      x: 58,
      y: 60,
      rx: 7,
      ry: 6.5,
      title: { zh: '復活的耶穌雙手所持之物', en: 'What Risen Jesus Holds' },
      wrong: {
        zh: '左圖耶穌雙手捧著一台深灰色現代電子書平板電腦邊走邊滑',
        en: 'Left places a sleek dark modern e-reader tablet computer in Jesus’s hands',
      },
      right: {
        zh: '右圖耶穌伸出空手溫和比劃，從摩西和眾先知起親口講解全部聖經',
        en: 'Right shows Jesus gesturing with empty open hands as He explains Scripture',
      },
      verse: { zh: '路加福音 24:27, 32', en: 'Luke 24:27, 32' },
    },
    {
      id: 'mailbox-tree',
      x: 78.5,
      y: 65.5,
      rx: 7.5,
      ry: 12,
      title: { zh: '右側矮石牆旁的設施', en: 'Objects Beside Right Stone Wall' },
      wrong: {
        zh: '左圖石牆邊豎立著紅色現代美式金屬郵筒與藍色帶輪資源回收垃圾桶',
        en: 'Left places a red metal mailbox post and blue wheeled recycling bin',
      },
      right: {
        zh: '右圖只有開滿小白花的古樸杏樹／橄欖樹與野草石牆',
        en: 'Right keeps only wild meadow flowers beside the rustic stone wall',
      },
      verse: { zh: '路加福音 24:28–29', en: 'Luke 24:28–29' },
    },
    {
      id: 'backpack-satchel',
      x: 18.5,
      y: 86.5,
      rx: 11.5,
      ry: 11,
      title: { zh: '左下角路邊擺放的行李', en: 'Gear at Bottom-Left Roadside' },
      wrong: {
        zh: '左圖大石旁放著橘色現代拉鍊登山背包（附水壺）與一雙彩色慢跑鞋',
        en: 'Left puts an orange zippered hiking backpack and colorful sneakers',
      },
      right: {
        zh: '右圖是手工編織布背囊、傳統皮水袋與捆好的羊皮聖經書卷',
        en: 'Right rests an ancient traveler satchel, leather waterskin, and scroll',
      },
      verse: { zh: '路加福音 24:13, 27', en: 'Luke 24:13, 27' },
    },
    {
      id: 'parkingmeter-bread',
      x: 89,
      y: 76.5,
      rx: 9.5,
      ry: 20,
      title: { zh: '右下角路邊陳設的物品', en: 'Items at Bottom-Right Roadside' },
      wrong: {
        zh: '左圖立著紅色現代投幣停車計費表，石台上放著不鏽鋼保溫瓶與三明治',
        en: 'Left sets a red coin parking meter, metal coffee thermos, and sandwiches',
      },
      right: {
        zh: '右圖石凳上放著圓形無酵餅與陶杯，預表門徒在掰餅瞬間認出復活主',
        en: 'Right displays a round unleavened bread loaf and clay cup on stone bench',
      },
      verse: { zh: '路加福音 24:30–31', en: 'Luke 24:30–31' },
    },
  ],
  completionStudy: {
    passageRef: {
      zh: '路加福音 24:27, 30–32（和合本）',
      en: 'Luke 24:27, 30–32 (Summary / Public Domain)',
    },
    passages: [
      {
        ref: { zh: '路加福音 24:27', en: 'Luke 24:27' },
        zh: '「於是從摩西和眾先知起，凡經上所指著自己的話都給他們講解明白了。」',
        en: '"Beginning at Moses and all the prophets, Jesus expounded unto them in all the Scriptures the things concerning himself."',
      },
      {
        ref: { zh: '路加福音 24:30–32', en: 'Luke 24:30–32' },
        zh: '「到了坐席的時候，耶穌拿起餅來，祝謝了，擘開，遞給他們。他們的眼睛明亮了，這才認出他來。……他們彼此說：『在路上，他和我們說話，給我們講解聖經的時候，我們的心豈不是火熱的嗎？』」',
        en: '"Sitting at table with them, he took bread, blessed it, broke it, and gave it to them; and their eyes were opened so they recognized him. They asked each other how their hearts had burned within them as he explained the Scriptures along the road."',
      },
    ],
    commentaryTitle: {
      zh: '經文與歷史背景解說',
      en: 'Scripture & Historical Commentary',
    },
    commentary: [
      {
        heading: { zh: '距離耶路撒冷二十五里：失望歸途上的奇妙同行', en: 'Seven Miles from Jerusalem: Disappointment Meets the Risen Lord' },
        zh: '復活日黃昏，革流巴與另一位門徒因主釘十字架、對彌賽亞的盼望似已落空而面帶愁容離開耶路撒冷，走上約二十五里（約十一公里，徒步約兩小時半）往以馬忤斯的山路。就在信心最低谷的路上，復活的耶穌主動親近並與他們同行傾聽。',
        en: 'Walking seven miles (about 11 km) away from Jerusalem on Resurrection Sunday evening, Cleopas and his companion carried heavy sorrow and shattered expectations. Right along that lonely road, the risen Jesus drew near and walked beside them.',
      },
      {
        heading: { zh: '從摩西和眾先知起：整本舊約都指向基督', en: 'Moses and the Prophets: Every Scripture Points to Christ' },
        zh: '耶穌沒有立刻顯露容貌讓他們憑眼見認出，而是先「從摩西和眾先知起」逐一講解舊約如何預言受苦又得榮耀的彌賽亞（路 24:26–27）。這成為教會讀經最重要的鑰匙——從創世記到瑪拉基書，整本聖經的主角與中心就是基督的救贖。',
        en: 'Rather than revealing His face immediately, Jesus anchored their faith in Scripture—tracing through Moses and the Prophets how God’s redemptive plan always pointed to a suffering yet triumphant Messiah.',
      },
      {
        heading: { zh: '心裡火熱、掰餅認主，並連夜折返見證復活', en: 'Burning Hearts, Broken Bread & Running Back to Bear Witness' },
        zh: '當日頭平西、門徒誠懇挽留這位「客旅」同住用餐，耶穌擘開餅祝謝的熟悉動作使他們的眼睛瞬間明亮。認出主後，他們不顧天黑路遠，立刻連夜趕回耶路撒冷向使徒報信：「主果然復活！」軟弱沮喪的門徒從此被聖經真理與復活主點燃火熱。',
        en: 'When evening fell and they urged the stranger to stay, Jesus blessed and broke the bread—and instantly they recognized Him. Filled with burning joy, they hurried back to Jerusalem that very night to declare that the Lord is truly risen.',
      },
    ],
  },
};
