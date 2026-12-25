export default {
  id: 'nehemiah-rebuilds-wall',
  title: {
    zh: '尼希米帶領百姓重建耶路撒冷城牆',
    en: "Nehemiah Rebuilds Jerusalem's Wall",
  },
  subtitle: {
    zh: '找出左圖中 8 處與《尼希米記》2–4 章記載不符的細節',
    en: 'Spot 8 inaccuracies on the left that conflict with Nehemiah 2–4',
  },
  scriptureRef: {
    zh: '尼希米記 2:17–4:23',
    en: 'Nehemiah 2:17–4:23',
  },
  categories: {
    book: 'nehemiah',
    characters: ['nehemiah', 'israelites'],
    place: 'jerusalem',
    era: 'exile',
  },
  images: {
    wrong: 'assets/scenes/nehemiah-rebuilds-wall/wrong.webp',
    right: 'assets/scenes/nehemiah-rebuilds-wall/right.webp',
  },
  differences: [
    {
      id: 'tower-crane',
      x: 83.5,
      y: 25,
      rx: 13.5,
      ry: 14.5,
      title: { zh: '右上方遠處城區升起的機械', en: 'Machine Rising Behind Rooftops' },
      wrong: {
        zh: '左圖耶路撒冷遠處石屋後方矗立著高大的黃色現代建築塔式起重機',
        en: 'Left raises a tall yellow modern construction tower crane above the skyline',
      },
      right: {
        zh: '右圖為晴朗藍天白雲映照下的猶大山丘與耶路撒冷石屋',
        en: 'Right shows only peaceful Judean hills and pale stone roofs under blue sky',
      },
      verse: { zh: '尼希米記 2:17', en: 'Nehemiah 2:17' },
    },
    {
      id: 'megaphone-watchman',
      x: 22.5,
      y: 17.5,
      rx: 6.5,
      ry: 9.5,
      title: { zh: '左上城牆守望者的通訊工具', en: "Watchman's Signalling Gear" },
      wrong: {
        zh: '左圖守望者拿著紅白現代擴音大聲公喊話，腰間還別著黑色對講機',
        en: 'Left replaces the horn with a red-and-white megaphone and belt walkie-talkie',
      },
      right: {
        zh: '右圖守望者依經文吹響傳統彎曲公羊角號角，提醒眾人警醒集合',
        en: 'Right shows the watchman blowing a traditional curved ram’s horn trumpet',
      },
      verse: { zh: '尼希米記 4:18, 20', en: 'Nehemiah 4:18, 20' },
    },
    {
      id: 'hardhats-vests',
      x: 54,
      y: 24,
      rx: 15,
      ry: 11.5,
      title: { zh: '城牆上方砌石工人的穿著裝備', en: "Wall Builders' Safety Gear" },
      wrong: {
        zh: '左圖兩位工人戴著鮮黃色現代工地安全帽，身穿橘色反光背心',
        en: 'Left puts yellow hard hats and orange reflective safety vests on the builders',
      },
      right: {
        zh: '右圖百姓裹著傳統頭巾與素樸粗麻短袍，專心修補石灰岩城牆',
        en: 'Right dresses the builders in simple linen headcloths and humble tunics',
      },
      verse: { zh: '尼希米記 4:6', en: 'Nehemiah 4:6' },
    },
    {
      id: 'blueprint-laser',
      x: 63,
      y: 71,
      rx: 9.5,
      ry: 11.5,
      title: { zh: '尼希米雙手中拿著的規劃工具', en: "Tools in Nehemiah's Hands" },
      wrong: {
        zh: '左圖尼希米抱著藍色現代工程藍圖捲與黃黑數位雷射測距儀',
        en: 'Left gives Nehemiah a rolled blue blueprint and a handheld laser meter',
      },
      right: {
        zh: '右圖尼希米展開手繪城牆草圖的羊皮卷軸，鼓勵眾人同心建造',
        en: 'Right shows Nehemiah holding an unrolled parchment wall-plan scroll',
      },
      verse: { zh: '尼希米記 2:17–18', en: 'Nehemiah 2:17–18' },
    },
    {
      id: 'concrete-mixer',
      x: 24,
      y: 70,
      rx: 9.5,
      ry: 10,
      title: { zh: '左側兩位幫手搬運建材的工具', en: "Helpers' Hauling Equipment" },
      wrong: {
        zh: '左圖兩人之間換成一台帶輪黃色現代電動手推水泥攪拌機',
        en: 'Left replaces the wooden barrow with a yellow wheeled electric concrete mixer',
      },
      right: {
        zh: '右圖兩人合力抬著木製搬運擔架，扛運整齊鑿好的石灰岩石塊',
        en: 'Right shows two helpers carrying a carved limestone block on a wooden frame',
      },
      verse: { zh: '尼希米記 4:10, 17', en: 'Nehemiah 4:10, 17' },
    },
    {
      id: 'cones-barricade',
      x: 45.5,
      y: 69,
      rx: 10.5,
      ry: 9.5,
      title: { zh: '中央城門通道旁擺放的設施', en: 'Objects Beside the City Gate' },
      wrong: {
        zh: '左圖擺著兩只橘白條紋塑膠交通三角錐與「UNDER CONSTRUCTION」黃黑施工護欄',
        en: 'Left sets orange traffic cones and an "UNDER CONSTRUCTION" barricade sign',
      },
      right: {
        zh: '右圖整齊堆放著待砌上城牆的石灰岩石塊與一把傳統木柄鐵鎚',
        en: 'Right stacks squared pale building stones beside a simple mason’s hammer',
      },
      verse: { zh: '尼希米記 3:1–3', en: 'Nehemiah 3:1–3' },
    },
    {
      id: 'drill-toolbox',
      x: 19,
      y: 88.5,
      rx: 14.5,
      ry: 11,
      title: { zh: '左下前景擺放的泥作與工具', en: 'Tools in Bottom-Left Foreground' },
      wrong: {
        zh: '左圖換成紅色現代無線充電電鑽與藍色硬殼塑膠工具箱',
        en: 'Left swaps the tub and trowels for a red cordless drill and blue toolbox',
      },
      right: {
        zh: '右圖為盛滿灰泥的木桶與數把鐵木傳統砌磚泥鏟',
        en: 'Right rests a wooden lime-mortar tub beside traditional bricklaying trowels',
      },
      verse: { zh: '尼希米記 4:17', en: 'Nehemiah 4:17' },
    },
    {
      id: 'crates-waterpack',
      x: 86.5,
      y: 73.5,
      rx: 12.5,
      ry: 20.5,
      title: { zh: '右下角城牆邊備用的裝備物資', en: 'Supplies at Bottom-Right Wall' },
      wrong: {
        zh: '左圖換成兩只疊放的橘色塑膠安全裝備箱與一提塑膠瓶裝礦泉水',
        en: 'Left replaces the weapons with orange plastic gear crates and bottled water',
      },
      right: {
        zh: '右圖呼應「一手做工，一手拿兵器」，備妥木製圓盾、長矛與箭袋',
        en: 'Right keeps wooden shields, bronze spears, and a quiver of arrows ready',
      },
      verse: { zh: '尼希米記 4:16–18', en: 'Nehemiah 4:16–18' },
    },
  ],
  completionStudy: {
    passageRef: {
      zh: '尼希米記 2:17–18；4:6, 17（和合本）',
      en: 'Nehemiah 2:17–18; 4:6, 17 (Summary / Public Domain)',
    },
    passages: [
      {
        ref: { zh: '尼希米記 2:17–18', en: 'Nehemiah 2:17–18' },
        zh: '「我對他們說：『……來吧，我們重建耶路撒冷的城牆，免得再受凌辱！』……他們就說：『我們起來建造吧！』於是他們奮勇做這善工。」',
        en: '"Nehemiah urged the people: Come, let us rebuild the wall of Jerusalem! Encouraged by God’s gracious hand, they replied: Let us start rebuilding—and strengthened their hands for the good work."',
      },
      {
        ref: { zh: '尼希米記 4:6, 17', en: 'Nehemiah 4:6, 17' },
        zh: '「這樣，我們修造城牆，城牆就都連絡，高至一半，因為百姓專心做工。……修造城牆的、扛抬材料的，都一手做工，一手拿兵器。」',
        en: '"So the wall rose to half its height, for the people worked with all their heart—builders and carriers alike doing the work with one hand while holding a weapon in the other."',
      },
    ],
    commentaryTitle: {
      zh: '經文與歷史背景解說',
      en: 'Scripture & Historical Commentary',
    },
    commentary: [
      {
        heading: {
          zh: '歸回重建：從波斯酒政到耶路撒冷省長',
          en: 'From Royal Cupbearer to Rebuilder of Jerusalem',
        },
        zh: '尼希米原是波斯王亞達薛西身邊深受信任的酒政，聽聞故鄉耶路撒冷城牆拆毀、城門被火焚燒，便流淚禁食禱告，並蒙王恩准返回猶大帶領百姓展開歸回重建大業。',
        en: 'Serving as cupbearer to Persia’s King Artaxerxes, Nehemiah wept and prayed upon hearing Jerusalem’s walls lay in ruins. Granted royal permission, he returned home to rally the returning exiles.',
      },
      {
        heading: {
          zh: '「一手做工，一手拿兵器」的警醒同心',
          en: 'Working With One Hand, Guarding With the Other',
        },
        zh: '面對外敵嘲笑與偷襲威脅，尼希米一面禱告倚靠神，一面安排守望與吹角信號，讓百姓在建造的同時保持警醒，展現出信心禱告與實際行動並行的榜樣。',
        en: 'When surrounding opponents threatened to attack, Nehemiah paired earnest prayer with practical vigilance—posting watchmen with trumpets and keeping shields and spears close beside every trowel.',
      },
      {
        heading: {
          zh: '五十二天完工：百姓專心做工的見證',
          en: 'Completed in Just Fifty-Two Days',
        },
        zh: '尼希米記第 3 章詳細記錄祭司、金匠、作香的、女子與各家各戶分段分工、齊心修補自家對面的城牆。短短五十二天城牆便告完工，連仇敵都看出這工完成「是出乎我們的神」。',
        en: 'Families, priests, artisans, and daughters worked side by side repairing sections near their own homes. Finishing the wall in just 52 days proved even to their enemies that the work was accomplished with God’s help.',
      },
    ],
  },
};
