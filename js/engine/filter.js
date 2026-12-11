import { getTag } from '../data/taxonomy.js';

/**
 * Filter scenes by all 4 biblical dimensions (Book, Character, Place, Era)
 * plus case-insensitive bilingual keyword search.
 */
export function filterScenes(scenes, { book = '', character = '', place = '', era = '', query = '' } = {}) {
  const q = (query || '').trim().toLowerCase();

  return scenes.filter((scene) => {
    const cats = scene.categories || {};
    if (book && cats.book !== book) return false;
    if (character && !(cats.characters || []).includes(character)) return false;
    if (place && cats.place !== place) return false;
    if (era && cats.era !== era) return false;

    if (!q) return true;

    const searchableParts = [
      scene.title?.zh,
      scene.title?.en,
      scene.subtitle?.zh,
      scene.subtitle?.en,
      scene.scriptureRef?.zh,
      scene.scriptureRef?.en,
    ];

    if (cats.book) {
      const t = getTag('book', cats.book);
      searchableParts.push(t.zh, t.en);
    }
    if (cats.place) {
      const t = getTag('place', cats.place);
      searchableParts.push(t.zh, t.en);
    }
    if (cats.era) {
      const t = getTag('era', cats.era);
      searchableParts.push(t.zh, t.en);
    }
    for (const cid of cats.characters || []) {
      const t = getTag('character', cid);
      searchableParts.push(t.zh, t.en);
    }

    const haystack = searchableParts.filter(Boolean).join(' ').toLowerCase();
    return haystack.includes(q);
  });
}
