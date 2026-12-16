export default {
  id: 'jesus-calms-storm',
  title: {
    zh: '耶穌平靜風浪',
    en: 'Jesus Calms the Storm',
  },
  subtitle: {
    zh: '找出左圖中 8 處與《馬可福音》4 章記載不符的細節',
    en: 'Spot 8 inaccuracies on the left that conflict with Mark 4',
  },
  scriptureRef: {
    zh: '馬可福音 4:35–41',
    en: 'Mark 4:35–41',
  },
  categories: {
    book: 'mark',
    characters: ['jesus', 'disciples'],
    place: 'sea-of-galilee',
    era: 'gospels',
  },
  images: {
    wrong: 'assets/scenes/jesus-calms-storm/wrong.webp',
    right: 'assets/scenes/jesus-calms-storm/right.webp',
  },
  differences: [
    {
      id: 'sunrainbow-clouds',
      x: 19,
      y: 19,
      rx: 17,
      ry: 16,
      title: { zh: '左上方的天色景象', en: 'Sky Above the Waves' },
      wrong: {
        zh: '左圖是萬里晴空、笑臉黃色大太陽與七彩彩虹橋',
        en: 'Left shows cheerful blue sky with a smiling cartoon sun and rainbow arc',
      },
      right: {
        zh: '右圖為「忽然起了暴風」之後，烏雲散開、破曉金光照下海面',
        en: 'Right depicts parting dark storm clouds with golden light breaking through',
      },
      verse: { zh: '馬可福音 4:37, 39', en: 'Mark 4:37, 39' },
    },
    {
      id: 'helicopter-sky',
      x: 86,
      y: 13,
      rx: 10.5,
      ry: 9.5,
      title: { zh: '右上空中的景象', en: 'Object in Upper-Right Sky' },
      wrong: {
        zh: '左圖右上天空盤旋著一架紅白塗裝的現代海上搜救直升機',
        en: 'Left puts a red-and-white modern Coast Guard rescue helicopter in the sky',
      },
      right: {
        zh: '右圖只有暴風漸退後的深灰雲層與遠方加利利海山岸',
        en: 'Right has only clearing storm clouds over the distant Galilean hills',
      },
      verse: { zh: '馬可福音 4:37', en: 'Mark 4:37' },
    },
    {
      id: 'beachumbrella-sail',
      x: 62,
      y: 26,
      rx: 24,
      ry: 14.5,
      title: { zh: '船桅上方架設的帆具', en: 'Sail Mounted on the Mast' },
      wrong: {
        zh: '左圖船桅頂上撐開了一把巨大的紅白條紋現代沙灘大陽傘',
        en: 'Left mounts a giant red-and-white striped beach patio umbrella on mast',
      },
      right: {
        zh: '右圖是加利利海古漁船木桅桿上懸掛的米白色方形麻布風帆',
        en: 'Right displays an ancient cream linen square sail rigged to wooden mast',
      },
      verse: { zh: '馬可福音 4:36–37', en: 'Mark 4:36–37' },
    },
    {
      id: 'rainumbrella-jesus',
      x: 30,
      y: 39.5,
      rx: 11,
      ry: 13,
      title: { zh: '耶穌右手舉起的姿勢與物件', en: "What Is in Jesus' Hand" },
      wrong: {
        zh: '左圖耶穌右手撐著一把鮮黃色白點點現代雨傘遮擋在頭上',
        en: 'Left places an open yellow polka-dot rain umbrella in Jesus’s hand',
      },
      right: {
        zh: '右圖耶穌醒來後鎮定站立，伸出空手斥責風浪：「住了吧！靜了吧！」',
        en: 'Right shows Jesus raising His bare hand in authority to quiet the storm',
      },
      verse: { zh: '馬可福音 4:39', en: 'Mark 4:39' },
    },
    {
      id: 'lifevests-disciples',
      x: 65,
      y: 58,
      rx: 15,
      ry: 12.5,
      title: { zh: '船上門徒們穿戴的裝備', en: "Disciples' Gear on Deck" },
      wrong: {
        zh: '左圖四位門徒套著亮橘色充氣救生衣，額頭上還戴著藍色蛙鏡',
        en: 'Left equips the four disciples with orange life vests and blue swim goggles',
      },
      right: {
        zh: '右圖門徒們穿著簡樸漁夫古衣握緊纜繩船槳，滿臉敬畏望著耶穌',
        en: 'Right depicts the disciples in simple Galilean tunics gripping ropes',
      },
      verse: { zh: '馬可福音 4:38, 41', en: 'Mark 4:38, 41' },
    },
    {
      id: 'motorboat-hull',
      x: 57,
      y: 76,
      rx: 36,
      ry: 12,
      title: { zh: '眾人所乘船隻的船體材質', en: 'Hull of the Boat' },
      wrong: {
        zh: '左圖船身變成光滑亮面紅白相間的現代玻璃纖維遊艇快艇',
        en: 'Left turns the boat into a sleek white-and-red modern fiberglass hull',
      },
      right: {
        zh: '右圖是第一世紀加利利海漁夫使用的樸實棕色木板拼接木漁船',
        en: 'Right portrays a weathered first-century wooden Galilean fishing boat',
      },
      verse: { zh: '馬可福音 4:36', en: 'Mark 4:36' },
    },
    {
      id: 'flamingo-waves',
      x: 15,
      y: 86,
      rx: 13.5,
      ry: 12,
      title: { zh: '左下海面上漂浮的物品', en: 'Objects Floating in Left Waves' },
      wrong: {
        zh: '左圖海浪上漂著亮粉紅色紅鶴充氣泳圈與黃色橡皮小鴨玩具',
        en: 'Left puts a bright pink flamingo swim ring and rubber duck in the waves',
      },
      right: {
        zh: '右圖是漸漸平靜下來的加利利海藍綠色波浪，水面乾乾淨淨',
        en: 'Right shows only the churning turquoise Sea of Galilee waves settling',
      },
      verse: { zh: '馬可福音 4:39', en: 'Mark 4:39' },
    },
    {
      id: 'cooler-stern',
      x: 88,
      y: 57.5,
      rx: 9,
      ry: 16.5,
      title: { zh: '船尾平台上擺放的物品', en: 'Items at the Boat Stern' },
      wrong: {
        zh: '左圖船尾擺著紅白塑膠現代冰桶，旁邊插著一支長長現代紡車釣竿',
        en: 'Left puts a red-white plastic picnic cooler and spinning rod at the stern',
      },
      right: {
        zh: '右圖為「耶穌在船尾上，枕著枕頭睡覺」的條紋帆布枕與捲好的繩網',
        en: 'Right keeps the striped stern cushion pillow and coiled brown fishing net',
      },
      verse: { zh: '馬可福音 4:38', en: 'Mark 4:38' },
    },
  ],
  completionStudy: {
    passageRef: {
      zh: '馬可福音 4:37–41（和合本）',
      en: 'Mark 4:37–41 (Summary / Public Domain)',
    },
    passages: [
      {
        ref: { zh: '馬可福音 4:37–39', en: 'Mark 4:37–39' },
        zh: '「忽然起了暴風，波浪打入船內，甚至船要滿了水。耶穌在船尾上，枕著枕頭睡覺。……耶穌醒了，斥責風，向海說：『住了吧！靜了吧！』風就止住，大大的平靜了。」',
        en: '"A furious squall arose and the waves broke over the boat so that it was nearly swamped. Jesus was in the stern, sleeping on a cushion. Waking up, he rebuked the wind and said to the waves, Peace! Be still! Then the wind died down and it became completely calm."',
      },
      {
        ref: { zh: '馬可福音 4:40–41', en: 'Mark 4:40–41' },
        zh: '「耶穌對他們說：『為什麼膽怯？你們還沒有信心嗎？』他們就大大的懼怕，彼此說：『這到底是誰，連風和海也聽從他了？』」',
        en: '"He asked them, Why are you so afraid? Do you still have no faith? Filled with great awe, they said to one another, Who then is this, that even the wind and the sea obey him?"',
      },
    ],
    commentaryTitle: {
      zh: '經文與歷史背景解說',
      en: 'Scripture & Historical Commentary',
    },
    commentary: [
      {
        heading: { zh: '加利利海的突發狂風與漁船的構造', en: 'Sudden Squalls on Galilee & First-Century Boats' },
        zh: '加利利海地處海平面以下約兩百公尺的盆地，四周環山；當北面黑門山的冷空氣順著峽谷猛灌入溫暖湖面，往往毫無預警掀起動輒淹沒小船的「暴風」。右圖還原了當地發現的一世紀木船（長約八公尺），船尾設有稍高的甲板可讓領航者或乘客「枕著枕頭」休息。',
        en: 'Lying roughly 200 meters below sea level surrounded by hills, the Sea of Galilee experiences sudden violent squalls when cool mountain winds plunge through valleys. First-century Galilean boats measured around 8 meters long, with a raised stern bench holding a cushion.',
      },
      {
        heading: { zh: '經驗豐富的漁夫為何驚慌失措？', en: 'Why Seasoned Fishermen Terrified & Jesus Slept' },
        zh: '彼得、雅各、約翰都是從小在加利利海捕魚的老練漁夫，只有面對真正九死一生的狂浪才會喊「我們喪命啦」。然而在同樣一條船上，耶穌因完全信靠天父而安然熟睡，並提醒門徒真正的問題不在海浪有多大，而在於信心是否紮根在祂身上。',
        en: 'Experienced fishermen like Peter and John cried out in terror only because the boat was truly sinking. Yet in the exact same storm Jesus slept in peace, showing that true security lies not in calm weather but in trusting who rides in the boat with us.',
      },
      {
        heading: { zh: '連風和海也聽從祂：創造主的神性顯明', en: '"Even the Wind and Sea Obey Him": Creator’s Authority' },
        zh: '舊約詩篇多次見證唯獨耶和華能「使狂風止息，波浪就平靜」（詩 107:29）。耶穌一句「住了吧！靜了吧！」瞬間令風浪「大大的平靜」，直接回答了門徒的疑問：「這到底是誰？」——祂正是掌管宇宙萬有的主耶穌基督。',
        en: 'Throughout the Psalms (e.g., Psalm 107:29), only God commands raging seas into stillness. By silencing wind and wave with two words, Jesus revealed His divine authority as Lord of creation right in the middle of His disciples’ crisis.',
      },
    ],
  },
};
