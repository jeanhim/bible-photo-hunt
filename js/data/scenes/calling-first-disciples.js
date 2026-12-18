export default {
  id: 'calling-first-disciples',
  title: {
    zh: '耶穌呼召首批門徒（得人如得魚）',
    en: 'Jesus Calls the First Disciples',
  },
  subtitle: {
    zh: '找出左圖中 8 處與《路加福音》5 章及《馬太福音》4 章記載不符的細節',
    en: 'Spot 8 inaccuracies on the left that conflict with Luke 5 & Matthew 4',
  },
  scriptureRef: {
    zh: '路加福音 5:1–11；馬太福音 4:18–22',
    en: 'Luke 5:1–11; Matthew 4:18–22',
  },
  categories: {
    book: 'luke',
    characters: ['jesus', 'peter', 'andrew', 'james-apostle', 'john', 'disciples'],
    place: 'sea-of-galilee',
    era: 'gospels',
  },
  images: {
    wrong: 'assets/scenes/calling-first-disciples/wrong.webp',
    right: 'assets/scenes/calling-first-disciples/right.webp',
  },
  differences: [
    {
      id: 'cruiseship-sea',
      x: 16.5,
      y: 30.5,
      rx: 11,
      ry: 7,
      title: { zh: '左上遠方海面的船隻', en: 'Vessels on Distant Sea' },
      wrong: {
        zh: '左圖遠方湖面上航行著一艘巨大的白藍塗裝現代豪華遊輪',
        en: 'Left shows a large modern white-and-blue luxury cruise ship sailing',
      },
      right: {
        zh: '右圖為寧靜晨曦中行駛於加利利海的兩艘小型古木帆船',
        en: 'Right displays two small ancient wooden sailboats at sunrise',
      },
      verse: { zh: '路加福音 5:2–3', en: 'Luke 5:2–3' },
    },
    {
      id: 'lighthouse-capernaum',
      x: 85.5,
      y: 21,
      rx: 13.5,
      ry: 10,
      title: { zh: '右上岸邊岬角上的建築', en: 'Buildings on Right Point' },
      wrong: {
        zh: '左圖岸邊豎立著一座紅白相間條紋、頂端發光的現代燈塔',
        en: 'Left builds a tall red-and-white striped modern lighthouse with beacon',
      },
      right: {
        zh: '右圖為棕櫚樹環繞的加利利海畔古白石漁村（迦百農一帶村落）',
        en: 'Right depicts ancient whitewashed stone village houses beside palms',
      },
      verse: { zh: '馬太福音 4:13, 18', en: 'Matthew 4:13, 18' },
    },
    {
      id: 'crates-fishnet',
      x: 15,
      y: 50.5,
      rx: 8,
      ry: 6.5,
      title: { zh: '左側木船船艙內的物品', en: 'Cargo Inside Left Boat' },
      wrong: {
        zh: '左圖船艙內疊放著裝滿銀色鮪魚罐頭與冰塊的橘色現代塑膠貨箱',
        en: 'Left packs orange plastic cargo crates with canned tuna tins and ice',
      },
      right: {
        zh: '右圖船內只放著古樸的捲好麻繩與傳統木製漁具',
        en: 'Right holds only coiled ancient hemp fishing ropes inside the hull',
      },
      verse: { zh: '路加福音 5:4–6', en: 'Luke 5:4–6' },
    },
    {
      id: 'wadersrod-andrew',
      x: 33,
      y: 52,
      rx: 14,
      ry: 22.5,
      title: { zh: '水中門徒安得烈的裝備與漁獲', en: "Andrew's Fishing Gear & Catch" },
      wrong: {
        zh: '左圖安得烈穿黃色防水連身雨褲、戴綠帽拿碳纖維釣竿垂釣，船旁也放橘色塑膠冰塊箱',
        en: 'Left puts Andrew in yellow waders & bucket hat with a rod, no live net',
      },
      right: {
        zh: '右圖安得烈身穿簡樸古衣，正吃力拉起網到幾乎裂開的滿網鮮活銀魚',
        en: 'Right shows Andrew in a simple tunic hauling a net bursting with fish',
      },
      verse: { zh: '路加福音 5:6–7', en: 'Luke 5:6–7' },
    },
    {
      id: 'scale-peter',
      x: 49,
      y: 70,
      rx: 7.5,
      ry: 8.5,
      title: { zh: '跪在耶穌面前的彼得手中物與飾品', en: "Peter's Medal & Handheld Item" },
      wrong: {
        zh: '左圖彼得脖子上掛著金色釣魚大賽獎牌，手裡拿著藍色數位電子魚秤',
        en: 'Left hangs a gold medal on Peter holding a blue digital fish scale',
      },
      right: {
        zh: '右圖彼得因驚訝滿網神蹟「就俯伏在耶穌膝前」，空手合十謙卑敬畏',
        en: 'Right shows Peter kneeling empty-handed in humble awe before Jesus',
      },
      verse: { zh: '路加福音 5:8', en: 'Luke 5:8' },
    },
    {
      id: 'outboardmotor-boat',
      x: 92,
      y: 59,
      rx: 7.5,
      ry: 10,
      title: { zh: '右側木船船尾加裝的設備', en: 'Gear Mounted on Right Boat' },
      wrong: {
        zh: '左圖船尾裝著藍白相間現代船外機馬達，船舷還掛著橘白救生圈',
        en: 'Left mounts a modern outboard motor and orange life buoy on the boat',
      },
      right: {
        zh: '右圖雅各與約翰坐在純樸無動力的第一世紀木漁船上安心補網',
        en: 'Right keeps James and John mending nets in a simple wooden boat',
      },
      verse: { zh: '馬太福音 4:21', en: 'Matthew 4:21' },
    },
    {
      id: 'tacklebox-baskets',
      x: 19.5,
      y: 86.5,
      rx: 12.5,
      ry: 11,
      title: { zh: '左下角沙灘擺放的物件', en: 'Items on Bottom-Left Beach' },
      wrong: {
        zh: '左圖沙灘放著紅色現代塑膠釣具箱、粉紅玩具水桶鏟子與彩色夾腳拖鞋',
        en: 'Left sets a red plastic tackle box, pink toy beach bucket & flip-flops',
      },
      right: {
        zh: '右圖擺放著盛滿銀魚的編織草籃、紅陶水壺與捲好的粗麻繩',
        en: 'Right displays woven reed fish baskets, clay water jug, and hemp rope',
      },
      verse: { zh: '路加福音 5:7, 11', en: 'Luke 5:7, 11' },
    },
    {
      id: 'cashregister-oars',
      x: 81.5,
      y: 85.5,
      rx: 15.5,
      ry: 12,
      title: { zh: '右下角沙灘陳設的物件', en: 'Items on Bottom-Right Beach' },
      wrong: {
        zh: '左圖立著寫有「FRESH FISH」的黑板海產招牌與木箱上的現代銀色收銀機',
        en: 'Left puts a "FRESH FISH" chalkboard sign and silver cash register',
      },
      right: {
        zh: '右圖沙灘上擺著兩支木製船槳、古石鐵錨與蓋好的編織魚簍',
        en: 'Right rests wooden oars, an anchor, and a woven fish creel on sand',
      },
      verse: { zh: '路加福音 5:11', en: 'Luke 5:11' },
    },
  ],
  completionStudy: {
    passageRef: {
      zh: '路加福音 5:4–11（和合本）',
      en: 'Luke 5:4–11 (Summary / Public Domain)',
    },
    passages: [
      {
        ref: { zh: '路加福音 5:4–6', en: 'Luke 5:4–6' },
        zh: '「講完了，對西門說：『把船開到水深之處，下網打魚。』西門說：『夫子，我們整夜勞力，並沒有打著什麼。但依從你的話，我就下網。』他們下了網，就圈住許多魚，網險些裂開。」',
        en: '"When he had finished speaking, he said to Simon, Put out into deep water, and let down the nets for a catch. Simon answered, Master, we’ve worked hard all night and haven’t caught anything. But because you say so, I will let down the nets. When they had done so, they caught such a large number of fish that their nets began to break."',
      },
      {
        ref: { zh: '路加福音 5:8, 10–11', en: 'Luke 5:8, 10–11' },
        zh: '「西門彼得看見，就俯伏在耶穌膝前，說：『主啊，離開我，我是個罪人！』……耶穌對西門說：『不要怕！從今以後，你要得人了。』他們把兩隻船攏了岸，就撇下所有的，跟從了耶穌。」',
        en: '"When Simon Peter saw this, he fell at Jesus’ knees and said, Go away from me, Lord; I am a sinful man! Then Jesus said to Simon, Don’t be afraid; from now on you will fish for people. So they pulled their boats up on shore, left everything and followed him."',
      },
    ],
    commentaryTitle: {
      zh: '經文與歷史背景解說',
      en: 'Scripture & Historical Commentary',
    },
    commentary: [
      {
        heading: { zh: '從經驗失敗到「依從你的話」的順服神蹟', en: 'From an Empty Night to Miraculous Catch by Obedience' },
        zh: '加利利海的漁夫按經驗總在涼爽夜間撒網，因為魚群在白天日光下會躲進深水。西門彼得整夜一無所獲後正打算洗網收工，卻願意放下專業成見說「但依從你的話，我就下網」。就在最違反經驗的時刻與地點，主賜下兩艘船都裝不下的神蹟。',
        en: 'Galilean fishermen knew nights were best for netting fish before daylight drove schools deep. Exhausted after catching nothing all night, Simon Peter laid aside his seasoned expertise—"because you say so"—and watched two boats nearly sink under the catch.',
      },
      {
        heading: { zh: '看見聖潔的主，先認出自己的不配與蒙恩召', en: 'Falling at Jesus’ Knees: Holiness Meets Grace' },
        zh: '彼得的第一反應不是得意炫耀漁獲，而是敬畏跪下承認「主啊，離開我，我是個罪人！」真正認識耶穌的神聖與權能，會使人謙卑降服；然而主卻以極大慈愛回答「不要怕！從今以後，你要得人了」，將軟弱的漁夫更新為建造教會的使徒。',
        en: 'Instead of celebrating a record catch, Peter fell down confessing his sinfulness in the presence of divine holiness. Yet Jesus gently answered, "Do not be afraid; from now on you will fish for people," turning humble fishermen into apostles.',
      },
      {
        heading: { zh: '彼得、安得烈與雅各約翰：撇下所有的跟從', en: 'Leaving Boats & Nets Behind to Follow Christ' },
        zh: '當時加利利漁業是相當穩定的生計——西庇太家甚至雇有船工。然而彼得、安得烈、雅各和約翰在剛經歷空前大豐收的時刻，選擇把滿船魚獲與船隻攏岸「撇下所有的，跟從了耶穌」，立下門徒回應呼召、以基督為至寶的典範。',
        en: 'Peter, Andrew, James, and John did not abandon a failing business—they walked away right after the biggest catch of their lives, proving their devotion to Christ outweighed every earthly gain.',
      },
    ],
  },
};
