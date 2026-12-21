export default {
  id: 'wedding-at-cana',
  title: {
    zh: '迦拿婚宴：水變美酒',
    en: 'The Wedding at Cana',
  },
  subtitle: {
    zh: '找出左圖中 8 處與《約翰福音》2 章記載不符的細節',
    en: 'Spot 8 inaccuracies on the left that conflict with John 2',
  },
  scriptureRef: {
    zh: '約翰福音 2:1–11',
    en: 'John 2:1–11',
  },
  categories: {
    book: 'john',
    characters: ['jesus', 'mary', 'disciples'],
    place: 'cana',
    era: 'gospels',
  },
  images: {
    wrong: 'assets/scenes/wedding-at-cana/wrong.webp',
    right: 'assets/scenes/wedding-at-cana/right.webp',
  },
  differences: [
    {
      id: 'neonsign-wreath',
      x: 50,
      y: 17.5,
      rx: 10,
      ry: 8,
      title: { zh: '庭院中央拱門上的裝飾', en: 'Decoration on Center Courtyard Arch' },
      wrong: {
        zh: '左圖拱門上方換成發光粉紅霓虹「WEDDING」招牌與銀色迪斯可彩球',
        en: 'Left hangs a glowing pink neon "WEDDING" sign and silver disco ball',
      },
      right: {
        zh: '右圖為編織清新的葡萄藤與鮮花花環裝飾',
        en: 'Right adorns the arch with fresh grapevine garlands and a floral wreath',
      },
      verse: { zh: '約翰福音 2:1–2', en: 'John 2:1–2' },
    },
    {
      id: 'sunglasses-couple',
      x: 51.5,
      y: 34,
      rx: 8,
      ry: 7.5,
      title: { zh: '席間新郎與新娘的舉動與造型', en: "Bride and Groom's Accessories & Pose" },
      wrong: {
        zh: '左圖新郎新娘戴著黑色現代墨鏡，新郎還舉起智慧型手機玩自拍',
        en: 'Left puts dark modern sunglasses on the couple as the groom snaps a selfie',
      },
      right: {
        zh: '右圖新人頭戴素雅花冠、牽手微笑，享受親友溫馨祝福',
        en: 'Right shows the couple wearing floral crowns and holding hands warmly',
      },
      verse: { zh: '約翰福音 2:9–10', en: 'John 2:9–10' },
    },
    {
      id: 'guitar-dj',
      x: 11.5,
      y: 52,
      rx: 10,
      ry: 8.5,
      title: { zh: '左側兩位婚禮樂師的樂器', en: 'Instruments Played by Musicians' },
      wrong: {
        zh: '左圖樂師拿著紅色電吉他，身旁還架起現代 DJ 混音盤並掛著耳罩耳機',
        en: 'Left gives the musicians a red electric guitar, DJ turntable, and headphones',
      },
      right: {
        zh: '右圖為加利利傳統喜慶使用的木製小豎琴（里拉琴）與圓形手鼓',
        en: 'Right shows a traditional wooden lyre and round frame drum (tambourine)',
      },
      verse: { zh: '約翰福音 2:2', en: 'John 2:2' },
    },
    {
      id: 'cake-pizza-table',
      x: 32.5,
      y: 59,
      rx: 8,
      ry: 9.5,
      title: { zh: '婚宴長桌中央的餐點', en: 'Food on the Banquet Table' },
      wrong: {
        zh: '左圖桌面擺著白色三層現代翻糖婚禮蛋糕與打開的紙盒美式披薩',
        en: 'Left puts a three-tier white fondant wedding cake and open pizza box',
      },
      right: {
        zh: '右圖為無花果、石榴、橄欖、葡萄與現烤扁麵餅等傳統地中海筵席',
        en: 'Right serves flatbreads, bowls of figs, olives, pomegranates, and grapes',
      },
      verse: { zh: '約翰福音 2:3', en: 'John 2:3' },
    },
    {
      id: 'boba-tablet-steward',
      x: 74.5,
      y: 54,
      rx: 7.5,
      ry: 9,
      title: { zh: '管筵席的手中所持物件', en: "Items in the Steward's Hands" },
      wrong: {
        zh: '左圖管筵席右手拿插著吸管與小傘的塑膠珍珠奶茶，左手滑著平板電腦',
        en: 'Left puts a plastic boba tea cup with umbrella and a modern tablet in his hands',
      },
      right: {
        zh: '右圖管筵席驚喜高舉盛滿紅酒的陶杯，讚嘆「你倒把好酒留到如今」',
        en: 'Right shows the steward lifting a clay goblet of rich red wine in delight',
      },
      verse: { zh: '約翰福音 2:9–10', en: 'John 2:9–10' },
    },
    {
      id: 'kettle-delivery-servant',
      x: 90,
      y: 66.5,
      rx: 9.5,
      ry: 12.5,
      title: { zh: '右側僕人的倒酒器具與身邊物品', en: "Servant's Pitcher and Nearby Bag" },
      wrong: {
        zh: '左圖僕人拿著插電線的不鏽鋼現代電熱水壺倒水，身後還放著綠色外送保溫箱',
        en: 'Left uses a corded chrome electric kettle with a green delivery bag behind him',
      },
      right: {
        zh: '右圖僕人手持素雅紅陶水壺與木杓，依耶穌吩咐將水缸倒滿舀出',
        en: 'Right shows the servant pouring with a terracotta pitcher and wooden ladle',
      },
      verse: { zh: '約翰福音 2:7–8', en: 'John 2:7–8' },
    },
    {
      id: 'vending-jars',
      x: 65.5,
      y: 86,
      rx: 11.5,
      ry: 12.5,
      title: { zh: '右下前景的潔淨大石缸', en: 'Large Ceremonial Water Jars' },
      wrong: {
        zh: '左圖其中三口石缸被換成紅色自動販賣機與不鏽鋼自助飲料機',
        en: 'Left replaces three stone jars with a red vending machine and drink dispenser',
      },
      right: {
        zh: '右圖完整擺放著「照猶太人潔淨的規矩」預備的六口大型雕石水缸',
        en: 'Right lines up all six large carved limestone purification water jars',
      },
      verse: { zh: '約翰福音 2:6', en: 'John 2:6' },
    },
    {
      id: 'suitcase-extinguisher',
      x: 19,
      y: 87.5,
      rx: 16.5,
      ry: 12,
      title: { zh: '左下角石階與地面的物品', en: 'Items at Bottom-Left Steps' },
      wrong: {
        zh: '左圖石階上的泥油燈消失，原本的麵包籃與陶瓶換成青色滾輪行李箱與紅色滅火器',
        en: 'Left removes the oil lamp and swaps the basket and jar for a suitcase and fire extinguisher',
      },
      right: {
        zh: '右圖溫馨點亮泥製油燈，旁置裝滿麵餅的編織竹籃與雙耳陶甕',
        en: 'Right glows with a clay oil lamp beside a wicker bread basket and terracotta amphora',
      },
      verse: { zh: '約翰福音 2:1–3', en: 'John 2:1–3' },
    },
  ],
  completionStudy: {
    passageRef: {
      zh: '約翰福音 2:1–11（和合本）',
      en: 'John 2:1–11 (Summary / Public Domain)',
    },
    passages: [
      {
        ref: { zh: '約翰福音 2:6–7', en: 'John 2:6–7' },
        zh: '「照猶太人潔淨的規矩，有六口石缸擺在那裡，每口可以盛兩三桶水。耶穌對用人說：『把缸倒滿了水。』他們就倒滿了，直到缸口。」',
        en: '"Nearby stood six stone water jars used for Jewish purification rites, each holding twenty to thirty gallons. Jesus told the servants to fill the jars with water, and they filled them to the brim."',
      },
      {
        ref: { zh: '約翰福音 2:9–11', en: 'John 2:9–11' },
        zh: '「管筵席的嘗了那水變的酒，並不知道是哪裡來的，只有舀水的用人知道……這是耶穌所行的頭一件神蹟，是在加利利的迦拿行的，顯出他的榮耀來，他的門徒就信他了。」',
        en: '"When the master of the banquet tasted the water turned into wine, he praised the bridegroom for saving the best wine until now. This first sign in Cana of Galilee revealed Jesus’ glory, and his disciples believed in him."',
      },
    ],
    commentaryTitle: {
      zh: '經文與歷史背景解說',
      en: 'Scripture & Historical Commentary',
    },
    commentary: [
      {
        heading: {
          zh: '為什麼是「石缸」而不是陶罐？',
          en: 'Why Six Stone Water Jars?',
        },
        zh: '依猶太律法與潔淨條例，陶製器皿若沾染不潔必須打碎，而整塊石灰岩鑿成的「石缸」不會染污（利 11:33）。迦拿這六口大石缸每口可裝約 75–115 公升水，專供賓客飯前洗手潔淨之用；耶穌藉著日常的潔淨石缸，將舊有禮儀轉化為豐盛喜樂的新生命記號。',
        en: 'Under Jewish purity customs, carved limestone jars could not become ritually unclean like clay pots. Each held roughly 20–30 gallons for handwashing—making the abundant transformation into fine wine a vivid sign of grace surpassing old rituals.',
      },
      {
        heading: {
          zh: '順服的僕人見證神蹟',
          en: 'Servants Who Obeyed Saw the Miracle',
        },
        zh: '馬利亞簡短提醒僕人「他告訴你們什麼，你們就做什麼」（約 2:5）。在缺酒的尷尬時刻，僕人毫無疑問地抬水倒滿六口大石缸直到缸口，又舀出來端給管筵席的——經文特別註明「只有舀水的用人知道」這美酒從何而來。',
        en: 'Following Mary’s counsel to do whatever Jesus said, the servants quietly filled the heavy stone jars to the brim and drew from them in faith. Scripture emphasizes that the servants alone knew the true source of the miracle.',
      },
      {
        heading: {
          zh: '「把好酒留到如今」的屬靈意義',
          en: 'Saving the Best Wine Until Now',
        },
        zh: '耶穌所行的頭一件神蹟不是在莊嚴的聖殿，而是在平凡加利利村莊的婚宴上，顯明神樂意進入人的喜怒哀樂，並賜下遠超世人期待的豐盛恩典。這也成為耶穌公開彰顯榮耀的起點，堅固了門徒的信心。',
        en: 'Jesus’ first recorded sign occurred not in the temple but at a joyful village wedding—showing his care for ordinary human celebration and revealing his glory as the One who brings lasting joy and abundance.',
      },
    ],
  },
};
