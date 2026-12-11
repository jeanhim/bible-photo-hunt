import { playFail, playHint, playHit, playMiss, playWin } from './sound.js';
import { getPreferredMode, recordSceneClear, setPreferredMode } from './storage.js';

export const TIMED_DURATION_SEC = 180;
export const MAX_HEARTS = 5;
export const MISS_PENALTY_SEC = 10;

export function formatSeconds(sec) {
  const safe = Math.max(0, Math.floor(sec));
  const mins = String(Math.floor(safe / 60)).padStart(2, '0');
  const secs = String(safe % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

export function createGameController(scene, { onStateChange, onHit, onMiss, onComplete, onFail } = {}) {
  let timerId = null;

  const state = {
    mode: getPreferredMode(), // 'study' | 'timed'
    status: 'playing', // 'playing' | 'completed' | 'failed'
    foundOrder: [],
    foundIds: new Set(),
    activeHintId: null,
    highlightedId: null,
    elapsedSeconds: 0,
    remainingSeconds: TIMED_DURATION_SEC,
    hearts: MAX_HEARTS,
    totalClicks: 0,
    misses: 0,
    hintsUsed: 0,
    lastClearSummary: null,
  };

  function emit() {
    if (onStateChange) onStateChange(getSnapshot());
  }

  function stopTimer() {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function startTimer() {
    stopTimer();
    timerId = window.setInterval(() => {
      if (state.status !== 'playing') return;
      state.elapsedSeconds += 1;
      if (state.mode === 'timed') {
        state.remainingSeconds = Math.max(0, state.remainingSeconds - 1);
        if (state.remainingSeconds === 0) {
          triggerFail('time');
          return;
        }
      }
      emit();
    }, 1000);
  }

  function triggerFail(reason) {
    state.status = 'failed';
    stopTimer();
    playFail();
    emit();
    if (onFail) onFail(reason, getSnapshot());
  }

  function computeAccuracy() {
    if (state.totalClicks === 0) return 100;
    const hits = state.foundIds.size;
    return Math.max(0, Math.min(100, Math.round((hits / state.totalClicks) * 100)));
  }

  function getSnapshot() {
    return {
      mode: state.mode,
      status: state.status,
      foundOrder: [...state.foundOrder],
      foundIds: new Set(state.foundIds),
      totalCount: scene.differences.length,
      activeHintId: state.activeHintId,
      highlightedId: state.highlightedId,
      elapsedSeconds: state.elapsedSeconds,
      remainingSeconds: state.remainingSeconds,
      hearts: state.hearts,
      maxHearts: MAX_HEARTS,
      totalClicks: state.totalClicks,
      misses: state.misses,
      hintsUsed: state.hintsUsed,
      accuracy: computeAccuracy(),
      lastClearSummary: state.lastClearSummary,
    };
  }

  function reset(nextMode = state.mode) {
    state.mode = nextMode === 'timed' ? 'timed' : 'study';
    setPreferredMode(state.mode);
    state.status = 'playing';
    state.foundOrder = [];
    state.foundIds = new Set();
    state.activeHintId = null;
    state.highlightedId = null;
    state.elapsedSeconds = 0;
    state.remainingSeconds = TIMED_DURATION_SEC;
    state.hearts = MAX_HEARTS;
    state.totalClicks = 0;
    state.misses = 0;
    state.hintsUsed = 0;
    state.lastClearSummary = null;
    startTimer();
    emit();
  }

  function findMatchingDiff(px, py, candidates) {
    let best = null;
    let bestDist = Infinity;
    for (const diff of candidates) {
      const dx = (px - diff.x) / diff.rx;
      const dy = (py - diff.y) / diff.ry;
      const distSq = dx * dx + dy * dy;
      if (distSq <= 1 && distSq < bestDist) {
        best = diff;
        bestDist = distSq;
      }
    }
    return best;
  }

  function handleClick(px, py, side) {
    if (state.status !== 'playing') return;

    const unfound = scene.differences.filter((d) => !state.foundIds.has(d.id));
    const hitDiff = findMatchingDiff(px, py, unfound);

    if (hitDiff) {
      state.totalClicks += 1;
      state.foundIds.add(hitDiff.id);
      state.foundOrder.push(hitDiff.id);
      state.highlightedId = hitDiff.id;
      if (state.activeHintId === hitDiff.id) {
        state.activeHintId = null;
      }

      const isComplete = state.foundIds.size === scene.differences.length;
      if (isComplete) {
        state.status = 'completed';
        stopTimer();
        const accuracy = computeAccuracy();
        state.lastClearSummary = recordSceneClear(scene.id, {
          mode: state.mode,
          elapsedSeconds: state.elapsedSeconds,
          accuracy,
        });
        playWin();
        emit();
        if (onHit) onHit(hitDiff, side, getSnapshot());
        if (onComplete) onComplete(getSnapshot());
      } else {
        playHit();
        emit();
        if (onHit) onHit(hitDiff, side, getSnapshot());
      }
      return;
    }

    // If clicking an already-found difference, highlight it gently without penalizing
    const alreadyFound = scene.differences.filter((d) => state.foundIds.has(d.id));
    const reclick = findMatchingDiff(px, py, alreadyFound);
    if (reclick) {
      state.highlightedId = reclick.id;
      emit();
      return;
    }

    // Genuine miss
    state.totalClicks += 1;
    state.misses += 1;
    playMiss();

    if (state.mode === 'timed') {
      state.hearts = Math.max(0, state.hearts - 1);
      state.remainingSeconds = Math.max(0, state.remainingSeconds - MISS_PENALTY_SEC);
      if (state.hearts <= 0 || state.remainingSeconds <= 0) {
        if (onMiss) onMiss(px, py, side, getSnapshot());
        triggerFail(state.hearts <= 0 ? 'hearts' : 'time');
        return;
      }
    }

    emit();
    if (onMiss) onMiss(px, py, side, getSnapshot());
  }

  function useHint() {
    if (state.status !== 'playing') return null;
    const unfound = scene.differences.filter((d) => !state.foundIds.has(d.id));
    if (unfound.length === 0) return null;
    // Cycle to next unfound difference if hint is already active
    let next = unfound[0];
    if (state.activeHintId) {
      const currIdx = unfound.findIndex((d) => d.id === state.activeHintId);
      if (currIdx !== -1 && unfound.length > 1) {
        next = unfound[(currIdx + 1) % unfound.length];
      }
    }
    state.activeHintId = next.id;
    state.hintsUsed += 1;
    playHint();
    emit();
    return next;
  }

  function highlightDifference(diffId) {
    state.highlightedId = state.highlightedId === diffId ? null : diffId;
    emit();
  }

  function destroy() {
    stopTimer();
  }

  startTimer();

  return {
    getSnapshot,
    reset,
    switchMode: (mode) => reset(mode),
    handleClick,
    useHint,
    highlightDifference,
    destroy,
  };
}
