import { DIMENSIONS, getTag, getUsedTagsForDimension } from '../data/taxonomy.js';
import { filterScenes } from '../engine/filter.js';
import { formatSeconds } from '../engine/game.js';
import { getClearedCount, getSceneProgress } from '../engine/storage.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function mountGallery(root, scenes, { onSelectScene }) {
  const filters = {
    book: '',
    character: '',
    place: '',
    era: '',
    query: '',
  };

  root.innerHTML = `
    <section class="gallery-hero" aria-labelledby="gallery-main-title">
      <div class="hero-top">
        <div class="hero-title-group">
          <h1 id="gallery-main-title">
            聖經找錯處圖庫
            <span class="hero-subtitle-en">Bible Photo Hunt — Spot the Biblical Inaccuracies</span>
          </h1>
          <p class="hero-desc">
            對比左右兩張聖經插畫：<strong>左圖藏有 8 處與經文不符的錯誤</strong>，<strong>右圖為符合聖經記載的正解</strong>。找出全部差異後，即可解鎖中英對照經文與背景解說。
            <span class="hero-desc-en">Compare Left (Inaccurate) vs. Right (Biblically Accurate). Find all 8 differences in each scene to unlock bilingual Scripture &amp; commentary below the illustration.</span>
          </p>
        </div>
        <div class="stat-pill" id="gallery-progress-pill">
          <span>已完成進度 Cleared:</span>
          <strong id="gallery-cleared-count">${getClearedCount(scenes)} / ${scenes.length}</strong>
        </div>
      </div>
    </section>

    <section class="filter-panel" aria-label="分類篩選與搜尋 Category Filters and Search">
      <div class="filter-search-row">
        <div class="search-box">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="M21 21l-4.35-4.35"></path>
          </svg>
          <input
            id="scene-search"
            class="search-input"
            type="search"
            placeholder="搜尋場景、經卷、人物、地方或時期 (e.g. Noah, 大衛, Galilee)…"
            aria-label="搜尋場景 Search scenes"
          />
        </div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <span class="stat-pill" id="filter-result-count"></span>
          <button id="reset-filters-btn" class="btn btn-sm" type="button">清除篩選 Reset</button>
        </div>
      </div>

      <div class="filter-dimensions" id="filter-dimensions"></div>
      <div class="active-filters-bar" id="active-filters-bar" hidden></div>
    </section>

    <section class="scene-grid" id="scene-grid" aria-live="polite"></section>
  `;

  const dimensionsEl = root.querySelector('#filter-dimensions');
  const activeBarEl = root.querySelector('#active-filters-bar');
  const gridEl = root.querySelector('#scene-grid');
  const searchInput = root.querySelector('#scene-search');
  const resultCountEl = root.querySelector('#filter-result-count');
  const resetBtn = root.querySelector('#reset-filters-btn');

  // Build the 4 category select dropdowns: 經卷 Book, 聖經人物 Figure, 地方 Place, 時期 Era
  dimensionsEl.innerHTML = DIMENSIONS.map((dim) => {
    const tags = getUsedTagsForDimension(scenes, dim.key);
    const options = tags
      .map(
        (t) =>
          `<option value="${escapeHtml(t.id)}">${escapeHtml(t.zh)} (${escapeHtml(t.en)})</option>`
      )
      .join('');
    return `
      <div class="filter-group">
        <label class="filter-label" for="filter-${dim.key}">
          <span>${escapeHtml(dim.zh)}</span>
          <span class="filter-label-en">${escapeHtml(dim.en)}</span>
        </label>
        <select id="filter-${dim.key}" class="filter-select" data-dim="${dim.key}">
          <option value="">全部 All (${tags.length})</option>
          ${options}
        </select>
      </div>
    `;
  }).join('');

  function renderResults() {
    const matched = filterScenes(scenes, filters);
    resultCountEl.textContent = `顯示 ${matched.length} / ${scenes.length} 場景 · Showing ${matched.length}`;

    // Render active filter chips
    const chips = [];
    for (const dim of DIMENSIONS) {
      const val = filters[dim.key];
      if (val) {
        const t = getTag(dim.key, val);
        chips.push({
          key: dim.key,
          label: `${dim.zh} / ${dim.en}: ${t.zh} (${t.en})`,
        });
      }
    }
    if (filters.query.trim()) {
      chips.push({ key: 'query', label: `關鍵字 Keyword: "${filters.query.trim()}"` });
    }

    if (chips.length > 0) {
      activeBarEl.hidden = false;
      activeBarEl.innerHTML = chips
        .map(
          (c) => `
          <span class="filter-chip">
            ${escapeHtml(c.label)}
            <button type="button" data-clear-key="${escapeHtml(c.key)}" aria-label="移除篩選 Remove filter">×</button>
          </span>`
        )
        .join('');
    } else {
      activeBarEl.hidden = true;
      activeBarEl.innerHTML = '';
    }

    if (matched.length === 0) {
      gridEl.innerHTML = `
        <div class="empty-state">
          <p style="margin:0 0 8px;font-weight:700;font-size:1.05rem;">找不到符合條件的聖經場景 / No matching scenes found</p>
          <p style="margin:0 0 14px;font-size:0.9rem;">請嘗試放寬篩選條件或清除關鍵字。Try clearing some filters or search terms.</p>
          <button id="empty-reset-btn" class="btn btn-primary btn-sm" type="button">顯示全部場景 Show All Scenes</button>
        </div>
      `;
      gridEl.querySelector('#empty-reset-btn')?.addEventListener('click', resetAllFilters);
      return;
    }

    gridEl.innerHTML = matched
      .map((scene) => {
        const progress = getSceneProgress(scene.id);
        const bookTag = getTag('book', scene.categories.book);
        const placeTag = getTag('place', scene.categories.place);
        const eraTag = getTag('era', scene.categories.era);
        const charTags = (scene.categories.characters || []).map((cid) => getTag('character', cid));

        const bestParts = [];
        if (progress?.bestStudySeconds != null) {
          bestParts.push(`查經 Study ${formatSeconds(progress.bestStudySeconds)}`);
        }
        if (progress?.bestTimedSeconds != null) {
          bestParts.push(`挑戰 Timed ${formatSeconds(progress.bestTimedSeconds)}`);
        }
        const bestText =
          bestParts.length > 0
            ? bestParts.join(' · ')
            : `${scene.differences.length} 處錯處 · ${scene.differences.length} Diffs`;

        return `
          <article class="scene-card" data-scene-id="${escapeHtml(scene.id)}">
            <a href="#scene=${encodeURIComponent(scene.id)}" class="scene-thumb-wrap" data-play-scene="${escapeHtml(scene.id)}">
              <img src="${escapeHtml(scene.images.right)}" alt="${escapeHtml(scene.title.zh)} (${escapeHtml(scene.title.en)})" loading="lazy" />
              <span class="scene-status-badge ${progress ? 'cleared' : 'pending'}">
                ${progress ? '✓ 已完成 Cleared' : `${scene.differences.length} 處待找 · 8 Diffs`}
              </span>
            </a>
            <div class="scene-card-body">
              <div class="scene-card-ref">${escapeHtml(scene.scriptureRef.zh)} · ${escapeHtml(scene.scriptureRef.en)}</div>
              <h2 class="scene-card-title">
                ${escapeHtml(scene.title.zh)}
                <span class="scene-card-title-en">${escapeHtml(scene.title.en)}</span>
              </h2>
              <p class="scene-card-desc">${escapeHtml(scene.subtitle.zh)}</p>
              <div class="scene-tags">
                <span class="tag-badge"><strong>經卷</strong> ${escapeHtml(bookTag.zh)} / ${escapeHtml(bookTag.en)}</span>
                <span class="tag-badge"><strong>人物</strong> ${escapeHtml(charTags.map((c) => `${c.zh} ${c.en}`).join(', '))}</span>
                <span class="tag-badge"><strong>地方</strong> ${escapeHtml(placeTag.zh)} / ${escapeHtml(placeTag.en)}</span>
                <span class="tag-badge"><strong>時期</strong> ${escapeHtml(eraTag.zh)} / ${escapeHtml(eraTag.en)}</span>
              </div>
              <div class="scene-card-footer">
                <span class="scene-best-stat">${escapeHtml(bestText)}</span>
                <button class="btn btn-primary btn-sm" type="button" data-play-scene="${escapeHtml(scene.id)}">
                  開始找錯處 Play →
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function resetAllFilters() {
    filters.book = '';
    filters.character = '';
    filters.place = '';
    filters.era = '';
    filters.query = '';
    searchInput.value = '';
    for (const sel of dimensionsEl.querySelectorAll('select')) {
      sel.value = '';
    }
    renderResults();
  }

  dimensionsEl.addEventListener('change', (e) => {
    const sel = e.target.closest('select[data-dim]');
    if (!sel) return;
    filters[sel.dataset.dim] = sel.value;
    renderResults();
  });

  searchInput.addEventListener('input', () => {
    filters.query = searchInput.value;
    renderResults();
  });

  activeBarEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-clear-key]');
    if (!btn) return;
    const key = btn.dataset.clearKey;
    filters[key] = '';
    if (key === 'query') {
      searchInput.value = '';
    } else {
      const sel = dimensionsEl.querySelector(`select[data-dim="${key}"]`);
      if (sel) sel.value = '';
    }
    renderResults();
  });

  resetBtn.addEventListener('click', resetAllFilters);

  gridEl.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-play-scene]');
    if (!trigger) return;
    e.preventDefault();
    onSelectScene(trigger.dataset.playScene);
  });

  renderResults();

  return () => {};
}
