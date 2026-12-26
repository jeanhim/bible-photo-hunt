/**
 * Centralized bilingual taxonomy for the 4 classification dimensions:
 * - book (經卷 / Books of the Bible)
 * - character (聖經人物 / Biblical Figures)
 * - place (地方 / Biblical Places)
 * - era (時期 / Biblical Eras)
 *
 * Adding future tags here makes them immediately filterable in the gallery and editor.
 */

export const DIMENSIONS = [
  { key: 'book', zh: '經卷', en: 'Book' },
  { key: 'character', zh: '聖經人物', en: 'Figure' },
  { key: 'place', zh: '地方', en: 'Place' },
  { key: 'era', zh: '時期', en: 'Era' },
];

export const TAXONOMY = {
  book: {
    genesis: { id: 'genesis', zh: '創世記', en: 'Genesis' },
    exodus: { id: 'exodus', zh: '出埃及記', en: 'Exodus' },
    joshua: { id: 'joshua', zh: '約書亞記', en: 'Joshua' },
    judges: { id: 'judges', zh: '士師記', en: 'Judges' },
    ruth: { id: 'ruth', zh: '路得記', en: 'Ruth' },
    '1-samuel': { id: '1-samuel', zh: '撒母耳記上', en: '1 Samuel' },
    '1-kings': { id: '1-kings', zh: '列王紀上', en: '1 Kings' },
    nehemiah: { id: 'nehemiah', zh: '尼希米記', en: 'Nehemiah' },
    esther: { id: 'esther', zh: '以斯帖記', en: 'Esther' },
    job: { id: 'job', zh: '約伯記', en: 'Job' },
    jonah: { id: 'jonah', zh: '約拿書', en: 'Jonah' },
    daniel: { id: 'daniel', zh: '但以理書', en: 'Daniel' },
    matthew: { id: 'matthew', zh: '馬太福音', en: 'Matthew' },
    mark: { id: 'mark', zh: '馬可福音', en: 'Mark' },
    luke: { id: 'luke', zh: '路加福音', en: 'Luke' },
    john: { id: 'john', zh: '約翰福音', en: 'John' },
    acts: { id: 'acts', zh: '使徒行傳', en: 'Acts' },
  },
  character: {
    adam: { id: 'adam', zh: '亞當', en: 'Adam' },
    eve: { id: 'eve', zh: '夏娃', en: 'Eve' },
    noah: { id: 'noah', zh: '挪亞', en: 'Noah' },
    'babel-builders': { id: 'babel-builders', zh: '巴別塔建造者', en: 'Builders of Babel' },
    abraham: { id: 'abraham', zh: '亞伯拉罕', en: 'Abraham' },
    sarah: { id: 'sarah', zh: '撒拉', en: 'Sarah' },
    rebekah: { id: 'rebekah', zh: '利百加', en: 'Rebekah' },
    'abrahams-servant': { id: 'abrahams-servant', zh: '亞伯拉罕的老僕人', en: "Abraham's Servant" },
    jacob: { id: 'jacob', zh: '雅各', en: 'Jacob' },
    'joseph-son-of-jacob': { id: 'joseph-son-of-jacob', zh: '約瑟（雅各之子）', en: 'Joseph (Son of Jacob)' },
    pharaoh: { id: 'pharaoh', zh: '法老', en: 'Pharaoh' },
    job: { id: 'job', zh: '約伯', en: 'Job' },
    'jobs-family': { id: 'jobs-family', zh: '約伯的家人與親友', en: "Job's Family & Friends" },
    moses: { id: 'moses', zh: '摩西', en: 'Moses' },
    miriam: { id: 'miriam', zh: '米利暗', en: 'Miriam' },
    'pharaohs-daughter': { id: 'pharaohs-daughter', zh: '法老的女兒', en: "Pharaoh's Daughter" },
    israelites: { id: 'israelites', zh: '以色列民', en: 'Israelites' },
    joshua: { id: 'joshua', zh: '約書亞', en: 'Joshua' },
    gideon: { id: 'gideon', zh: '基甸', en: 'Gideon' },
    ruth: { id: 'ruth', zh: '路得', en: 'Ruth' },
    boaz: { id: 'boaz', zh: '波阿斯', en: 'Boaz' },
    priests: { id: 'priests', zh: '祭司', en: 'Priests' },
    samuel: { id: 'samuel', zh: '撒母耳', en: 'Samuel' },
    eli: { id: 'eli', zh: '以利', en: 'Eli' },
    david: { id: 'david', zh: '大衛', en: 'David' },
    goliath: { id: 'goliath', zh: '歌利亞', en: 'Goliath' },
    solomon: { id: 'solomon', zh: '所羅門王', en: 'King Solomon' },
    elijah: { id: 'elijah', zh: '以利亞', en: 'Elijah' },
    jonah: { id: 'jonah', zh: '約拿', en: 'Jonah' },
    sailors: { id: 'sailors', zh: '水手', en: 'Sailors' },
    shadrach: { id: 'shadrach', zh: '沙得拉', en: 'Shadrach' },
    meshach: { id: 'meshach', zh: '米煞', en: 'Meshach' },
    abednego: { id: 'abednego', zh: '亞伯尼歌', en: 'Abednego' },
    nebuchadnezzar: { id: 'nebuchadnezzar', zh: '尼布甲尼撒王', en: 'King Nebuchadnezzar' },
    daniel: { id: 'daniel', zh: '但以理', en: 'Daniel' },
    angel: { id: 'angel', zh: '天使', en: 'Angel' },
    'king-darius': { id: 'king-darius', zh: '大利烏王', en: 'King Darius' },
    esther: { id: 'esther', zh: '以斯帖', en: 'Esther' },
    'king-xerxes': { id: 'king-xerxes', zh: '亞哈隨魯王', en: 'King Xerxes' },
    nehemiah: { id: 'nehemiah', zh: '尼希米', en: 'Nehemiah' },
    jesus: { id: 'jesus', zh: '耶穌', en: 'Jesus' },
    'john-the-baptist': { id: 'john-the-baptist', zh: '施洗約翰', en: 'John the Baptist' },
    mary: { id: 'mary', zh: '馬利亞', en: 'Mary' },
    joseph: { id: 'joseph', zh: '約瑟', en: 'Joseph' },
    shepherds: { id: 'shepherds', zh: '牧羊人', en: 'Shepherds' },
    'temple-teachers': { id: 'temple-teachers', zh: '聖殿教師', en: 'Temple Teachers' },
    'samaritan-woman': { id: 'samaritan-woman', zh: '撒馬利亞婦人', en: 'Samaritan Woman' },
    paralytic: { id: 'paralytic', zh: '癱子', en: 'The Paralytic' },
    children: { id: 'children', zh: '小孩子', en: 'Children' },
    'mary-magdalene': { id: 'mary-magdalene', zh: '抹大拉的馬利亞', en: 'Mary Magdalene' },
    disciples: { id: 'disciples', zh: '門徒', en: 'Disciples' },
    boy: { id: 'boy', zh: '獻餅男童', en: 'Boy with Loaves' },
    zacchaeus: { id: 'zacchaeus', zh: '撒該', en: 'Zacchaeus' },
    peter: { id: 'peter', zh: '彼得', en: 'Peter' },
    andrew: { id: 'andrew', zh: '安得烈', en: 'Andrew' },
    'james-apostle': { id: 'james-apostle', zh: '使徒雅各', en: 'James (Apostle)' },
    john: { id: 'john', zh: '約翰', en: 'John' },
    cleopas: { id: 'cleopas', zh: '革流巴', en: 'Cleopas' },
    paul: { id: 'paul', zh: '保羅', en: 'Paul' },
    silas: { id: 'silas', zh: '西拉', en: 'Silas' },
    'philippian-jailer': { id: 'philippian-jailer', zh: '腓立比禁卒', en: 'Philippian Jailer' },
  },
  place: {
    'garden-of-eden': { id: 'garden-of-eden', zh: '伊甸園', en: 'Garden of Eden' },
    'mt-ararat': { id: 'mt-ararat', zh: '亞拉臘山', en: 'Mount Ararat' },
    shinar: { id: 'shinar', zh: '示拿平原（巴別）', en: 'Plain of Shinar (Babel)' },
    hebron: { id: 'hebron', zh: '希伯崙', en: 'Hebron' },
    mamre: { id: 'mamre', zh: '幔利橡樹', en: 'Oaks of Mamre' },
    nahor: { id: 'nahor', zh: '拿鶴城（美索不達米亞）', en: 'City of Nahor (Mesopotamia)' },
    bethel: { id: 'bethel', zh: '伯特利', en: 'Bethel' },
    egypt: { id: 'egypt', zh: '埃及', en: 'Egypt' },
    'land-of-uz': { id: 'land-of-uz', zh: '烏斯地', en: 'Land of Uz' },
    'nile-river': { id: 'nile-river', zh: '尼羅河', en: 'Nile River' },
    'red-sea': { id: 'red-sea', zh: '紅海', en: 'Red Sea' },
    jericho: { id: 'jericho', zh: '耶利哥', en: 'Jericho' },
    'spring-of-harod': { id: 'spring-of-harod', zh: '哈律泉', en: 'Spring of Harod' },
    shiloh: { id: 'shiloh', zh: '示羅', en: 'Shiloh' },
    'valley-of-elah': { id: 'valley-of-elah', zh: '以拉谷', en: 'Valley of Elah' },
    'mt-carmel': { id: 'mt-carmel', zh: '迦密山', en: 'Mount Carmel' },
    'mediterranean-sea': { id: 'mediterranean-sea', zh: '地中海', en: 'Mediterranean Sea' },
    'plain-of-dura': { id: 'plain-of-dura', zh: '杜拉平原', en: 'Plain of Dura' },
    babylon: { id: 'babylon', zh: '巴比倫', en: 'Babylon' },
    susa: { id: 'susa', zh: '書珊城', en: 'Susa' },
    'sea-of-galilee': { id: 'sea-of-galilee', zh: '加利利海', en: 'Sea of Galilee' },
    'jordan-river': { id: 'jordan-river', zh: '約旦河', en: 'Jordan River' },
    cana: { id: 'cana', zh: '迦拿', en: 'Cana' },
    sychar: { id: 'sychar', zh: '敘加（雅各井）', en: "Sychar (Jacob's Well)" },
    capernaum: { id: 'capernaum', zh: '迦百農', en: 'Capernaum' },
    judea: { id: 'judea', zh: '猶太地', en: 'Judea' },
    philippi: { id: 'philippi', zh: '腓立比', en: 'Philippi' },
    jerusalem: { id: 'jerusalem', zh: '耶路撒冷', en: 'Jerusalem' },
    emmaus: { id: 'emmaus', zh: '以馬忤斯', en: 'Emmaus' },
    'mt-of-olives': { id: 'mt-of-olives', zh: '橄欖山', en: 'Mount of Olives' },
    bethlehem: { id: 'bethlehem', zh: '伯利恆', en: 'Bethlehem' },
    'mt-sinai': { id: 'mt-sinai', zh: '西奈山', en: 'Mount Sinai' },
  },
  era: {
    patriarchs: { id: 'patriarchs', zh: '創世與族長時期', en: 'Creation & Patriarchs' },
    exodus: { id: 'exodus', zh: '出埃及與曠野時期', en: 'Exodus & Wilderness' },
    judges: { id: 'judges', zh: '士師時期', en: 'Judges Era' },
    kingdom: { id: 'kingdom', zh: '王國時期', en: 'Kingdom Era' },
    exile: { id: 'exile', zh: '被擄與歸回時期', en: 'Exile & Return' },
    gospels: { id: 'gospels', zh: '福音書時期', en: 'Life of Jesus' },
    'early-church': { id: 'early-church', zh: '早期教會時期', en: 'Early Church' },
  },
};

export function getTag(dimension, id) {
  const bucket = TAXONOMY[dimension];
  if (bucket && bucket[id]) {
    return bucket[id];
  }
  return { id, zh: id, en: id };
}

export function getUsedTagsForDimension(scenes, dimension) {
  const seen = new Map();
  const field = dimension === 'character' ? 'characters' : dimension;
  for (const scene of scenes) {
    const val = scene.categories?.[field] ?? scene.categories?.[dimension];
    const ids = Array.isArray(val) ? val : val ? [val] : [];
    for (const id of ids) {
      if (!seen.has(id)) {
        seen.set(id, getTag(dimension, id));
      }
    }
  }
  return Array.from(seen.values());
}
