# AGENTS.md — Pocket Sweets Studio（掌心甜點研究所）專案開發與知識庫維護規範

> 本文件為 **Pocket Sweets Studio（掌心甜點研究所）** 專案的核心架構規範（Schema），參考 [Andrej Karpathy 提出的 LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) 概念設計，作為後續所有 AI 代理（Coding Agent / Knowledge Agent）在本專案中進行**知識管理、內容擴充與網站程式開發**時必須嚴格遵守的最高準則。

---

## 1. 專案願景與核心功能

**Pocket Sweets Studio（掌心甜點研究所）** 是一個結合**微縮工藝知識庫**與**互動式作品展示**的法式復古微縮甜點主題網站：

1. **店舖實景與作品展示（Showcase & Gallery）**
   - 首頁呈現法式復古微縮甜點店全景與局部焦點實景展示。
   - 甜點展示櫃直接展出 22 件微縮甜點成品，支援大圖放大檢視與收藏。
2. **微縮甜點製作日誌（Process Logs）**
   - 依草莓蛋糕、水果塔、馬卡龍、可頌四大分類展示實拍製作步驟，點擊步驟圖片可放大檢視。
3. **個人工作檯與紀錄匯出（Studio Log & Export）**
   - 透過瀏覽器 `localStorage` 保存收藏清單與個人製作紀錄（含比例尺、製作進度、使用材料與心得筆記），並支援繁體中文 PDF 匯出（`src/scripts/pdf-export.js`）與 JSON 備份。

---

## 2. 視覺與體驗設計規範（Visual & UX Direction）

本網站的視覺定位為「法式復古甜點店（French Vintage Patisserie）」與「微縮童話屋（Miniature Dollhouse）」的結合：

- **色彩基調（定義於 `src/styles/tokens.css`）**：
  - **奶油色牆面**：`#FAF5EC`、`#F3E9D8`、`#FFFDF9`
  - **淡粉色櫃檯**：`#F2D7D5`、`#F9EAE8`
  - **復古雕花木質家具**：`#3B281B`、`#5E422E`、`#8C6A50`
  - **黃銅玻璃展示櫃**：`#C59B48`、`#DFBE76`、`#8E6B29`
  - **暖黃色燈光與點綴色**：`rgba(255, 224, 150, 0.22)`、`#B85D68`、`#7E9674`、`#D48C46`
- **樣式約定**：所有頁面與元件皆須引用 `src/styles/tokens.css` 中的 CSS 變數，禁止寫死色碼。
- **前台純淨原則**：訪客可見介面不可顯示開發用的原始檔名（如 `IMG_XXXX.PNG`）、資料夾代號或技術性路徑。

---

## 3. 專案架構：三層式 LLM Wiki ＋ 網站應用層

```text
pocket-sweets-studio-release/
├── index.html                # GitHub Pages 根目錄導向入口
├── .nojekyll                 # 確保 GitHub Pages 原樣發布所有靜態資源
├── AGENTS.md                 # 【Schema 層】本規範文件
├── README.md                 # 專案介紹與部署指南
├── raw/                      # 【Layer 1：原始資料層】不可變的第一手資料（AI 只讀不改）
├── wiki/                     # 【Layer 2：LLM 知識庫層】AI 維護的 Markdown 知識圖譜（含 index.md、log.md）
├── src/                      # 【Layer 3：網站應用層】
│   ├── pages/                # index.html、gallery.html、process-log.html、studio-log.html
│   ├── styles/               # tokens.css、main.css
│   ├── scripts/              # app.js、components.js、desserts-data.js、showcase-static.js、storage.js、pdf-export.js
│   └── data/                 # JSON 資料與 Schema（desserts.json、craft-log.schema.json 等）
└── assets/
    ├── images/manifest.json  # 全站圖片素材索引清單
    └── source/               # 依用途拆分的圖片子資料夾（避免單一資料夾過大）
        ├── backgrounds/scenes/ & textures/
        ├── decorations/
        ├── desserts/cakes-tarts/ & pastries-macarons/ & platters-showcases/ & tea-fruits/
        ├── process/
        └── process-logs/01_Strawberry_Cake/ & 02_Fruit_Tart/ & 03_Macaron/ & 04_Croissant/
```

### 各層權責鐵則
1. **`raw/` 不可變原則**：AI 代理只能讀取 `raw/` 中的檔案，不可修改或覆寫原始資料。
2. **`wiki/` 同步維護**：每次新增知識或頁面異動，須同步更新 `wiki/index.md` 與 `wiki/log.md`。
3. **圖片資產分散與路徑同步**：新增大型圖片時，應依分類放入對應子資料夾，保留原始檔名，並同步更新 `assets/images/manifest.json` 與所有引用該圖片的 HTML / CSS / JS / JSON 檔案。

---

## 4. 未來 AI 擴充規範（新增頁面、作品與製作日誌）

### 4.1 新增「甜點作品」（Dessert Entry）
1. 依甜點類型將圖片放入 `desserts/<對應分類子資料夾>/`（保留原檔名）。
2. 在 `src/scripts/desserts-data.js` 與 `src/data/desserts.json` 新增對應資料，並在 `src/pages/gallery.html` 加入對應作品卡片。
3. 更新 `assets/images/manifest.json`、`wiki/index.md` 與 `wiki/log.md`。

### 4.2 新增「製作日誌」（Process Log）
1. 在 `process-logs/<編號_英文名稱>/` 建立獨立資料夾存放步驟圖片。
2. 在 `src/pages/process-log.html` 新增分類按鈕與步驟卡片區塊（步驟說明不可出現原始檔名）。
3. 更新 `wiki/log.md`。

### 4.3 新增「網站頁面」（Web Page）
1. 在 `src/pages/` 建立新 HTML 頁面，一律引用 `../styles/tokens.css` 與 `../styles/main.css`。
2. 保持與全站一致的頂部導覽列（`店舖首頁`、`甜點展示櫃`、`甜點製作日誌`、`我的工作檯`）及響應式設計。
3. 使用相對路徑引用資源（不可寫死本機絕對路徑），確保可直接部署於 GitHub Pages。
4. 於 `wiki/log.md` 記錄頁面新增與異動（`## [YYYY-MM-DD] build | 新增 <頁面名稱>`）。