# Pocket Sweets Studio（掌心甜點研究所）

> 結合 **LLM Wiki 知識庫架構** 與 **法式復古甜點店 × 微縮童話屋美學** 的微縮甜點主題網站專案。

## 專案簡介

**Pocket Sweets Studio（掌心甜點研究所）** 是一座為 1:12 微縮甜點創作打造的線上展示櫃與手作筆記空間，整合了「微縮作品展示」與「個人知識與紀錄管理」兩大核心：

1. **店舖首頁（`src/pages/index.html`）**：以法式復古微縮甜點店全景作為主視覺，並透過「櫥窗與午茶實景展示」呈現店內不同角落的局部焦點與放大檢視。
2. **甜點展示櫃（`src/pages/gallery.html`）**：直接展出 22 件微縮甜點成品與實景，支援大圖放大檢視與一鍵收藏。
3. **甜點製作日誌（`src/pages/process-log.html`）**：收錄草莓蛋糕、水果塔、馬卡龍與可頌的實拍製作步驟，提供分類切換與步驟放大檢視。
4. **我的工作檯（`src/pages/studio-log.html`）**：透過瀏覽器 `localStorage` 保存收藏作品與個人手作紀錄（比例尺、製作進度、使用材料與心得筆記），並支援**繁體中文 PDF 匯出**與 **JSON 備份匯出**。

## 專案目錄結構

```text
pocket-sweets-studio-release/
├── index.html                    # GitHub Pages 根目錄入口（自動導向 src/pages/index.html）
├── .nojekyll                     # 停用 GitHub Pages Jekyll 處理，確保靜態資源完整載入
├── AGENTS.md                     # AI 開發與知識庫維護最高規範
├── README.md                     # 本專案說明與 GitHub Pages 部署指南
├── raw/                          # 【Layer 1】不可變原始資料層
├── wiki/                         # 【Layer 2】Markdown 知識庫（index.md、log.md、concepts/ 等）
├── src/                          # 【Layer 3】前端應用程式碼
│   ├── pages/                    # index.html、gallery.html、process-log.html、studio-log.html
│   ├── styles/                   # tokens.css（設計變數）與 main.css
│   ├── scripts/                  # app.js、components.js、desserts-data.js、showcase-static.js、storage.js、pdf-export.js
│   └── data/                     # JSON 資料與 Schema 定義
└── assets/
    ├── images/manifest.json      # 全站圖片素材索引清單
    └── source/                   # 依用途與分類分散存放的圖片素材（符合 GitHub 容量規範）
        ├── backgrounds/
        │   ├── scenes/           # 店舖實景照片（6 張）
        │   └── textures/         # 紙張與壁紙紋理（4 張）
        ├── decorations/          # 按鈕與介面裝飾素材（8 張）
        ├── desserts/             # 微縮甜點成品（依類型分 4 個子資料夾，共 22 張）
        │   ├── cakes-tarts/
        │   ├── pastries-macarons/
        │   ├── platters-showcases/
        │   └── tea-fruits/
        ├── process/              # 手作過程精選圖（3 張）
        └── process-logs/         # 四種甜點製作日誌圖組（共 15 張）
            ├── 01_Strawberry_Cake/
            ├── 02_Fruit_Tart/
            ├── 03_Macaron/
            └── 04_Croissant/
```

## 本機預覽方式

在專案根目錄執行簡易 HTTP 伺服器（因部分頁面使用 ES Modules，建議透過本機伺服器預覽）：

```bash
python3 -m http.server 8000
```

接著於瀏覽器開啟 `http://localhost:8000/`。

## GitHub 上傳與 GitHub Pages 部署步驟

1. 在 GitHub 建立一個新的公開 Repository（例如 `pocket-sweets-studio`）。
2. 將本專案資料夾內的所有檔案（包含隱藏檔 `.nojekyll`）推播至 `main` 分支：
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Pocket Sweets Studio"
   git branch -M main
   git remote add origin https://github.com/<你的帳號>/<你的Repository>.git
   git push -u origin main
   ```
3. 前往 GitHub Repository 的 **Settings → Pages**：
   - **Source** 選擇 `Deploy from a branch`。
   - **Branch** 選擇 `main`，資料夾選擇 `/ (root)`，點擊 **Save**。
4. 等待 1～2 分鐘部署完成後，即可透過 `https://<你的帳號>.github.io/<你的Repository>/` 瀏覽完整網站。
