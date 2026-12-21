export default {
  id: 'baptism-of-jesus',
  title: {
    zh: '耶穌在約旦河受洗',
    en: 'The Baptism of Jesus',
  },
  subtitle: {
    zh: '找出左圖中 8 處與《馬可福音》1 章及《馬太福音》3 章記載不符的細節',
    en: 'Spot 8 inaccuracies on the left that conflict with Mark 1 & Matthew 3',
  },
  scriptureRef: {
    zh: '馬可福音 1:9–11；馬太福音 3:13–17',
    en: 'Mark 1:9–11; Matthew 3:13–17',
  },
  categories: {
    book: 'mark',
    characters: ['jesus', 'john-the-baptist'],
    place: 'jordan-river',
    era: 'gospels',
  },
  images: {
    wrong: 'assets/scenes/baptism-of-jesus/wrong.webp',
    right: 'assets/scenes/baptism-of-jesus/right.webp',
  },
  differences: [
    {
      id: 'drone-dove',
      x: 40.5,
      y: 27,
      rx: 9,
      ry: 7.5,
      title: { zh: '空中光芒中降下的景象', en: 'Figure Descending in the Sunbeams' },
      wrong: {
        zh: '左圖天光中懸停著一台裝有鏡頭的白色四軸現代空拍機',
        en: 'Left hovers a modern white four-rotor camera drone in the sunbeam',
      },
      right: {
        zh: '右圖為天開時聖靈「彷彿鴿子」溫柔降下的純白鴿子',
        en: 'Right shows a pure white dove descending softly like the Spirit',
      },
      verse: { zh: '馬可福音 1:10', en: 'Mark 1:10' },
    },
    {
      id: 'waterslide-hills',
      x: 86,
      y: 16,
      rx: 13.5,
      ry: 11,
      title: { zh: '右上方猶大曠野山丘的設施', en: 'Structure on Distant Hills' },
      wrong: {
        zh: '左圖荒漠山嶺上出現一座藍黃紅交織的現代水上樂園滑水道高塔',
        en: 'Left adds a colorful curling modern water-park waterslide on the ridge',
      },
      right: {
        zh: '右圖為陽光映照下的荒涼猶大曠野山丘與岩石稜線',
        en: 'Right shows natural sunlit Judean wilderness hills and rocky ridges',
      },
      verse: { zh: '馬可福音 1:4–5', en: 'Mark 1:4–5' },
    },
    {
      id: 'umbrella-bank',
      x: 8.5,
      y: 54.5,
      rx: 6,
      ry: 8,
      title: { zh: '左岸聆聽群眾旁的遮陽用品', en: 'Item Beside Left-Bank Crowd' },
      wrong: {
        zh: '左圖女聽眾身前擺著紅白條紋現代沙灘陽傘與藍色折疊躺椅',
        en: 'Left places a red-and-white striped beach umbrella and folding lounge chair',
      },
      right: {
        zh: '右圖為穿著樸素亞麻披肩與頭巾、站立聆聽的猶太女聽眾',
        en: 'Right shows the Judean listener standing humbly in a linen cloak',
      },
      verse: { zh: '馬可福音 1:5', en: 'Mark 1:5' },
    },
    {
      id: 'lifeguard-john',
      x: 29.5,
      y: 60.5,
      rx: 6.5,
      ry: 18,
      title: { zh: '施洗約翰的衣著與配備', en: "John the Baptist's Outfit" },
      wrong: {
        zh: '左圖約翰穿著紅白條紋現代救生員背心與短褲，額掛藍色泳鏡並配戴銀哨',
        en: 'Left dresses John in a lifeguard tank top, swim goggles, and a whistle',
      },
      right: {
        zh: '右圖依經文「身穿駱駝毛的衣服，腰束皮帶」，呈現曠野先知樸素裝束',
        en: 'Right depicts John in rough camel hair with a thick leather belt',
      },
      verse: { zh: '馬可福音 1:6', en: 'Mark 1:6' },
    },
    {
      id: 'duckring-water',
      x: 62.5,
      y: 74,
      rx: 8,
      ry: 9.5,
      title: { zh: '耶穌右側約旦河水面上的物件', en: 'Object Floating in the River' },
      wrong: {
        zh: '左圖河面上漂著一隻鮮黃色充氣橡皮鴨造型現代游泳圈',
        en: 'Left floats a bright yellow inflatable rubber-duck swim ring on the river',
      },
      right: {
        zh: '右圖為清澈平靜、泛起自然漣漪的約旦河水',
        en: 'Right shows clear, softly rippling water of the Jordan River',
      },
      verse: { zh: '馬可福音 1:9–10', en: 'Mark 1:9–10' },
    },
    {
      id: 'honeybear-bowl',
      x: 16.5,
      y: 85.5,
      rx: 11,
      ry: 12.5,
      title: { zh: '左下河岸岩石上的野蜜與水袋', en: 'Items on Foreground-Left Rock' },
      wrong: {
        zh: '左圖換成透明塑膠小熊蜂蜜擠壓瓶與藍色現代塑膠便當盒',
        en: 'Left replaces them with a plastic bear honey bottle and blue lunchbox',
      },
      right: {
        zh: '右圖為盛滿金黃野蜜蜂巢的古樸陶碗與棕色傳統皮革水囊',
        en: 'Right rests a clay bowl of golden honeycomb and a leather waterskin',
      },
      verse: { zh: '馬可福音 1:6', en: 'Mark 1:6' },
    },
    {
      id: 'selfiestick-scroll',
      x: 87.5,
      y: 50,
      rx: 8,
      ry: 9.5,
      title: { zh: '右岸旁觀者手中拿著的物件', en: "Item in Right-Bank Bystander's Hand" },
      wrong: {
        zh: '左圖旁觀者高舉裝有智慧型手機的黑色自拍棒拍攝直播',
        en: 'Left holds a smartphone mounted on a black selfie stick filming the scene',
      },
      right: {
        zh: '右圖為雙手展開閱讀的古代羊皮經卷',
        en: 'Right holds an unrolled ancient parchment scroll beside the reeds',
      },
      verse: { zh: '馬太福音 3:7', en: 'Matthew 3:7' },
    },
    {
      id: 'cautionsign-sandals',
      x: 83.5,
      y: 86.5,
      rx: 9,
      ry: 12,
      title: { zh: '右下角河岸石頭上的鞋履與物品', en: 'Items on Bottom-Right Stones' },
      wrong: {
        zh: '左圖放著黃色「CAUTION」小心地滑立牌與亮青色橡膠夾腳拖鞋',
        en: 'Left shows a yellow "CAUTION" wet-floor sign and neon rubber flip-flops',
      },
      right: {
        zh: '右圖為安放於石畔草叢旁的一雙樸素棕色編織皮涼鞋',
        en: 'Right places a simple pair of brown woven leather sandals by the reeds',
      },
      verse: { zh: '馬可福音 1:7', en: 'Mark 1:7' },
    },
  ],
  completionStudy: {
    passageRef: {
      zh: '馬可福音 1:9–11；馬太福音 3:13–17（和合本）',
      en: 'Mark 1:9–11; Matthew 3:16–17 (Summary / Public Domain)',
    },
    passages: [
      {
        ref: { zh: '馬可福音 1:9–10', en: 'Mark 1:9–10' },
        zh: '「那時，耶穌從加利利的拿撒勒來，在約旦河裡受了約翰的洗。他從水裡一上來，就看見天裂開了，聖靈彷彿鴿子，降在他身上。」',
        en: '"In those days Jesus came from Nazareth of Galilee and was baptized by John in the Jordan River. As he came up out of the water, he saw the heavens opened and the Spirit descending on him like a dove."',
      },
      {
        ref: { zh: '馬可福音 1:11', en: 'Mark 1:11' },
        zh: '「又有聲音從天上來，說：『你是我的愛子，我喜悅你。』」',
        en: '"And a voice came from heaven declaring: You are my beloved Son, and with you I am well pleased."',
      },
    ],
    commentaryTitle: {
      zh: '經文與歷史背景解說',
      en: 'Scripture & Historical Commentary',
    },
    commentary: [
      {
        heading: {
          zh: '施洗約翰的曠野生活：駱駝毛衣與野蜜',
          en: "John's Wilderness Way of Life",
        },
        zh: '施洗約翰在猶大曠野與約旦河畔傳講悔改的洗禮。他的穿著——駱駝毛衣服、腰束皮帶——正呼應舊約先知以利亞（王下 1:8），提醒以色列民回轉預備迎接彌賽亞；而「野蜜」與蝗蟲則是當時曠野最樸素的天然飲食，不會是現代超市塑膠瓶裝蜂蜜。',
        en: 'John preached repentance along the Jordan wearing camel hair and a leather belt—echoing the prophet Elijah (2 Kings 1:8). Wild honeycomb and locusts were natural desert fare gathered in the Judean wilderness, preparing hearts for the coming Messiah.',
      },
      {
        heading: {
          zh: '無罪者受洗：全然的謙卑與認同',
          en: 'Humble Identification with Humanity',
        },
        zh: '約翰的洗禮原本代表悔改歸正，耶穌卻完全無罪。祂仍親自從加利利步行到約旦河受洗，並向約翰宣告「我們理當這樣盡諸般的義」（太 3:15），藉此完全認同軟弱的世人，也正式揭開祂在世公開傳道的序幕。',
        en: 'Although Jesus had no sin to confess, he walked from Galilee to the Jordan to be baptized by John, fulfilling all righteousness. This act of humility marked his full solidarity with humanity and inaugurated his public ministry.',
      },
      {
        heading: {
          zh: '聖父發聲、聖子受洗、聖靈如鴿降臨',
          en: 'The Father, Son, and Spirit Revealed Together',
        },
        zh: '耶穌受洗上來那一刻，天裂開了，聖靈彷彿鴿子溫柔降在祂身上，天父的聲音親自認證祂是所喜悅的愛子。這是新約中三一真神同時顯現的榮耀時刻，象徵和平、新創造與救恩的起點。',
        en: 'As Jesus rose from the Jordan, the heavens parted, the Spirit descended like a dove, and the Father affirmed his beloved Son—a radiant New Testament moment unveiling the Father, Son, and Spirit together at the dawn of the gospel.',
      },
    ],
  },
};
