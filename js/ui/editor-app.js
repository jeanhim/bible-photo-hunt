import { SCENES } from '../data/scenes/index.js';
import { TAXONOMY } from '../data/taxonomy.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function makeBlankScene() {
  const diffs = Array.from({ length: 8 }, (_, idx) => ({
    id: `diff-${idx + 1}`,
    x: 15 + (idx % 4) * 22,
    y: idx < 4 ? 30 : 70,
    rx: 7,
    ry: 8,
    title: { zh: `錯處標題 ${idx + 1}`, en: `Difference ${idx + 1}` },
    wrong: { zh: '左圖錯誤描述', en: 'Left inaccurate detail' },
    right: { zh: '右圖聖經正解', en: 'Right biblical detail' },
    verse: { zh: '經文出處', en: 'Scripture Ref' },
  }));

  return {
    id: 'new-bible-scene',
    title: { zh: '新聖經場景標題', en: 'New Biblical Scene Title' },
    subtitle: {
      zh: '找出左圖中 8 處與聖經記載不符的細節',
      en: 'Spot 8 details on the left that differ from Scripture',
    },
    scriptureRef: { zh: '出埃及記 14 章', en: 'Exodus 14' },
    categories: {
      book: 'exodus',
      characters: ['moses'],
      place: 'mt-sinai',
      era: 'exodus',
    },
    images: {
      wrong: 'assets/scenes/new-bible-scene/wrong.webp',
      right: 'assets/scenes/new-bible-scene/right.webp',
    },
    differences: diffs,
    completionStudy: {
      passageRef: { zh: '出埃及記 14:13–14（和合本）', en: 'Exodus 14:13–14' },
      passages: [
        {
          ref: { zh: '經文出處', en: 'Verse Reference' },
          zh: '請在此填寫與本場景相關的中文聖經經文。',
          en: '"Enter the matching English Bible verse here."',
        },
      ],
      commentaryTitle: { zh: '經文與歷史背景解說', en: 'Scripture & Historical Commentary' },
      commentary: [
        {
          heading: { zh: '場景背景重點', en: 'Key Biblical Context' },
          zh: '請在此填寫本場景完成後要顯示給玩家的中文背景與信仰解說。',
          en: 'Enter the English historical and theological commentary to display upon scene completion.',
        },
      ],
    },
  };
}

