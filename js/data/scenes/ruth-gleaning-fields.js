export default {
  id: 'ruth-gleaning-fields',
  title: {
    zh: '路得在波阿斯麥田拾穗',
    en: "Ruth Gleans in Boaz's Field",
  },
  subtitle: {
    zh: '找出左圖中 8 處與《路得記》2 章記載不符的細節',
    en: 'Spot 8 inaccuracies on the left that conflict with Ruth 2',
  },
  scriptureRef: {
    zh: '路得記 2:1–17',
    en: 'Ruth 2:1–17',
  },
  categories: {
    book: 'ruth',
    characters: ['ruth', 'boaz'],
    place: 'bethlehem',
    era: 'judges',
  },
  images: {
    wrong: 'assets/scenes/ruth-gleaning-fields/wrong.webp',
    right: 'assets/scenes/ruth-gleaning-fields/right.webp',
  },
  differences: [
    {
      id: 'harvester-field',
      x: 34,
      y: 29,
      rx: 8,
      ry: 6,
      title: { zh: '左上遠方伯利恆田野中的機具', en: 'Machine in Distant Field' },
      wrong: {
        zh: '左圖遠方金色麥田裡停著一台紅色現代大型農用聯合收割機',
        en: 'Left parks a bright red modern agricultural combine harvester in the field',
      },
      right: {
        zh: '右圖為寧靜陽光下人工收割的伯利恆山坡大麥田',
        en: 'Right shows quiet sunlit terraced barley fields below Bethlehem',
      },
      verse: { zh: '路得記 2:3', en: 'Ruth 2:3' },
    },
    {
      id: 'gazebo-solar',
      x: 84,
      y: 23,
      rx: 15.8,
      ry: 16.5,
      title: { zh: '右上方收割工人歇息的遮陽棚', en: 'Harvesters’ Shade Shelter' },
      wrong: {
        zh: '左圖換成藍白條紋現代折疊露營帳篷，棚頂還裝著太陽能板',
        en: 'Left replaces the canopy with a blue-and-white pop-up tent and solar panel',
      },
      right: {
        zh: '右圖為用木柱與亞麻粗布搭建的簡樸田間遮陽涼棚',
        en: 'Right shades workers beneath a rustic timber shelter draped with woven cloth',
      },
      verse: { zh: '路得記 2:7', en: 'Ruth 2:7' },
    },
    {
      id: 'tablet-radio-boaz',
      x: 61.5,
      y: 55,
      rx: 10,
      ry: 13,
      title: { zh: '波阿斯雙手中拿著的物品', en: "Items in Boaz's Hands" },
      wrong: {
        zh: '左圖波阿斯右手拿著發光現代平板電腦，左手握著黑色天線對講機',
        en: 'Left puts a glowing modern tablet and a black walkie-talkie in Boaz’s hands',
      },
      right: {
        zh: '右圖波阿斯手握木頭長杖與金黃大麥穗，仁慈地招呼前來拾穗的路得',
        en: 'Right shows Boaz holding a wooden staff and golden barley stalks warmly',
      },
      verse: { zh: '路得記 2:4, 8', en: 'Ruth 2:4, 8' },
    },
    {
      id: 'shoppingcart-basket',
      x: 45.5,
      y: 78,
      rx: 11,
      ry: 12.5,
      title: { zh: '路得裝載大麥穗的器具', en: "Ruth's Gleaning Container" },
      wrong: {
        zh: '左圖路得推著一台金屬網格現代超市手推購物車裝滿麥穗',
        en: 'Left swaps Ruth’s basket for a metal modern supermarket shopping cart',
      },
      right: {
        zh: '右圖為輕巧實用的手工編織竹籃，盛裝她彎腰拾起的麥穗',
        en: 'Right depicts a hand-woven wicker basket filled with gleaned barley stalks',
      },
      verse: { zh: '路得記 2:7, 17', en: 'Ruth 2:7, 17' },
    },
    {
      id: 'trimmer-harvester',
      x: 48,
      y: 41,
      rx: 5.5,
      ry: 6,
      title: { zh: '中景收割農夫手持的工具', en: "Background Harvester's Tool" },
      wrong: {
        zh: '左圖收割工人操作著橘色現代電動割草修邊機修剪麥稈',
        en: 'Left gives the harvester an orange modern electric string trimmer',
      },
      right: {
        zh: '右圖工人以傳統彎月形銅製手鐮刀細心收割大麥',
        en: 'Right shows the reaper cutting barley with a curved hand sickle',
      },
      verse: { zh: '路得記 2:3, 9', en: 'Ruth 2:3, 9' },
    },
    {
      id: 'watercooler-jars',
      x: 13.5,
      y: 56,
      rx: 7.5,
      ry: 12,
      title: { zh: '左側橄欖樹下供工人解渴的飲水設備', en: 'Drinking Water Under Olive Tree' },
      wrong: {
        zh: '左圖放著現代辦公室桶裝飲水機與一疊白色免洗紙杯',
        en: 'Left installs an electric office water-cooler dispenser and paper cup stack',
      },
      right: {
        zh: '右圖為波阿斯吩咐僕人打好水、置於樹蔭下的兩口大紅陶水甕',
        en: 'Right rests two large terracotta water jars drawn for thirsty workers',
      },
      verse: { zh: '路得記 2:9', en: 'Ruth 2:9' },
    },
    {
      id: 'boxes-tape',
      x: 16.5,
      y: 85.5,
      rx: 14.5,
      ry: 13.5,
      title: { zh: '左下前景堆放的農作物與物件', en: 'Items at Bottom-Left Edge' },
      wrong: {
        zh: '左圖換成一疊棕色現代瓦楞貨運紙箱與黃色封箱膠帶台',
        en: 'Left replaces the sheaves with cardboard shipping boxes and a tape dispenser',
      },
      right: {
        zh: '右圖整齊堆放著剛收割綑綁好的金黃大麥束',
        en: 'Right stacks neatly bound golden sheaves of freshly reaped barley',
      },
      verse: { zh: '路得記 2:7, 15', en: 'Ruth 2:7, 15' },
    },
    {
      id: 'bento-boba',
      x: 83,
      y: 87.5,
      rx: 13,
      ry: 10,
      title: { zh: '右下田埂餐布上的餐點', en: 'Meal on Bottom-Right Cloth' },
      wrong: {
        zh: '左圖擺著分格彩色現代塑膠便當盒與插吸管的塑膠珍珠奶茶杯',
        en: 'Left serves a modern plastic bento lunchbox and a bubble-tea cup with straw',
      },
      right: {
        zh: '右圖符合經文記載，擺放著烘穗子（烤麥粒）、扁餅與蘸餅用的小醋碗',
        en: 'Right lays out roasted grain, flatbreads, and a clay vinegar dip bowl',
      },
      verse: { zh: '路得記 2:14', en: 'Ruth 2:14' },
    },
  ],
  completionStudy: {
    passageRef: {
      zh: '路得記 2:8–9, 12, 15–16（和合本）',
      en: 'Ruth 2:8–9, 12, 15–16 (Summary / Public Domain)',
    },
    passages: [
      {
        ref: { zh: '路得記 2:12', en: 'Ruth 2:12' },
        zh: '「願耶和華照你所行的賞賜你。你來投靠耶和華——以色列神的翅膀下，願你滿得他的賞賜。」',
        en: '"May the Lord repay you for what you have done, and may you be richly rewarded by the Lord, the God of Israel, under whose wings you have come to take refuge."',
      },
      {
        ref: { zh: '路得記 2:15–16', en: 'Ruth 2:15–16' },
        zh: '「波阿斯吩咐僕人說：『她就是在捆中拾取麥穗，也可以容她，不可羞辱她；並要從捆裡抽出些來，留在地下任她拾取，不可叱嚇她。』」',
        en: '"Boaz instructed his harvesters to let Ruth gather even among the sheaves without reproach, and to pull out extra stalks from the bundles and leave them for her to glean."',
      },
    ],
    commentaryTitle: {
      zh: '經文與歷史背景解說',
      en: 'Scripture & Historical Commentary',
    },
    commentary: [
      {
        heading: {
          zh: '律法中的憐憫：為窮人與外人留下田角麥穗',
          en: 'Gleaning Law: Built-In Care for the Vulnerable',
        },
        zh: '摩西律法明定收割時不可割盡田角，也不可拾取遺落的穗子，要留給窮苦人、孤兒、寡婦與寄居者（利 19:9–10）。摩押女子路得正是憑著這條充滿恩典的律法，勤奮拾穗奉養婆婆拿俄米。',
        en: 'Mosaic law instructed farmers not to harvest field corners or pick up dropped stalks so widows, the poor, and foreigners could gather food with dignity (Leviticus 19:9–10). Ruth leaned on this merciful provision to care for Naomi.',
      },
      {
        heading: {
          zh: '波阿斯的寬厚與「至近親屬」的預表',
          en: 'Boaz’s Generosity as Kinsman-Redeemer',
        },
        zh: '波阿斯不僅讓路得安全飲用僕人打來的水、同吃烘穗子與蘸醋的餅，還暗中吩咐工人多抽出麥穗留給她。他忠實活出神的慈愛，日後更成為救贖這家的大衛王曾祖父，成為基督救贖之愛的預表。',
        en: 'Boaz went far beyond the minimum law—offering protection, water, roasted grain, and extra stalks. As kinsman-redeemer and great-grandfather of King David, Boaz foreshadowed God’s redeeming grace in Christ.',
      },
      {
        heading: {
          zh: '「恰巧」來到波阿斯的田：神隱微的帶領',
          en: 'God’s Quiet Providence in Everyday Faithfulness',
        },
        zh: '在動盪的士師時代，路得記沒有驚天動地的神蹟，卻藉著「恰巧來到波阿斯那塊田」與彼此忠信的日常善行，見證神溫柔而信實的掌權。',
        en: 'Set during the turbulent Judges era, the book of Ruth displays no flashy miracles—only faithful love, daily hard work, and God’s quiet providence guiding Ruth straight to Boaz’s field.',
      },
    ],
  },
};
