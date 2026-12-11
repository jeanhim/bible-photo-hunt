import { SCENES, getSceneById } from './data/scenes/index.js';
import { getClearedCount, isMuted, setMuted } from './engine/storage.js';
import { mountGallery } from './ui/gallery.js';
import { mountPlayView } from './ui/playview.js';

const appRoot = document.getElementById('app-root');
const soundBtn = document.getElementById('sound-toggle-btn');
const headerClearedEl = document.getElementById('header-cleared-badge');

let cleanupActiveView = null;

function updateSoundButton() {
  const muted = isMuted();
  soundBtn.textContent = muted ? '🔇 靜音 Muted' : '🔊 音效 Sound';
  soundBtn.setAttribute('aria-pressed', String(!muted));
}

function updateHeaderStats() {
  if (headerClearedEl) {
    headerClearedEl.textContent = `通關 ${getClearedCount(SCENES)}/${SCENES.length}`;
  }
}

function navigateToGallery() {
  window.location.hash = '#gallery';
}

function navigateToScene(sceneId) {
  window.location.hash = `#scene=${encodeURIComponent(sceneId)}`;
}

function renderRoute() {
  if (cleanupActiveView) {
    cleanupActiveView();
    cleanupActiveView = null;
  }

  const hash = window.location.hash || '#gallery';
  const match = hash.match(/^#scene=([^&]+)/);
  if (match) {
    const sceneId = decodeURIComponent(match[1]);
    const scene = getSceneById(sceneId);
    if (scene) {
      cleanupActiveView = mountPlayView(appRoot, scene, {
        onBackToGallery: navigateToGallery,
        onSelectScene: navigateToScene,
        onProgressUpdated: updateHeaderStats,
      });
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
  }

  cleanupActiveView = mountGallery(appRoot, SCENES, {
    onSelectScene: navigateToScene,
  });
}

soundBtn.addEventListener('click', () => {
  setMuted(!isMuted());
  updateSoundButton();
});

window.addEventListener('hashchange', renderRoute);

updateSoundButton();
updateHeaderStats();
renderRoute();
