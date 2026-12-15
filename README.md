# 聖經找錯處 / Bible Photo Hunt

一個可長遠擴充的純靜態中英對照聖經找錯處網頁遊戲：
- **左圖錯處 vs 右圖正解**：每個場景包含 **8 處** 與聖經記載不符的細節。
- **四大分類維度**：支援以 **經卷 (Book)**、**聖經人物 (Figure)**、**地方 (Place)**、**時期 (Era)** 交叉篩選與中英關鍵字搜尋。
- **雙模式玩法**：可隨時切換 **輕鬆查經模式 (Study)** 與 **限時挑戰模式 (Timed，3 分鐘 + 5 顆愛心)**。
- **完成場景即時經文解說**：找出全部 8 處差異後，圖片下方隨即展開 **中英對照相關經文與歷史背景解說**。

---

## 本機執行 / Running Locally

因為本專案使用標準瀏覽器 ES Modules (`type="module"`)，請透過任何靜態伺服器開啟（勿直接用 `file://`）：

```bash
python3 -m http.server 8080 --directory /home/antigravity/bible-photo-hunt
```

瀏覽器開啟：`http://localhost:8080`

---

## 如何長期新增場景 / How to Add New Scenes

1. **準備圖片**：將新場景的兩張 `1200×900` (4:3) WebP 插畫放入 `assets/scenes/<scene-id>/wrong.webp`（左圖錯誤版）與 `right.webp`（右圖聖經正解）。
2. **視覺化標註**：開啟 `http://localhost:8080/editor.html`，上傳兩張圖片並於圖上點擊標註 8 處百分比座標，填寫中英標題、分類與完成後經文解說，點擊 **下載 `.js`**。
3. **註冊場景**：將下載的檔案放入 `js/data/scenes/<scene-id>.js` 並在 `js/data/scenes/index.js` 加入 `import` 與陣列註冊（若有新人物／經卷／地點／時期，亦可先加入 `js/data/taxonomy.js`）。
