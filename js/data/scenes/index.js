import gardenOfEden from './garden-of-eden.js';
import noahsArk from './noahs-ark.js';
import towerOfBabel from './tower-of-babel.js';
import abrahamStarsCovenant from './abraham-stars-covenant.js';
import abrahamThreeVisitors from './abraham-three-visitors.js';
import rebekahAtTheWell from './rebekah-at-the-well.js';
import jacobsLadder from './jacobs-ladder.js';
import josephColorfulCoat from './joseph-colorful-coat.js';
import josephGovernorEgypt from './joseph-governor-egypt.js';
import jobRestored from './job-restored.js';
import babyMosesNile from './baby-moses-nile.js';
import burningBush from './burning-bush.js';
import crossingRedSea from './crossing-red-sea.js';
import fallOfJericho from './fall-of-jericho.js';
import gideon300 from './gideon-300.js';
import ruthGleaningFields from './ruth-gleaning-fields.js';
import samuelHearsGod from './samuel-hears-god.js';
import davidAndGoliath from './david-and-goliath.js';
import solomonBuildsTemple from './solomon-builds-temple.js';
import elijahMountCarmel from './elijah-mount-carmel.js';
import jonahGreatFish from './jonah-great-fish.js';
import fieryFurnace from './fiery-furnace.js';
import danielLionsDen from './daniel-lions-den.js';
import queenEsther from './queen-esther.js';
import nehemiahRebuildsWall from './nehemiah-rebuilds-wall.js';
import birthOfJesus from './birth-of-jesus.js';
import boyJesusInTemple from './boy-jesus-in-temple.js';
import baptismOfJesus from './baptism-of-jesus.js';
import callingFirstDisciples from './calling-first-disciples.js';
import weddingAtCana from './wedding-at-cana.js';
import womanAtTheWell from './woman-at-the-well.js';
import healingTheParalytic from './healing-the-paralytic.js';
import jesusCalmsStorm from './jesus-calms-storm.js';
import feeding5000 from './feeding-5000.js';
import peterWalksOnWater from './peter-walks-on-water.js';
import jesusBlessesChildren from './jesus-blesses-children.js';
import zacchaeusSycamore from './zacchaeus-sycamore.js';
import triumphalEntry from './triumphal-entry.js';
import jesusWashesDisciplesFeet from './jesus-washes-disciples-feet.js';
import resurrectionEmptyTomb from './resurrection-empty-tomb.js';
import roadToEmmaus from './road-to-emmaus.js';
import ascensionOfJesus from './ascension-of-jesus.js';
import dayOfPentecost from './day-of-pentecost.js';
import peterHealsLameMan from './peter-heals-lame-man.js';
import paulSilasPrison from './paul-silas-prison.js';

/**
 * Central scene registry (ordered chronologically across Biblical Eras).
 * To add a new scene:
 * 1. Create `js/data/scenes/<scene-id>.js` (you can generate it via `editor.html`).
 * 2. Import it above and append it to the `SCENES` array below.
 */
export const SCENES = [
  gardenOfEden,
  noahsArk,
  towerOfBabel,
  abrahamStarsCovenant,
  abrahamThreeVisitors,
  rebekahAtTheWell,
  jacobsLadder,
  josephColorfulCoat,
  josephGovernorEgypt,
  jobRestored,
  babyMosesNile,
  burningBush,
  crossingRedSea,
  fallOfJericho,
  gideon300,
  ruthGleaningFields,
  samuelHearsGod,
  davidAndGoliath,
  solomonBuildsTemple,
  elijahMountCarmel,
  jonahGreatFish,
  fieryFurnace,
  danielLionsDen,
  queenEsther,
  nehemiahRebuildsWall,
  birthOfJesus,
  boyJesusInTemple,
  baptismOfJesus,
  callingFirstDisciples,
  weddingAtCana,
  womanAtTheWell,
  healingTheParalytic,
  jesusCalmsStorm,
  feeding5000,
  peterWalksOnWater,
  jesusBlessesChildren,
  zacchaeusSycamore,
  triumphalEntry,
  jesusWashesDisciplesFeet,
  resurrectionEmptyTomb,
  roadToEmmaus,
  ascensionOfJesus,
  dayOfPentecost,
  peterHealsLameMan,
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
