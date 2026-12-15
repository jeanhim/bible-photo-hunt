import noahsArk from './noahs-ark.js';
import burningBush from './burning-bush.js';
import crossingRedSea from './crossing-red-sea.js';
import fallOfJericho from './fall-of-jericho.js';
import davidAndGoliath from './david-and-goliath.js';
import jonahGreatFish from './jonah-great-fish.js';
import danielLionsDen from './daniel-lions-den.js';
import birthOfJesus from './birth-of-jesus.js';
import feeding5000 from './feeding-5000.js';
import triumphalEntry from './triumphal-entry.js';
import paulSilasPrison from './paul-silas-prison.js';

/**
 * Central scene registry (ordered chronologically across Biblical Eras).
 * To add a new scene:
 * 1. Create `js/data/scenes/<scene-id>.js` (you can generate it via `editor.html`).
 * 2. Import it above and append it to the `SCENES` array below.
 */
export const SCENES = [
  noahsArk,
  burningBush,
  crossingRedSea,
  fallOfJericho,
  davidAndGoliath,
  jonahGreatFish,
  danielLionsDen,
  birthOfJesus,
  feeding5000,
  triumphalEntry,
  paulSilasPrison,
];

export function getSceneById(id) {
  return SCENES.find((s) => s.id === id) || null;
}

export function getNextScene(currentId) {
  const idx = SCENES.findIndex((s) => s.id === currentId);
  if (idx === -1 || SCENES.length === 0) return SCENES[0] || null;
  return SCENES[(idx + 1) % SCENES.length];
}
