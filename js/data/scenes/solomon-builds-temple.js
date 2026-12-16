export default {
  id: 'solomon-builds-temple',
  title: {
    zh: '所羅門王建造聖殿',
    en: 'King Solomon Builds the Temple',
  },
  subtitle: {
    zh: '找出左圖中 8 處與《列王紀上》6–8 章記載不符的細節',
    en: 'Spot 8 inaccuracies on the left that conflict with 1 Kings 6–8',
  },
  scriptureRef: {
    zh: '列王紀上 6:7；7:15–26；8:1–11',
    en: '1 Kings 6:7; 7:15–26; 8:1–11',
  },
  categories: {
    book: '1-kings',
    characters: ['solomon', 'priests'],
    place: 'jerusalem',
    era: 'kingdom',
  },
  images: {
    wrong: 'assets/scenes/solomon-builds-temple/wrong.webp',
    right: 'assets/scenes/solomon-builds-temple/right.webp',
  },
  differences: [
    {
      id: 'crane-sky',
      x: 22,
      y: 20.5,
      rx: 16,
      ry: 15,
      title: { zh: '左上聖殿牆後的設施', en: 'Behind the Upper-Left Wall' },
      wrong: {
        zh: '左圖聖殿院牆後方高聳著一台吊起工字鋼樑的黃色現代塔式起重機',
        en: 'Left raises a tall yellow modern tower construction crane lifting a steel beam',
      },
      right: {
        zh: '右圖只有耶路撒冷晴朗金色天空與聖殿院牆外翠綠的柏樹群',
        en: 'Right displays clear sunlit sky and green cypress trees behind the wall',
      },
      verse: { zh: '列王紀上 6:7, 15', en: '1 Kings 6:7, 15' },
    },
    {
      id: 'solarpanels-roof',
      x: 49.5,
      y: 8.5,
      rx: 14.5,
      ry: 6.5,
      title: { zh: '聖殿屋頂上安裝的設備', en: 'Equipment on Temple Roof' },
      wrong: {
        zh: '左圖聖殿殿頂架設著一排深藍色現代太陽能板與銀色衛星電視碟盤',
        en: 'Left mounts dark-blue solar panels and a silver satellite TV dish on roof',
      },
      right: {
        zh: '右圖為覆蓋精金與香柏木雕花裝飾的聖潔白石殿頂女兒牆',
        en: 'Right shows the clean gold-trimmed cedar roof and carved stone parapet',
      },
      verse: { zh: '列王紀上 6:9, 20', en: '1 Kings 6:9, 20' },
    },
    {
      id: 'barberpoles-pillars',
      x: 70.5,
      y: 39,
      rx: 13,
      ry: 18,
      title: { zh: '聖殿門廊前豎立的兩根大柱', en: 'Two Pillars Flanking Entrance' },
      wrong: {
        zh: '左圖大門兩旁立著兩根紅白藍三色螺旋紋的現代剪髮廳旋轉燈柱',
        en: 'Left replaces the temple pillars with red-white-blue striped barber poles',
      },
      right: {
        zh: '右圖為雕滿石榴與百合花紋的兩根古老銅柱「雅斤」與「波阿斯」',
        en: 'Right depicts the grand sculpted bronze pillars Jachin and Boaz',
      },
      verse: { zh: '列王紀上 7:15–22', en: '1 Kings 7:15–22' },
    },
    {
      id: 'hardhat-solomon',
      x: 23.5,
      y: 55.5,
      rx: 9.5,
      ry: 16,
      title: { zh: '所羅門王的頭冠與手中物品', en: "King Solomon's Crown & Scroll" },
      wrong: {
        zh: '左圖所羅門王頭戴黃色塑膠工地安全帽，手拿藍色建築藍圖捲與銀色大板手',
        en: 'Left swaps Solomon’s crown & scroll for a hard hat, blueprint, and wrench',
      },
      right: {
        zh: '右圖所羅門王佩戴閃耀黃金王冠，捧著展開的羊皮建造書卷察看聖殿',
        en: 'Right shows Solomon wearing his golden crown holding an ancient scroll',
      },
      verse: { zh: '列王紀上 6:1–2；8:1', en: '1 Kings 6:1–2; 8:1' },
    },
    {
      id: 'chainsaw-craftsmen',
      x: 41.5,
      y: 71.5,
      rx: 11.5,
      ry: 19,
      title: { zh: '中間兩位工匠砌石的器具', en: 'Tools Used by the Craftsmen' },
      wrong: {
        zh: '左圖兩位工匠戴上護目鏡，使用橘色鏈鋸與黃色電動鑿岩機，旁放紅色塑膠工具箱',
        en: 'Left gives craftsmen goggles, chainsaw, jackhammer, and a red toolbox',
      },
      right: {
        zh: '右圖工匠徒手安放預先鑿好的白石與香柏木，一旁擺放純金香爐與小壺',
        en: 'Right shows craftsmen fitting stone quietly by hand beside golden vessels',
      },
      verse: { zh: '列王紀上 6:7', en: '1 Kings 6:7' },
    },
    {
      id: 'hottub-bronzesea',
      x: 74,
      y: 62,
      rx: 14,
      ry: 12.5,
      title: { zh: '聖殿院中擺設的大型水盆', en: 'Large Water Basin in Courtyard' },
      wrong: {
        zh: '左圖院中放著一個天藍色現代充氣塑膠戲水池，裡面還飄著彩色充氣浮床',
        en: 'Left replaces the basin with a turquoise inflatable pool and striped float',
      },
      right: {
        zh: '右圖為十二隻銅牛馱著的宏偉鑄銅大水盆「銅海」，供祭司洗濯潔淨',
        en: 'Right portrays the hammered Bronze Sea resting on sculpted bronze oxen',
      },
      verse: { zh: '列王紀上 7:23–26', en: '1 Kings 7:23–26' },
    },
    {
      id: 'paintcans-menorah',
      x: 11.5,
      y: 82,
      rx: 11.5,
      ry: 12.5,
      title: { zh: '左下角擺放的器具', en: 'Items at Bottom-Left Corner' },
      wrong: {
        zh: '左圖石階旁擺著四個彩色現代油漆桶與一支滾筒油漆刷',
        en: 'Left puts colorful metal paint cans and a paint roller beside the steps',
      },
      right: {
        zh: '右圖為點燃聖光的純金七燈台，預備供奉於聖殿聖所內',
        en: 'Right displays the gleaming golden seven-branched lampstand (Menorah)',
      },
      verse: { zh: '列王紀上 7:49', en: '1 Kings 7:49' },
    },
    {
      id: 'forklift-priests',
      x: 84,
      y: 81.5,
      rx: 15.5,
      ry: 18,
      title: { zh: '右下角院落中的人物與貨物', en: 'At the Bottom-Right Courtyard' },
      wrong: {
        zh: '左圖右下停著一台黃色迷你現代堆高機，正叉起兩個棕色瓦楞紙箱',
        en: 'Left parks a yellow mini warehouse forklift lifting cardboard boxes',
      },
      right: {
        zh: '右圖是兩位身穿白袍的祭司捧著精金聖器立於雕鑿整齊的白石塊旁',
        en: 'Right shows two white-robed priests holding gold vessels beside cut stone',
      },
      verse: { zh: '列王紀上 7:48–51；8:4', en: '1 Kings 7:48–51; 8:4' },
    },
  ],
  completionStudy: {
    passageRef: {
      zh: '列王紀上 6:7；8:10–11（和合本）',
      en: '1 Kings 6:7; 8:10–11 (Summary / Public Domain)',
    },
    passages: [
      {
        ref: { zh: '列王紀上 6:7', en: '1 Kings 6:7' },
        zh: '「建殿是用山中鑿成的石頭。建殿的時候，錘子、斧子和別樣鐵器的響聲都沒有聽見。」',
        en: '"In building the temple, only blocks dressed at the quarry were used, and no hammer, chisel or any other iron tool was heard at the temple site while it was being built."',
      },
      {
        ref: { zh: '列王紀上 8:10–11', en: '1 Kings 8:10–11' },
        zh: '「祭司從聖所出來的時候，有雲充滿耶和華的殿；甚至祭司不能站立供職，因為耶和華的榮光充滿了殿。」',
        en: '"When the priests withdrew from the Holy Place, the cloud filled the temple of the Lord. And the priests could not perform their service because of the cloud, for the glory of the Lord filled his temple."',
      },
    ],
    commentaryTitle: {
      zh: '經文與歷史背景解說',
      en: 'Scripture & Historical Commentary',
    },
    commentary: [
      {
        heading: { zh: '聽不見鐵器響聲的靜默聖工', en: 'Silence on Mount Moriah: Stones Dressed at the Quarry' },
        zh: '聖經特別強調建造耶路撒冷摩利亞山聖殿時「錘子、斧子和別樣鐵器的響聲都沒有聽見」（王上 6:7）。所有巨型石灰岩塊與香柏木樑都先在採石場與山地精準量好、切割打磨完畢，運到聖殿基地時只需敬虔靜默地接合安放，顯明對神聖居所的極大敬畏。',
        en: 'Every massive limestone block and cedar beam was measured, cut, and dressed off-site at the quarry before reaching Mount Moriah, so assembly took place in reverent silence—honoring God’s holiness without the clang of iron tools.',
      },
      {
        heading: { zh: '「雅斤」、「波阿斯」與銅海的屬靈象徵', en: 'Jachin, Boaz & the Bronze Sea: Pillars of Faith' },
        zh: '聖殿門口豎立兩根高達十餘公尺的巨大銅柱：右邊叫「雅斤」（意為「祂必建立」），左邊叫「波阿斯」（意為「在祂裡面有力量」），提醒進殿敬拜的百姓，整個國度與敬拜根基都在於神的信實大能；一旁十二隻銅牛馱著的「銅海」則供祭司進入聖所前潔淨洗濯。',
        en: 'Two monumental bronze pillars flanked the temple porch: Jachin ("He establishes") and Boaz ("In Him is strength"), reminding worshipers that Israel’s life rested on God alone. Nearby, the Bronze Sea on twelve bronze oxen provided water for priestly purification.',
      },
      {
        heading: { zh: '神的榮光充滿聖殿，今日聖靈居住在教會中', en: 'From Stone Temple to Living Temples of the Spirit' },
        zh: '所羅門耗時七年建成華美聖殿，獻殿當日神的雲彩榮光充滿其中（王上 8:11）。然而所羅門在禱告中也承認「天和天上的天尚且不足你居住，何況我所建的這殿呢？」到了新約時代，神透過基督使每位信徒與教會成為聖靈的殿（林前 3:16）。',
        en: 'Though Solomon’s temple took seven years and gleamed with gold, he prayed humbly that even the highest heavens cannot contain God (1 Kings 8:27). In the New Covenant, God makes His dwelling directly within believers by His Spirit (1 Corinthians 3:16).',
      },
    ],
  },
};
