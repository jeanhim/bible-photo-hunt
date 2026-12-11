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
    '1-samuel': { id: '1-samuel', zh: '撒母耳記上', en: '1 Samuel' },
    john: { id: 'john', zh: '約翰福音', en: 'John' },
    matthew: { id: 'matthew', zh: '馬太福音', en: 'Matthew' },
    exodus: { id: 'exodus', zh: '出埃及記', en: 'Exodus' },
    daniel: { id: 'daniel', zh: '但以理書', en: 'Daniel' },
    luke: { id: 'luke', zh: '路加福音', en: 'Luke' },
    acts: { id: 'acts', zh: '使徒行傳', en: 'Acts' },
  },
  character: {
    noah: { id: 'noah', zh: '挪亞', en: 'Noah' },
    david: { id: 'david', zh: '大衛', en: 'David' },
    goliath: { id: 'goliath', zh: '歌利亞', en: 'Goliath' },
    jesus: { id: 'jesus', zh: '耶穌', en: 'Jesus' },
    boy: { id: 'boy', zh: '獻餅男童', en: 'Boy with Loaves' },
    moses: { id: 'moses', zh: '摩西', en: 'Moses' },
    daniel: { id: 'daniel', zh: '但以理', en: 'Daniel' },
    paul: { id: 'paul', zh: '保羅', en: 'Paul' },
  },
  place: {
    'mt-ararat': { id: 'mt-ararat', zh: '亞拉臘山', en: 'Mount Ararat' },
    'valley-of-elah': { id: 'valley-of-elah', zh: '以拉谷', en: 'Valley of Elah' },
    'sea-of-galilee': { id: 'sea-of-galilee', zh: '加利利海', en: 'Sea of Galilee' },
    jerusalem: { id: 'jerusalem', zh: '耶路撒冷', en: 'Jerusalem' },
    bethlehem: { id: 'bethlehem', zh: '伯利恆', en: 'Bethlehem' },
    'mt-sinai': { id: 'mt-sinai', zh: '西奈山', en: 'Mount Sinai' },
  },
  era: {
    patriarchs: { id: 'patriarchs', zh: '創世與族長時期', en: 'Creation & Patriarchs' },
    kingdom: { id: 'kingdom', zh: '王國時期', en: 'Kingdom Era' },
    gospels: { id: 'gospels', zh: '福音書時期', en: 'Life of Jesus' },
    exodus: { id: 'exodus', zh: '出埃及與曠野時期', en: 'Exodus & Wilderness' },
    exile: { id: 'exile', zh: '被擄與歸回時期', en: 'Exile & Return' },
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
  for (const scene of scenes) {
    const val = scene.categories[dimension];
    const ids = Array.isArray(val) ? val : val ? [val] : [];
    for (const id of ids) {
      if (!seen.has(id)) {
        seen.set(id, getTag(dimension, id));
      }
    }
  }
  return Array.from(seen.values());
}