function mountEditor(root) {
  let draft = structuredClone(SCENES[0] || makeBlankScene());
  let wrongPreviewUrl = draft.images.wrong;
  let rightPreviewUrl = draft.images.right;
  let selectedIdx = 0;
  let clickBehavior = 'move'; // 'move' | 'add'

  const bookOptions = Object.values(TAXONOMY.book)
    .map((t) => `<option value="${t.id}">${escapeHtml(t.zh)} (${escapeHtml(t.en)})</option>`)
    .join('');
  const placeOptions = Object.values(TAXONOMY.place)
    .map((t) => `<option value="${t.id}">${escapeHtml(t.zh)} (${escapeHtml(t.en)})</option>`)
    .join('');
  const eraOptions = Object.values(TAXONOMY.era)
    .map((t) => `<option value="${t.id}">${escapeHtml(t.zh)} (${escapeHtml(t.en)})</option>`)
    .join('');

  root.innerHTML = `
    <section class="gallery-hero">
      <div class="hero-title-group">
        <h1>
          場景座標標註與擴充工具
          <span class="hero-subtitle-en">Visual Hotspot Editor &amp; Scene Generator</span>
        </h1>
        <p class="hero-desc">
          載入左右兩張插畫，直接點擊圖片標註 8 處錯處座標（百分比制，支援任意螢幕縮放），並一鍵匯出可直接放進 <code>js/data/scenes/</code> 的場景模組檔案。
        </p>
      </div>
    </section>

    <div class="editor-layout">
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="editor-card">
          <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
            <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
              <label style="font-size:0.84rem;font-weight:700;" for="template-select">範本 Template:</label>
              <select id="template-select" class="filter-select" style="width:auto;">
                ${SCENES.map((s) => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.title.zh)} (${escapeHtml(s.id)})</option>`).join('')}
                <option value="__blank__">＋ 空白新場景 (8 Hotspots)</option>
              </select>
            </div>
            <div class="segmented-control">
              <button id="click-move-btn" class="segmented-btn active" type="button">點擊移動目前選取點 Move</button>
              <button id="click-add-btn" class="segmented-btn" type="button">點擊新增點位 Add New</button>
            </div>
          </div>

          <div class="field-grid">
            <label class="field-label">
              載入左圖（錯誤版 wrong.webp）
              <input id="upload-wrong" type="file" accept="image/*" class="field-input" />
            </label>
            <label class="field-label">
              載入右圖（正確版 right.webp）
              <input id="upload-right" type="file" accept="image/*" class="field-input" />
            </label>
          </div>
        </div>

        <div class="editor-card">
          <div class="comparison-grid" style="gap:12px;">
            <div class="image-panel">
              <div class="panel-header wrong"><span>❌ 左圖 Wrong</span><span class="panel-header-en">Click to place/move</span></div>
              <div class="canvas-frame wrong-frame" id="ed-wrong-stage">
                <img class="scene-img" id="ed-wrong-img" src="${escapeHtml(wrongPreviewUrl)}" alt="Editor Wrong Preview" />
                <svg class="marker-svg" id="ed-wrong-svg" viewBox="0 0 1200 900" preserveAspectRatio="none"></svg>
              </div>
            </div>
            <div class="image-panel">
              <div class="panel-header right"><span>✅ 右圖 Right</span><span class="panel-header-en">Synchronized view</span></div>
              <div class="canvas-frame right-frame" id="ed-right-stage">
                <img class="scene-img" id="ed-right-img" src="${escapeHtml(rightPreviewUrl)}" alt="Editor Right Preview" />
                <svg class="marker-svg" id="ed-right-svg" viewBox="0 0 1200 900" preserveAspectRatio="none"></svg>
              </div>
            </div>
          </div>

          <div id="hotspot-pills" style="display:flex;flex-wrap:wrap;gap:6px;"></div>

          <div id="selected-hotspot-controls" style="padding:12px;border-radius:var(--radius-md);background:var(--bg-page);border:1px solid var(--border-subtle);display:flex;flex-direction:column;gap:10px;"></div>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="editor-card">
          <h3 style="margin:0;font-family:var(--font-serif);">1. 場景資訊與四大分類 Metadata</h3>
          <div class="field-grid">
            <label class="field-label">場景 ID (slug)<input id="ed-id" class="field-input" /></label>
            <label class="field-label">經卷 Book<select id="ed-book" class="field-input">${bookOptions}</select></label>
            <label class="field-label">中文標題 Title (ZH)<input id="ed-title-zh" class="field-input" /></label>
            <label class="field-label">英文標題 Title (EN)<input id="ed-title-en" class="field-input" /></label>
            <label class="field-label">中文簡介 Subtitle (ZH)<input id="ed-sub-zh" class="field-input" /></label>
            <label class="field-label">英文簡介 Subtitle (EN)<input id="ed-sub-en" class="field-input" /></label>
            <label class="field-label">經文出處 (ZH)<input id="ed-ref-zh" class="field-input" /></label>
            <label class="field-label">Scripture Ref (EN)<input id="ed-ref-en" class="field-input" /></label>
            <label class="field-label">地方 Place<select id="ed-place" class="field-input">${placeOptions}</select></label>
            <label class="field-label">時期 Era<select id="ed-era" class="field-input">${eraOptions}</select></label>
          </div>
          <label class="field-label">
            聖經人物 ID（逗號分隔，例如 noah, david, jesus）
            <input id="ed-chars" class="field-input" />
          </label>
        </div>

        <div class="editor-card">
          <h3 style="margin:0;font-family:var(--font-serif);">2. 完成後經文與解說 Study Summary</h3>
          <div class="field-grid">
            <label class="field-label">主經文出處 (ZH)<input id="ed-study-ref-zh" class="field-input" /></label>
            <label class="field-label">Main Passage Ref (EN)<input id="ed-study-ref-en" class="field-input" /></label>
            <label class="field-label">首段經文 (ZH)<textarea id="ed-verse-zh" class="field-textarea"></textarea></label>
            <label class="field-label">First Verse (EN)<textarea id="ed-verse-en" class="field-textarea"></textarea></label>
            <label class="field-label">解說標題 (ZH)<input id="ed-comm-h-zh" class="field-input" /></label>
            <label class="field-label">Commentary Heading (EN)<input id="ed-comm-h-en" class="field-input" /></label>
            <label class="field-label">解說內容 (ZH)<textarea id="ed-comm-zh" class="field-textarea"></textarea></label>
            <label class="field-label">Commentary Text (EN)<textarea id="ed-comm-en" class="field-textarea"></textarea></label>
          </div>
        </div>

        <div class="editor-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
            <h3 style="margin:0;font-family:var(--font-serif);">3. 匯出 ES Module 程式碼</h3>
            <div style="display:flex;gap:8px;">
              <button id="copy-code-btn" class="btn btn-sm" type="button">📋 複製 Copy Code</button>
              <button id="download-js-btn" class="btn btn-primary btn-sm" type="button">⬇ 下載 .js Download</button>
            </div>
          </div>
          <textarea id="export-code" class="code-output" readonly></textarea>
        </div>
      </div>
    </div>
  `;

  const el = {
    templateSelect: root.querySelector('#template-select'),
    clickMoveBtn: root.querySelector('#click-move-btn'),
    clickAddBtn: root.querySelector('#click-add-btn'),
    uploadWrong: root.querySelector('#upload-wrong'),
    uploadRight: root.querySelector('#upload-right'),
    wrongStage: root.querySelector('#ed-wrong-stage'),
    rightStage: root.querySelector('#ed-right-stage'),
    wrongImg: root.querySelector('#ed-wrong-img'),
    rightImg: root.querySelector('#ed-right-img'),
    wrongSvg: root.querySelector('#ed-wrong-svg'),
    rightSvg: root.querySelector('#ed-right-svg'),
    hotspotPills: root.querySelector('#hotspot-pills'),
    hotspotControls: root.querySelector('#selected-hotspot-controls'),
    id: root.querySelector('#ed-id'),
    book: root.querySelector('#ed-book'),
    titleZh: root.querySelector('#ed-title-zh'),
    titleEn: root.querySelector('#ed-title-en'),
    subZh: root.querySelector('#ed-sub-zh'),
    subEn: root.querySelector('#ed-sub-en'),
    refZh: root.querySelector('#ed-ref-zh'),
    refEn: root.querySelector('#ed-ref-en'),
    place: root.querySelector('#ed-place'),
    era: root.querySelector('#ed-era'),
    chars: root.querySelector('#ed-chars'),
    studyRefZh: root.querySelector('#ed-study-ref-zh'),
    studyRefEn: root.querySelector('#ed-study-ref-en'),
    verseZh: root.querySelector('#ed-verse-zh'),
    verseEn: root.querySelector('#ed-verse-en'),
    commHZh: root.querySelector('#ed-comm-h-zh'),
    commHEn: root.querySelector('#ed-comm-h-en'),
    commZh: root.querySelector('#ed-comm-zh'),
    commEn: root.querySelector('#ed-comm-en'),
    exportCode: root.querySelector('#export-code'),
    copyBtn: root.querySelector('#copy-code-btn'),
    downloadBtn: root.querySelector('#download-js-btn'),
  };

  function syncMetadataInputs() {
    el.id.value = draft.id;
    el.book.value = draft.categories.book;
    el.titleZh.value = draft.title.zh;
    el.titleEn.value = draft.title.en;
    el.subZh.value = draft.subtitle.zh;
    el.subEn.value = draft.subtitle.en;
    el.refZh.value = draft.scriptureRef.zh;
    el.refEn.value = draft.scriptureRef.en;
    el.place.value = draft.categories.place;
    el.era.value = draft.categories.era;
    el.chars.value = (draft.categories.characters || []).join(', ');

    el.studyRefZh.value = draft.completionStudy?.passageRef?.zh || '';
    el.studyRefEn.value = draft.completionStudy?.passageRef?.en || '';
    const firstPassage = draft.completionStudy?.passages?.[0] || { zh: '', en: '' };
    el.verseZh.value = firstPassage.zh || '';
    el.verseEn.value = firstPassage.en || '';
    const firstComm = draft.completionStudy?.commentary?.[0] || { heading: { zh: '', en: '' }, zh: '', en: '' };
    el.commHZh.value = firstComm.heading?.zh || '';
    el.commHEn.value = firstComm.heading?.en || '';
    el.commZh.value = firstComm.zh || '';
    el.commEn.value = firstComm.en || '';

    el.wrongImg.src = wrongPreviewUrl;
    el.rightImg.src = rightPreviewUrl;
  }

  function renderSvgs() {
    const draw = (side) =>
      draft.differences
        .map((d, idx) => {
          const cx = (d.x / 100) * 1200;
          const cy = (d.y / 100) * 900;
          const rx = (d.rx / 100) * 1200;
          const ry = (d.ry / 100) * 900;
          const isSel = idx === selectedIdx;
          return `
            <g>
              <ellipse
                cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}"
                rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}"
                fill="${isSel ? 'rgba(230,154,36,0.22)' : 'rgba(255,255,255,0.08)'}"
                stroke="${isSel ? '#E69A24' : side === 'wrong' ? '#D9483B' : '#1E8E63'}"
                stroke-width="${isSel ? 6 : 4}"
              />
              <circle cx="${Math.min(1180, cx + rx * 0.65).toFixed(1)}" cy="${Math.max(20, cy - ry * 0.65).toFixed(1)}" r="15" fill="${isSel ? '#E69A24' : side === 'wrong' ? '#D9483B' : '#1E8E63'}" stroke="#FFF" stroke-width="2" />
              <text x="${Math.min(1180, cx + rx * 0.65).toFixed(1)}" y="${Math.max(20, cy - ry * 0.65).toFixed(1)}" fill="#FFF" font-size="15" font-weight="800" text-anchor="middle" dominant-baseline="central">${idx + 1}</text>
            </g>
          `;
        })
        .join('');

    el.wrongSvg.innerHTML = draw('wrong');
    el.rightSvg.innerHTML = draw('right');
  }

  function renderHotspotControls() {
    if (selectedIdx >= draft.differences.length) {
      selectedIdx = Math.max(0, draft.differences.length - 1);
    }

    el.hotspotPills.innerHTML =
      draft.differences
        .map(
          (d, idx) => `
          <button type="button" class="btn btn-sm ${idx === selectedIdx ? 'btn-primary' : ''}" data-select-idx="${idx}">
            #${idx + 1} ${escapeHtml(d.title.zh.slice(0, 8))}
          </button>`
        )
        .join('') +
      `<button type="button" id="ed-add-hotspot-btn" class="btn btn-ochre btn-sm">＋ 新增點位 Add</button>`;

    const d = draft.differences[selectedIdx];
    if (!d) {
      el.hotspotControls.innerHTML = '<p style="margin:0;">尚未有差異點位，請點「新增點位」。</p>';
      return;
    }

    el.hotspotControls.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <strong>編輯點位 #${selectedIdx + 1} (${d.x}%, ${d.y}%)</strong>
        <button id="ed-del-hotspot-btn" class="btn btn-sm" type="button" ${draft.differences.length <= 1 ? 'disabled' : ''}>🗑 刪除此點 Remove</button>
      </div>
      <div class="field-grid">
        <label class="field-label">X 位置 (${d.x}%)<input id="hs-x" type="range" min="3" max="97" step="0.5" value="${d.x}" /></label>
        <label class="field-label">Y 位置 (${d.y}%)<input id="hs-y" type="range" min="3" max="97" step="0.5" value="${d.y}" /></label>
        <label class="field-label">水平半徑 rx (${d.rx}%)<input id="hs-rx" type="range" min="3" max="20" step="0.5" value="${d.rx}" /></label>
        <label class="field-label">垂直半徑 ry (${d.ry}%)<input id="hs-ry" type="range" min="3" max="25" step="0.5" value="${d.ry}" /></label>
        <label class="field-label">點位 ID<input id="hs-id" class="field-input" value="${escapeHtml(d.id)}" /></label>
        <label class="field-label">相關經節 Verse<input id="hs-verse-zh" class="field-input" value="${escapeHtml(d.verse.zh)}" /></label>
        <label class="field-label">標題 (ZH)<input id="hs-title-zh" class="field-input" value="${escapeHtml(d.title.zh)}" /></label>
        <label class="field-label">Title (EN)<input id="hs-title-en" class="field-input" value="${escapeHtml(d.title.en)}" /></label>
        <label class="field-label">左圖錯處 (ZH)<input id="hs-wrong-zh" class="field-input" value="${escapeHtml(d.wrong.zh)}" /></label>
        <label class="field-label">Right Accurate (ZH)<input id="hs-right-zh" class="field-input" value="${escapeHtml(d.right.zh)}" /></label>
      </div>
    `;

    el.hotspotControls.querySelector('#hs-x').addEventListener('input', (e) => {
      d.x = Number(e.target.value);
      updateVisualsAndCode();
    });
    el.hotspotControls.querySelector('#hs-y').addEventListener('input', (e) => {
      d.y = Number(e.target.value);
      updateVisualsAndCode();
    });
    el.hotspotControls.querySelector('#hs-rx').addEventListener('input', (e) => {
      d.rx = Number(e.target.value);
      updateVisualsAndCode();
    });
    el.hotspotControls.querySelector('#hs-ry').addEventListener('input', (e) => {
      d.ry = Number(e.target.value);
      updateVisualsAndCode();
    });
    el.hotspotControls.querySelector('#hs-id').addEventListener('input', (e) => {
      d.id = e.target.value.trim() || `diff-${selectedIdx + 1}`;
      renderExportCode();
    });
    el.hotspotControls.querySelector('#hs-verse-zh').addEventListener('input', (e) => {
      d.verse.zh = e.target.value;
      d.verse.en = e.target.value;
      renderExportCode();
    });
    el.hotspotControls.querySelector('#hs-title-zh').addEventListener('input', (e) => {
      d.title.zh = e.target.value;
      renderExportCode();
    });
    el.hotspotControls.querySelector('#hs-title-en').addEventListener('input', (e) => {
      d.title.en = e.target.value;
      renderExportCode();
    });
    el.hotspotControls.querySelector('#hs-wrong-zh').addEventListener('input', (e) => {
      d.wrong.zh = e.target.value;
      renderExportCode();
    });
    el.hotspotControls.querySelector('#hs-right-zh').addEventListener('input', (e) => {
      d.right.zh = e.target.value;
      renderExportCode();
    });
    el.hotspotControls.querySelector('#ed-del-hotspot-btn').addEventListener('click', () => {
      if (draft.differences.length <= 1) return;
      draft.differences.splice(selectedIdx, 1);
      selectedIdx = Math.max(0, selectedIdx - 1);
      updateVisualsAndCode();
    });
  }

  function renderExportCode() {
    const cleanId = (draft.id || 'new-scene').replace(/[^a-z0-9-]/gi, '-').toLowerCase();
    const out = {
      ...draft,
      id: cleanId,
      images: {
        wrong: `assets/scenes/${cleanId}/wrong.webp`,
        right: `assets/scenes/${cleanId}/right.webp`,
      },
    };
    el.exportCode.value = `export default ${JSON.stringify(out, null, 2)};\n`;
  }

  function updateVisualsAndCode() {
    renderSvgs();
    renderHotspotControls();
    renderExportCode();
  }

  function handleCanvasClick(frame, clientX, clientY) {
    const rect = frame.getBoundingClientRect();
    const x = Math.round(((clientX - rect.left) / rect.width) * 1000) / 10;
    const y = Math.round(((clientY - rect.top) / rect.height) * 1000) / 10;

    if (clickBehavior === 'add') {
      const nextIdx = draft.differences.length + 1;
      draft.differences.push({
        id: `diff-${nextIdx}`,
        x,
        y,
        rx: 7,
        ry: 8,
        title: { zh: `新錯處 ${nextIdx}`, en: `Difference ${nextIdx}` },
        wrong: { zh: '左圖錯誤處', en: 'Left wrong detail' },
        right: { zh: '右圖正解處', en: 'Right accurate detail' },
        verse: { zh: draft.scriptureRef.zh, en: draft.scriptureRef.en },
      });
      selectedIdx = draft.differences.length - 1;
    } else if (draft.differences[selectedIdx]) {
      draft.differences[selectedIdx].x = x;
      draft.differences[selectedIdx].y = y;
    }
    updateVisualsAndCode();
  }

  el.wrongStage.addEventListener('click', (e) => handleCanvasClick(el.wrongStage, e.clientX, e.clientY));
  el.rightStage.addEventListener('click', (e) => handleCanvasClick(el.rightStage, e.clientX, e.clientY));

  el.hotspotPills.addEventListener('click', (e) => {
    const sel = e.target.closest('[data-select-idx]');
    if (sel) {
      selectedIdx = Number(sel.dataset.selectIdx);
      updateVisualsAndCode();
      return;
    }
    if (e.target.closest('#ed-add-hotspot-btn')) {
      clickBehavior = 'add';
      el.clickAddBtn.classList.add('active');
      el.clickMoveBtn.classList.remove('active');
    }
  });

  el.clickMoveBtn.addEventListener('click', () => {
    clickBehavior = 'move';
    el.clickMoveBtn.classList.add('active');
    el.clickAddBtn.classList.remove('active');
  });

  el.clickAddBtn.addEventListener('click', () => {
    clickBehavior = 'add';
    el.clickAddBtn.classList.add('active');
    el.clickMoveBtn.classList.remove('active');
  });

  el.templateSelect.addEventListener('change', () => {
    const val = el.templateSelect.value;
    if (val === '__blank__') {
      draft = makeBlankScene();
    } else {
      const found = SCENES.find((s) => s.id === val);
      draft = structuredClone(found || makeBlankScene());
    }
    wrongPreviewUrl = draft.images.wrong;
    rightPreviewUrl = draft.images.right;
    selectedIdx = 0;
    syncMetadataInputs();
    updateVisualsAndCode();
  });

  el.uploadWrong.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    wrongPreviewUrl = URL.createObjectURL(file);
    el.wrongImg.src = wrongPreviewUrl;
  });

  el.uploadRight.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    rightPreviewUrl = URL.createObjectURL(file);
    el.rightImg.src = rightPreviewUrl;
  });

  const bindInput = (inputEl, setter) => {
    inputEl.addEventListener('input', () => {
      setter(inputEl.value);
      renderExportCode();
    });
  };

  bindInput(el.id, (v) => { draft.id = v; });
  bindInput(el.book, (v) => { draft.categories.book = v; });
  bindInput(el.titleZh, (v) => { draft.title.zh = v; });
  bindInput(el.titleEn, (v) => { draft.title.en = v; });
  bindInput(el.subZh, (v) => { draft.subtitle.zh = v; });
  bindInput(el.subEn, (v) => { draft.subtitle.en = v; });
  bindInput(el.refZh, (v) => { draft.scriptureRef.zh = v; });
  bindInput(el.refEn, (v) => { draft.scriptureRef.en = v; });
  bindInput(el.place, (v) => { draft.categories.place = v; });
  bindInput(el.era, (v) => { draft.categories.era = v; });
  bindInput(el.chars, (v) => {
    draft.categories.characters = v
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  });
  bindInput(el.studyRefZh, (v) => { draft.completionStudy.passageRef.zh = v; });
  bindInput(el.studyRefEn, (v) => { draft.completionStudy.passageRef.en = v; });
  bindInput(el.verseZh, (v) => {
    if (!draft.completionStudy.passages[0]) draft.completionStudy.passages[0] = { ref: draft.scriptureRef, zh: '', en: '' };
    draft.completionStudy.passages[0].zh = v;
  });
  bindInput(el.verseEn, (v) => {
    if (!draft.completionStudy.passages[0]) draft.completionStudy.passages[0] = { ref: draft.scriptureRef, zh: '', en: '' };
    draft.completionStudy.passages[0].en = v;
  });
  bindInput(el.commHZh, (v) => {
    if (!draft.completionStudy.commentary[0]) draft.completionStudy.commentary[0] = { heading: { zh: '', en: '' }, zh: '', en: '' };
    draft.completionStudy.commentary[0].heading.zh = v;
  });
  bindInput(el.commHEn, (v) => {
    if (!draft.completionStudy.commentary[0]) draft.completionStudy.commentary[0] = { heading: { zh: '', en: '' }, zh: '', en: '' };
    draft.completionStudy.commentary[0].heading.en = v;
  });
  bindInput(el.commZh, (v) => {
    if (!draft.completionStudy.commentary[0]) draft.completionStudy.commentary[0] = { heading: { zh: '', en: '' }, zh: '', en: '' };
    draft.completionStudy.commentary[0].zh = v;
  });
  bindInput(el.commEn, (v) => {
    if (!draft.completionStudy.commentary[0]) draft.completionStudy.commentary[0] = { heading: { zh: '', en: '' }, zh: '', en: '' };
    draft.completionStudy.commentary[0].en = v;
  });

  el.copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(el.exportCode.value);
      el.copyBtn.textContent = '✓ 已複製 Copied!';
      window.setTimeout(() => {
        el.copyBtn.textContent = '📋 複製 Copy Code';
      }, 1600);
    } catch {
      el.exportCode.select();
    }
  });

  el.downloadBtn.addEventListener('click', () => {
    const cleanId = (draft.id || 'new-scene').replace(/[^a-z0-9-]/gi, '-').toLowerCase();
    const blob = new Blob([el.exportCode.value], { type: 'application/javascript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${cleanId}.js`;
    a.click();
    URL.revokeObjectURL(url);
  });

  syncMetadataInputs();
  updateVisualsAndCode();
}

mountEditor(document.getElementById('editor-root'));
