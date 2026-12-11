import { getNextScene } from '../data/scenes/index.js';
import { getTag } from '../data/taxonomy.js';
import { createGameController, formatSeconds } from '../engine/game.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function mountPlayView(root, scene, { onBackToGallery, onSelectScene, onProgressUpdated }) {
  const bookTag = getTag('book', scene.categories.book);
  const placeTag = getTag('place', scene.categories.place);
  const eraTag = getTag('era', scene.categories.era);
  const charTags = (scene.categories.characters || []).map((cid) => getTag('character', cid));

  let viewMode = 'split'; // 'split' | 'overlay'
  let natW = 1200;
  let natH = 900;
  let hasScrolledStudy = false;

  root.innerHTML = `
    <div class="play-shell">
      <div class="play-topbar">
        <div class="play-title-wrap">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <button id="back-gallery-btn" class="btn btn-sm" type="button">← 返回場景大廳 All Scenes</button>
            <span class="clue-verse-tag">${escapeHtml(scene.scriptureRef.zh)} · ${escapeHtml(scene.scriptureRef.en)}</span>
          </div>
          <h1 class="play-title-zh">${escapeHtml(scene.title.zh)}</h1>
          <div class="play-title-en">${escapeHtml(scene.title.en)}</div>
          <div class="scene-tags" style="padding-top:4px;">
            <span class="tag-badge"><strong>經卷</strong> ${escapeHtml(bookTag.zh)} / ${escapeHtml(bookTag.en)}</span>
            <span class="tag-badge"><strong>人物</strong> ${escapeHtml(charTags.map((c) => `${c.zh} ${c.en}`).join(', '))}</span>
            <span class="tag-badge"><strong>地方</strong> ${escapeHtml(placeTag.zh)} / ${escapeHtml(placeTag.en)}</span>
            <span class="tag-badge"><strong>時期</strong> ${escapeHtml(eraTag.zh)} / ${escapeHtml(eraTag.en)}</span>
          </div>
        </div>

        <div class="play-hud">
          <div class="segmented-control" role="group" aria-label="遊戲模式 Game Mode">
            <button id="mode-study-btn" class="segmented-btn" type="button" data-mode="study">輕鬆查經 Study</button>
            <button id="mode-timed-btn" class="segmented-btn" type="button" data-mode="timed">限時挑戰 Timed</button>
          </div>
          <div class="hud-pill progress" id="hud-progress">
            <span>已發現 Found</span>
            <strong id="hud-found-count">0 / ${scene.differences.length}</strong>
          </div>
          <div class="hud-pill" id="hud-timer-pill">
            <span id="hud-timer-label">⏱</span>
            <strong id="hud-timer-value">00:00</strong>
          </div>
          <div class="hud-pill" id="hud-hearts-pill" hidden>
            <span class="hearts-row" id="hud-hearts-row" aria-label="剩餘愛心 Remaining hearts"></span>
          </div>
          <button id="hint-btn" class="btn btn-ochre btn-sm" type="button">💡 提示 Hint</button>
          <button id="reset-game-btn" class="btn btn-sm" type="button">↻ 重玩 Reset</button>
        </div>
      </div>

      <div class="fail-banner" id="fail-banner" hidden>
        <div>
          <strong id="fail-reason-zh" style="display:block;font-size:1rem;color:#9D2D23;">挑戰結束！時間或生命值已耗盡</strong>
          <span id="fail-reason-en" style="font-size:0.86rem;color:#6E2B25;">Challenge ended — you can retry Timed Mode or switch to Study Mode anytime.</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button id="fail-retry-btn" class="btn btn-primary btn-sm" type="button">再試一次 Retry Timed</button>
          <button id="fail-study-btn" class="btn btn-sm" type="button">切換輕鬆查經 Switch to Study</button>
        </div>
      </div>

      <section class="stage-wrapper" id="stage-wrapper" aria-label="圖片對照區 Comparison Stage">
        <div class="stage-toolbar">
          <div style="font-size:0.86rem;color:var(--text-secondary);">
            <strong>玩法：</strong>點擊左圖或右圖中的差異處（共 ${scene.differences.length} 處）·
            <span style="color:var(--text-muted);">Click differences on either Left (Wrong) or Right (Accurate)</span>
          </div>
          <div class="segmented-control" role="group" aria-label="顯示檢視 View Layout">
            <button id="view-split-btn" class="segmented-btn active" type="button" data-view="split">並列對照 Split</button>
            <button id="view-overlay-btn" class="segmented-btn" type="button" data-view="overlay">按住疊圖 Overlay</button>
          </div>
        </div>

        <div class="comparison-grid" id="comparison-grid">
          <div class="image-panel" id="wrong-panel">
            <div class="panel-header wrong">
              <span>❌ 左圖：錯誤內容</span>
              <span class="panel-header-en">Wrong Version</span>
            </div>
            <div class="canvas-frame wrong-frame" id="wrong-stage" role="button" tabindex="0" aria-label="左圖錯誤場景，點擊找出錯處">
              <img class="scene-img" id="wrong-img" src="${escapeHtml(scene.images.wrong)}" alt="${escapeHtml(scene.title.zh)} 左圖錯誤版本" />
              <img class="scene-img overlay-reveal" id="overlay-right-img" src="${escapeHtml(scene.images.right)}" alt="${escapeHtml(scene.title.zh)} 右圖正解疊圖" />
              <svg class="marker-svg" id="wrong-svg" viewBox="0 0 1200 900" preserveAspectRatio="none" aria-hidden="true"></svg>
              <div class="crosshair-dot" id="wrong-crosshair"></div>
            </div>
          </div>

          <div class="image-panel" id="right-panel">
            <div class="panel-header right">
              <span>✅ 右圖：聖經正解</span>
              <span class="panel-header-en">Accurate Version</span>
            </div>
            <div class="canvas-frame right-frame" id="right-stage" role="button" tabindex="0" aria-label="右圖聖經正解，點擊對應正確處">
              <img class="scene-img" id="right-img" src="${escapeHtml(scene.images.right)}" alt="${escapeHtml(scene.title.zh)} 右圖聖經正解" />
              <svg class="marker-svg" id="right-svg" viewBox="0 0 1200 900" preserveAspectRatio="none" aria-hidden="true"></svg>
              <div class="crosshair-dot" id="right-crosshair"></div>
            </div>
          </div>
        </div>

        <div class="overlay-compare-bar" id="overlay-compare-bar">
          <button id="hold-compare-btn" class="btn btn-primary hold-compare-btn" type="button">
            👁 按住顯示右圖（聖經正解）· Hold to Reveal Accurate Right Image
          </button>
        </div>
      </section>

      <!-- Requirement #5: Inline Bilingual Scripture & Commentary Directly Below the Images on Completion -->
      <section class="study-panel" id="study-panel" hidden aria-live="polite" aria-labelledby="study-complete-title"></section>

      <section class="clue-strip-section" id="clue-strip-section" aria-labelledby="clue-strip-heading">
        <div class="clue-strip-header">
          <h2 id="clue-strip-heading">
            已發現的 8 處經文線索
            <span style="font-family:var(--font-sans);font-size:0.84rem;font-weight:500;color:var(--text-muted);margin-left:6px;">
              Discovered Biblical Clues (8)
            </span>
          </h2>
          <span style="font-size:0.8rem;color:var(--text-muted);">點擊已解鎖卡片可於圖片上閃爍標記 · Click unlocked card to highlight on images</span>
        </div>
        <div class="clue-grid" id="clue-grid"></div>
      </section>
    </div>
  `;

  const modeStudyBtn = root.querySelector('#mode-study-btn');
  const modeTimedBtn = root.querySelector('#mode-timed-btn');
  const foundCountEl = root.querySelector('#hud-found-count');
  const timerPillEl = root.querySelector('#hud-timer-pill');
  const timerValEl = root.querySelector('#hud-timer-value');
  const heartsPillEl = root.querySelector('#hud-hearts-pill');
  const heartsRowEl = root.querySelector('#hud-hearts-row');
  const hintBtn = root.querySelector('#hint-btn');
  const resetBtn = root.querySelector('#reset-game-btn');
  const backBtn = root.querySelector('#back-gallery-btn');
  const failBannerEl = root.querySelector('#fail-banner');
  const failReasonZhEl = root.querySelector('#fail-reason-zh');
  const failRetryBtn = root.querySelector('#fail-retry-btn');
  const failStudyBtn = root.querySelector('#fail-study-btn');

  const compGridEl = root.querySelector('#comparison-grid');
  const wrongStage = root.querySelector('#wrong-stage');
  const rightStage = root.querySelector('#right-stage');
  const rightPanel = root.querySelector('#right-panel');
  const wrongImg = root.querySelector('#wrong-img');
  const rightImg = root.querySelector('#right-img');
  const wrongSvg = root.querySelector('#wrong-svg');
  const rightSvg = root.querySelector('#right-svg');
  const wrongCrosshair = root.querySelector('#wrong-crosshair');
  const rightCrosshair = root.querySelector('#right-crosshair');
  const viewSplitBtn = root.querySelector('#view-split-btn');
  const viewOverlayBtn = root.querySelector('#view-overlay-btn');
  const overlayCompareBar = root.querySelector('#overlay-compare-bar');
  const holdCompareBtn = root.querySelector('#hold-compare-btn');
  const clueGridEl = root.querySelector('#clue-grid');
  const studyPanelEl = root.querySelector('#study-panel');

  function syncSvgDimensions() {
    if (rightImg.naturalWidth > 0 && rightImg.naturalHeight > 0) {
      natW = rightImg.naturalWidth;
      natH = rightImg.naturalHeight;
    } else if (wrongImg.naturalWidth > 0 && wrongImg.naturalHeight > 0) {
      natW = wrongImg.naturalWidth;
      natH = wrongImg.naturalHeight;
    }
    const vb = `0 0 ${natW} ${natH}`;
    wrongSvg.setAttribute('viewBox', vb);
    rightSvg.setAttribute('viewBox', vb);
    renderMarkers(controller.getSnapshot());
  }

  wrongImg.addEventListener('load', syncSvgDimensions);
  rightImg.addEventListener('load', syncSvgDimensions);

  function renderMarkers(snapshot) {
    const buildSvgContent = (side) => {
      const els = [];
      snapshot.foundOrder.forEach((diffId, orderIdx) => {
        const d = scene.differences.find((item) => item.id === diffId);
        if (!d) return;
        const cx = (d.x / 100) * natW;
        const cy = (d.y / 100) * natH;
        const rx = (d.rx / 100) * natW;
        const ry = (d.ry / 100) * natH;
        const isHighlighted = snapshot.highlightedId === d.id;
        const badgeX = Math.min(natW - 22, cx + rx * 0.65);
        const badgeY = Math.max(22, cy - ry * 0.65);
        els.push(`
          <g data-marker-id="${escapeHtml(d.id)}">
            <ellipse
              class="marker-ellipse ${side} ${isHighlighted ? 'active-highlight' : ''}"
              cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}"
              rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}"
            />
            <circle class="marker-badge-bg ${side}" cx="${badgeX.toFixed(1)}" cy="${badgeY.toFixed(1)}" r="15" />
            <text class="marker-badge-text" x="${badgeX.toFixed(1)}" y="${badgeY.toFixed(1)}">${orderIdx + 1}</text>
          </g>
        `);
      });

      if (snapshot.activeHintId && !snapshot.foundIds.has(snapshot.activeHintId)) {
        const hd = scene.differences.find((item) => item.id === snapshot.activeHintId);
        if (hd) {
          const cx = (hd.x / 100) * natW;
          const cy = (hd.y / 100) * natH;
          const rx = (hd.rx / 100) * natW;
          const ry = (hd.ry / 100) * natH;
          els.push(`
            <ellipse
              class="hint-ring"
              cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}"
              rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}"
              style="transform-origin:${cx.toFixed(1)}px ${cy.toFixed(1)}px"
            />
          `);
        }
      }
      return els.join('');
    };

    wrongSvg.innerHTML = buildSvgContent('wrong');
    rightSvg.innerHTML = buildSvgContent('right');
  }

  function renderClueStrip(snapshot) {
    // Render slots sorted with found items numbered in discovery order, then remaining placeholders
    const foundCards = snapshot.foundOrder.map((diffId, index) => {
      const d = scene.differences.find((item) => item.id === diffId);
      const isHighlighted = snapshot.highlightedId === d.id;
      return `
        <button
          type="button"
          class="clue-card found ${isHighlighted ? 'highlighted' : ''}"
          data-clue-id="${escapeHtml(d.id)}"
          style="text-align:left;"
        >
          <div class="clue-card-top">
            <span class="clue-num">${index + 1}</span>
            <span class="clue-verse-tag">${escapeHtml(d.verse.zh)} · ${escapeHtml(d.verse.en)}</span>
          </div>
          <div class="clue-title-zh">${escapeHtml(d.title.zh)}</div>
          <div class="clue-title-en">${escapeHtml(d.title.en)}</div>
          <div class="clue-diff-line">❌ ${escapeHtml(d.wrong.zh)}</div>
          <div class="clue-diff-line">✅ ${escapeHtml(d.right.zh)}</div>
        </button>
      `;
    });

    const lockedCards = [];
    for (let i = snapshot.foundOrder.length; i < scene.differences.length; i += 1) {
      lockedCards.push(`
        <div class="clue-card locked">
          <strong style="font-size:1.1rem;color:var(--border-strong);">#${i + 1}</strong>
          <span style="font-size:0.8rem;">尚待發現 · Undiscovered</span>
        </div>
      `);
    }

    clueGridEl.innerHTML = [...foundCards, ...lockedCards].join('');
  }

  function renderStudyPanel(snapshot) {
    if (snapshot.status !== 'completed') {
      studyPanelEl.hidden = true;
      studyPanelEl.innerHTML = '';
      hasScrolledStudy = false;
      return;
    }

    const study = scene.completionStudy;
    const nextScene = getNextScene(scene.id);
    const modeLabel = snapshot.mode === 'timed' ? '限時挑戰 Timed' : '輕鬆查經 Study';

    studyPanelEl.hidden = false;
    studyPanelEl.innerHTML = `
      <div class="study-banner">
        <div>
          <h2 class="study-banner-title" id="study-complete-title">
            🎉 恭喜完成！已找出全部 ${scene.differences.length} 處經文細節 / Scene Complete!
          </h2>
          <p class="study-banner-sub">
            以下為《${escapeHtml(scene.title.zh)} / ${escapeHtml(scene.title.en)}》之中英對照相關經文與背景解說：
          </p>
        </div>
        <div class="study-stats-row">
          <span class="stat-pill">模式 Mode: <strong>${modeLabel}</strong></span>
          <span class="stat-pill">用時 Time: <strong>${formatSeconds(snapshot.elapsedSeconds)}</strong></span>
          <span class="stat-pill">準確率 Accuracy: <strong>${snapshot.accuracy}%</strong></span>
          <span class="stat-pill">提示 Hints: <strong>${snapshot.hintsUsed}</strong></span>
        </div>
        <div class="study-actions">
          <button id="study-replay-btn" class="btn btn-sm" type="button">↻ 再玩一次 Play Again</button>
          ${
            nextScene && nextScene.id !== scene.id
              ? `<button id="study-next-btn" class="btn btn-primary btn-sm" type="button" data-next-id="${escapeHtml(nextScene.id)}">下一個場景：${escapeHtml(nextScene.title.zh)} →</button>`
              : ''
          }
          <button id="study-gallery-btn" class="btn btn-sm" type="button">返回圖庫 All Scenes</button>
        </div>
      </div>

      <div>
        <h3 class="study-section-heading">
          📖 相關經文（中英對照）
          <span>Key Scripture Passages — ${escapeHtml(study.passageRef.zh)} · ${escapeHtml(study.passageRef.en)}</span>
        </h3>
        <div class="scripture-passage-grid">
          ${study.passages
            .map(
              (p) => `
            <article class="scripture-card">
              <div class="scripture-ref-badge">${escapeHtml(p.ref.zh)} · ${escapeHtml(p.ref.en)}</div>
              <p class="scripture-zh">${escapeHtml(p.zh)}</p>
              <p class="scripture-en">${escapeHtml(p.en)}</p>
            </article>
          `
            )
            .join('')}
        </div>
      </div>

      <div>
        <h3 class="study-section-heading">
          📜 ${escapeHtml(study.commentaryTitle.zh)}
          <span>${escapeHtml(study.commentaryTitle.en)}</span>
        </h3>
        <div class="commentary-list">
          ${study.commentary
            .map(
              (item) => `
            <article class="commentary-card">
              <h4>
                ${escapeHtml(item.heading.zh)}
                <span>${escapeHtml(item.heading.en)}</span>
              </h4>
              <p>${escapeHtml(item.zh)}</p>
              <p class="en">${escapeHtml(item.en)}</p>
            </article>
          `
            )
            .join('')}
        </div>
      </div>
    `;

    studyPanelEl.querySelector('#study-replay-btn')?.addEventListener('click', () => controller.reset());
    studyPanelEl.querySelector('#study-gallery-btn')?.addEventListener('click', onBackToGallery);
    studyPanelEl.querySelector('#study-next-btn')?.addEventListener('click', (e) => {
      onSelectScene(e.currentTarget.dataset.nextId);
    });

    if (!hasScrolledStudy) {
      hasScrolledStudy = true;
      window.requestAnimationFrame(() => {
        studyPanelEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }
  }

  function render(snapshot) {
    modeStudyBtn.classList.toggle('active', snapshot.mode === 'study');
    modeTimedBtn.classList.toggle('active', snapshot.mode === 'timed');

    foundCountEl.textContent = `${snapshot.foundIds.size} / ${snapshot.totalCount}`;

    if (snapshot.mode === 'timed') {
      timerValEl.textContent = formatSeconds(snapshot.remainingSeconds);
      timerPillEl.classList.toggle('timer-warning', snapshot.remainingSeconds <= 30 && snapshot.status === 'playing');
      heartsPillEl.hidden = false;
      const heartsHtml = [];
      for (let i = 0; i < snapshot.maxHearts; i += 1) {
        const alive = i < snapshot.hearts;
        heartsHtml.push(`<span class="heart-icon ${alive ? '' : 'lost'}" aria-hidden="true">❤️</span>`);
      }
      heartsRowEl.innerHTML = heartsHtml.join('');
    } else {
      timerValEl.textContent = formatSeconds(snapshot.elapsedSeconds);
      timerPillEl.classList.remove('timer-warning');
      heartsPillEl.hidden = true;
    }

    hintBtn.disabled = snapshot.status !== 'playing';
    failBannerEl.hidden = snapshot.status !== 'failed';

    renderMarkers(snapshot);
    renderClueStrip(snapshot);
    renderStudyPanel(snapshot);
  }

  const controller = createGameController(scene, {
    onStateChange: render,
    onComplete: () => {
      if (onProgressUpdated) onProgressUpdated();
    },
    onMiss: (px, py, side, snapshot) => {
      const targetFrame = viewMode === 'overlay' || side === 'wrong' ? wrongStage : rightStage;
      targetFrame.classList.remove('shake');
      void targetFrame.offsetWidth;
      targetFrame.classList.add('shake');

      const pop = document.createElement('div');
      pop.className = 'miss-pop';
      pop.style.left = `${px}%`;
      pop.style.top = `${py}%`;
      pop.textContent = snapshot.mode === 'timed' ? '✕ -10s / -1❤️' : '✕ 未命中 Miss';
      targetFrame.appendChild(pop);
      window.setTimeout(() => pop.remove(), 720);
    },
    onFail: (reason) => {
      failReasonZhEl.textContent =
        reason === 'hearts'
          ? '挑戰結束！愛心生命值已用完'
          : '挑戰結束！限時倒數已歸零';
    },
  });

  function getClickPercentages(frame, clientX, clientY) {
    const rect = frame.getBoundingClientRect();
    const px = ((clientX - rect.left) / rect.width) * 100;
    const py = ((clientY - rect.top) / rect.height) * 100;
    return {
      px: Math.max(0, Math.min(100, px)),
      py: Math.max(0, Math.min(100, py)),
    };
  }

  function bindStageEvents(frame, side) {
    frame.addEventListener('click', (e) => {
      const { px, py } = getClickPercentages(frame, e.clientX, e.clientY);
      controller.handleClick(px, py, side);
    });

    frame.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || viewMode === 'overlay') return;
      const { px, py } = getClickPercentages(frame, e.clientX, e.clientY);
      const mirrorDot = side === 'wrong' ? rightCrosshair : wrongCrosshair;
      const ownDot = side === 'wrong' ? wrongCrosshair : rightCrosshair;
      ownDot.classList.remove('visible');
      mirrorDot.style.left = `${px}%`;
      mirrorDot.style.top = `${py}%`;
      mirrorDot.classList.add('visible');
    });

    frame.addEventListener('pointerleave', () => {
      wrongCrosshair.classList.remove('visible');
      rightCrosshair.classList.remove('visible');
    });
  }

  bindStageEvents(wrongStage, 'wrong');
  bindStageEvents(rightStage, 'right');

  function setViewMode(nextView) {
    viewMode = nextView === 'overlay' ? 'overlay' : 'split';
    viewSplitBtn.classList.toggle('active', viewMode === 'split');
    viewOverlayBtn.classList.toggle('active', viewMode === 'overlay');
    compGridEl.classList.toggle('overlay-mode', viewMode === 'overlay');
    rightPanel.hidden = viewMode === 'overlay';
    overlayCompareBar.classList.toggle('visible', viewMode === 'overlay');
    wrongStage.classList.remove('showing-right');
  }

  viewSplitBtn.addEventListener('click', () => setViewMode('split'));
  viewOverlayBtn.addEventListener('click', () => setViewMode('overlay'));

  const showOverlayRight = (e) => {
    e.preventDefault();
    wrongStage.classList.add('showing-right');
  };
  const hideOverlayRight = () => {
    wrongStage.classList.remove('showing-right');
  };
  holdCompareBtn.addEventListener('pointerdown', showOverlayRight);
  holdCompareBtn.addEventListener('pointerup', hideOverlayRight);
  holdCompareBtn.addEventListener('pointercancel', hideOverlayRight);
  holdCompareBtn.addEventListener('pointerleave', hideOverlayRight);

  modeStudyBtn.addEventListener('click', () => controller.switchMode('study'));
  modeTimedBtn.addEventListener('click', () => controller.switchMode('timed'));
  hintBtn.addEventListener('click', () => controller.useHint());
  resetBtn.addEventListener('click', () => controller.reset());
  failRetryBtn.addEventListener('click', () => controller.switchMode('timed'));
  failStudyBtn.addEventListener('click', () => controller.switchMode('study'));
  backBtn.addEventListener('click', onBackToGallery);

  clueGridEl.addEventListener('click', (e) => {
    const card = e.target.closest('[data-clue-id]');
    if (!card) return;
    controller.highlightDifference(card.dataset.clueId);
  });

  render(controller.getSnapshot());

  return () => {
    controller.destroy();
  };
}
