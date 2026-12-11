const STORAGE_KEY = 'biblePhotoHunt.v1';

const DEFAULT_STATE = {
  muted: false,
  preferredMode: 'study',
  cleared: {},
};

function readStore() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      muted: Boolean(parsed.muted),
      preferredMode: parsed.preferredMode === 'timed' ? 'timed' : 'study',
      cleared: parsed.cleared && typeof parsed.cleared === 'object' ? parsed.cleared : {},
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function writeStore(next) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or private browsing failures
  }
}

export function isMuted() {
  return readStore().muted;
}

export function setMuted(muted) {
  const store = readStore();
  store.muted = Boolean(muted);
  writeStore(store);
}

export function getPreferredMode() {
  return readStore().preferredMode;
}

export function setPreferredMode(mode) {
  const store = readStore();
  store.preferredMode = mode === 'timed' ? 'timed' : 'study';
  writeStore(store);
}

export function getSceneProgress(sceneId) {
  const store = readStore();
  return store.cleared[sceneId] || null;
}

export function getClearedCount(scenes) {
  const store = readStore();
  return scenes.filter((s) => Boolean(store.cleared[s.id])).length;
}

export function recordSceneClear(sceneId, { mode, elapsedSeconds, accuracy }) {
  const store = readStore();
  const prev = store.cleared[sceneId] || {};
  const next = {
    clearedAt: new Date().toISOString(),
    bestAccuracy: Math.max(prev.bestAccuracy || 0, accuracy),
    bestStudySeconds:
      mode === 'study'
        ? prev.bestStudySeconds == null
          ? elapsedSeconds
          : Math.min(prev.bestStudySeconds, elapsedSeconds)
        : prev.bestStudySeconds ?? null,
    bestTimedSeconds:
      mode === 'timed'
        ? prev.bestTimedSeconds == null
          ? elapsedSeconds
          : Math.min(prev.bestTimedSeconds, elapsedSeconds)
        : prev.bestTimedSeconds ?? null,
  };
  store.cleared[sceneId] = next;
  writeStore(store);
  return next;
}
