export default {
  id: 'fiery-furnace',
  title: {
    zh: '但以理三友在烈火窯中',
    en: 'Shadrach, Meshach, and Abednego in the Fiery Furnace',
  },
  subtitle: {
    zh: '找出左圖中 8 處與《但以理書》3 章記載不符的細節',
    en: 'Spot 8 inaccuracies on the left that conflict with Daniel 3',
  },
  scriptureRef: {
    zh: '但以理書 3:16–28',
    en: 'Daniel 3:16–28',
  },
  categories: {
    book: 'daniel',
    characters: ['shadrach', 'meshach', 'abednego', 'nebuchadnezzar', 'angel'],
    place: 'plain-of-dura',
    era: 'exile',
  },
  images: {
    wrong: 'assets/scenes/fiery-furnace/wrong.webp',
    right: 'assets/scenes/fiery-furnace/right.webp',
  },
  differences: [
    {
      id: 'exhaustfan-chimney',
      x: 29.5,
      y: 12.5,
      rx: 15.5,
      ry: 12.5,
      title: { zh: '左上火窯頂部煙囪的設備', en: 'Top of the Furnace Chimney' },
      wrong: {
        zh: '左圖磚窯頂端加裝了一個大型閃亮銀色現代工業抽風罩與旋轉排氣扇',
        en: 'Left mounts a shiny silver industrial metal exhaust duct and spinning fan',
      },
      right: {
        zh: '右圖是熊熊火苗與火花冒出古老巴比倫泥磚火窯煙囪口的景象',
        en: 'Right shows fierce flames and warm sparks rising from the mudbrick chimney',
      },
      verse: { zh: '但以理書 3:19, 22', en: 'Daniel 3:19, 22' },
    },
    {
      id: 'robot-statue',
      x: 83,
      y: 22,
      rx: 6,
      ry: 15.5,
      title: { zh: '右上平原遠處矗立的巨像', en: 'Giant Statue on Distant Plain' },
      wrong: {
        zh: '左圖平原上立著一尊銀白色配發光藍胸屏的現代科幻機器人巨像',
        en: 'Left erects a gleaming silver-and-cyan modern sci-fi robot statue',
      },
      right: {
        zh: '右圖為尼布甲尼撒王在杜拉平原豎立的高大金像，高六十肘、寬六肘',
        en: 'Right depicts the towering Babylonian golden idol statue on Plain of Dura',
      },
      verse: { zh: '但以理書 3:1', en: 'Daniel 3:1' },
    },
    {
      id: 'sprinkler-arch',
      x: 30.5,
      y: 33.5,
      rx: 25.5,
      ry: 7.5,
      title: { zh: '窯門上方拱石壁安裝的器具', en: 'Fixtures Along Furnace Arch' },
      wrong: {
        zh: '左圖窯拱上方裝著噴灑藍色水霧的紅色自動消防灑水管與「FIRE ALARM」警鈴',
        en: 'Left mounts a red spraying fire-sprinkler pipe and round FIRE ALARM bell',
      },
      right: {
        zh: '右圖只有炙熱火光照映著古老粗糙的巴比倫泥磚拱門',
        en: 'Right shows only bare ancient clay-brick archway glowing in furnace heat',
      },
      verse: { zh: '但以理書 3:19, 22', en: 'Daniel 3:19, 22' },
    },
    {
      id: 'marshmallows-friends',
      x: 29.5,
      y: 59.5,
      rx: 12,
      ry: 11,
      title: { zh: '火窯裡三位希伯來青年的舉動', en: 'Three Hebrew Friends Inside Fire' },
      wrong: {
        zh: '左圖三位青年戴著酷黑太陽眼鏡，手拿長竹籤在火裡烤白色棉花糖',
        en: 'Left puts sunglasses on the three friends roasting white marshmallows',
      },
      right: {
        zh: '右圖三友與神差來的使者在火中絲毫無傷，歡喜讚美行走於烈焰之間',
        en: 'Right shows all three unharmed with the fourth heavenly figure praising God',
      },
      verse: { zh: '但以理書 3:24–27', en: 'Daniel 3:24–27' },
    },
    {
      id: 'firehelmet-king',
      x: 61,
      y: 49,
      rx: 10.5,
      ry: 13.5,
      title: { zh: '尼布甲尼撒王的頭飾與手中物', en: "King Nebuchadnezzar's Helmet & Gun" },
      wrong: {
        zh: '左圖國王頭戴紅色現代消防員頭盔，右手拿著紅色紅外線測溫槍對著火窯測量',
        en: 'Left puts a red firefighter helmet on the king aiming a thermometer gun',
      },
      right: {
        zh: '右圖尼布甲尼撒王頭戴高聳巴比倫金冠，震驚地伸手察看窯中第四位',
        en: 'Right shows the king in tall golden crown raising bare hands in astonishment',
      },
      verse: { zh: '但以理書 3:24–25', en: 'Daniel 3:24–25' },
    },
    {
      id: 'extinguisher-guard',
      x: 89,
      y: 56,
      rx: 9.5,
      ry: 20,
      title: { zh: '最右側站崗侍衛的服裝與裝備', en: "Far-Right Guard's Gear" },
      wrong: {
        zh: '左圖侍衛改穿黃紅反光條現代消防員制服與頭盔，手提紅色滅火器',
        en: 'Left dresses the guard in yellow firefighter gear holding a fire extinguisher',
      },
      right: {
        zh: '右圖是頭戴古銅盔、身穿鱗甲腰佩短劍並手持長矛的巴比倫王宮衛兵',
        en: 'Right depicts a Babylonian palace guard in bronze armor holding a spear',
      },
      verse: { zh: '但以理書 3:20', en: 'Daniel 3:20' },
    },
    {
      id: 'jerrycans-wood',
      x: 22.5,
      y: 87.5,
      rx: 22.5,
      ry: 11.5,
      title: { zh: '左下角火窯旁堆放的物品', en: 'Supplies at Bottom-Left Corner' },
      wrong: {
        zh: '左圖擺放著三個紅色現代塑膠汽油桶與一盤黑色捲起的消防水帶',
        en: 'Left sets three red plastic gasoline cans and a coiled fire hose reel',
      },
      right: {
        zh: '右圖為堆疊的乾柴木頭、古老木製風箱與燒製泥磚塊，用以加熱火窯',
        en: 'Right keeps dry firewood logs, wooden bellows, and clay furnace bricks',
      },
      verse: { zh: '但以理書 3:19', en: 'Daniel 3:19' },
    },
    {
      id: 'electricguitar-harp',
      x: 86.5,
      y: 81.5,
      rx: 13.5,
      ry: 13.5,
      title: { zh: '右下角石凳上的敬拜奏樂器', en: 'Instruments on Bottom-Right Bench' },
      wrong: {
        zh: '左圖石凳上放著紅色現代搖滾電吉他、黑色音響音箱與電子琴合成器',
        en: 'Left places a red electric guitar, black amplifier, and keyboard synthesizer',
      },
      right: {
        zh: '右圖陳設著古巴比倫木製豎琴、彎曲銅角與蘆笛，呼應經文列舉的眾樂器',
        en: 'Right displays an ancient wooden lyre harp, horn, and reed flutes from v.5',
      },
      verse: { zh: '但以理書 3:5, 7', en: 'Daniel 3:5, 7' },
    },
  ],
  completionStudy: {
    passageRef: {
      zh: '但以理書 3:17–18, 24–25（和合本）',
      en: 'Daniel 3:17–18, 24–25 (Summary / Public Domain)',
    },
    passages: [
      {
        ref: { zh: '但以理書 3:17–18', en: 'Daniel 3:17–18' },
        zh: '「『即便如此，我們所事奉的神能將我們從烈火的窯中救出來。王啊，他也必救我們脫離你的手；即或不然，王啊，你當知道我們決不事奉你的神，也不敬拜你所立的金像。』」',
        en: '"If we are thrown into the blazing furnace, the God we serve is able to deliver us from it, and he will deliver us from Your Majesty’s hand. But even if he does not, we want you to know, Your Majesty, that we will not serve your gods or worship the image of gold you have set up."',
      },
      {
        ref: { zh: '但以理書 3:24–25', en: 'Daniel 3:24–25' },
        zh: '「那時，尼布甲尼撒王驚奇，急忙起來，對謀士說：『我們捆起來扔在火裡的不是三個人嗎？……看哪，我見有四個人，並沒有捆綁，在火中遊行，也沒有受傷；那第四個的相貌好像神子。』」',
        en: '"Then King Nebuchadnezzar leaped to his feet in amazement and asked his advisers, Weren’t there three men that we tied up and threw into the fire? Look! I see four men walking around in the fire, unbound and unharmed, and the fourth looks like a son of the gods."',
      },
    ],
    commentaryTitle: {
      zh: '經文與歷史背景解說',
      en: 'Scripture & Historical Commentary',
    },
    commentary: [
      {
        heading: { zh: '「即或不然」的忠貞信心：高過生死抉擇', en: '"Even If He Does Not": Unconditional Loyalty to God' },
        zh: '沙得拉、米煞、亞伯尼歌完全相信神有能力瞬間救他們脫離燒熱七倍的火窯；但更震撼人心的是那句「即或不然」——就算神允許他們在火中殉道，他們也絕不向金像屈膝。真正的信心不是把神當成交易工具，而是在任何結局裡都唯獨忠於真神。',
        en: 'Shadrach, Meshach, and Abednego knew God was fully able to rescue them from a furnace heated seven times hotter. Yet their courage shone brightest in "but even if he does not"—choosing faithfulness to God above survival itself.',
      },
      {
        heading: { zh: '火中的第四位：主在試煉裡親自與我們同行', en: 'The Fourth Man in the Fire: Never Alone in Trials' },
        zh: '神沒有在火窯外面替他們撲滅火焰，而是讓火焰只燒斷捆綁他們的繩索，並親自差遣使者（「那第四個的相貌好像神子」）在烈焰中心與他們一同行走，使他們連一根頭髮也沒有燒焦、甚至身上「也沒有火燎的氣味」（但 3:27）。',
        en: 'God did not spare them from entering the furnace; instead, the fire burned away only their ropes while a heavenly fourth figure walked beside them in the flames—leaving not even the smell of smoke on their robes (Daniel 3:27).',
      },
      {
        heading: { zh: '杜拉平原金像與巴比倫樂器禮儀', en: 'The Plain of Dura & Royal Musical Summons' },
        zh: '但以理書 3:5 詳細列舉角、笛、琵琶、琴、瑟、笙等巴比倫王室樂隊合奏作為向高大金像（高約二十七公尺）下拜的訊號。在舉國皆俯伏的壓力下，這三位異鄉青年挺直的脊樑成為歷代神子民拒絕妥協、見證神大能的榜樣。',
        en: 'Daniel 3:5 lists the full Babylonian royal orchestra—horn, flute, lyre, harp, and pipes—summoning officials across the empire to bow before the 90-foot golden statue. Standing upright while crowds knelt became a timeless witness to God’s power.',
      },
    ],
  },
};
