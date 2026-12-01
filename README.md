# 詞途 WORDPATH｜多益職涯任務

以 Vite + React 建立的繁體中文、響應式 TOEIC 商務單字學習 MVP。學習進度只保存在使用者目前瀏覽器的 `localStorage`；不需要帳號、伺服器或環境變數。

## 功能

- 四大商務情境、每情境 2 個單字關卡，目前附 32 筆資料，資料欄位可擴充至 600 字。
- 雙面字卡、繁中釋義、IPA 欄位、詞性、商務例句、搭配詞、字根提示與多益同義改寫。
- Web Speech API 英文朗讀，支援 US / UK 口音選擇與慢速分音節；瀏覽器不支援時顯示清楚提示。
- 快速刷詞（5 秒）、聽音辨義、搭配詞填空、Combo XP、錯題筆記與連續答對三次特訓。
- 60 秒 Boss 挑戰、15 題題組、Boss 血條、連擊傷害、徽章與獎勵 XP。
- XP 與職涯階段、每日任務、連續學習天數、30 天熱力圖、間隔複習、錯題狀態與重置示範進度。
- 手機、平板與桌機 RWD 介面，支援單手操作與減少動態效果偏好。

## 本機啟動

需求：Node.js 18+（建議 Node.js 20 LTS）。

```bash
npm install
npm run dev
```

Vite 會在終端機顯示本機網址（通常為 `http://localhost:5173`）。正式建置與預覽：

```bash
npm run build
npm run preview
```

## 推送到 GitHub

1. 在 GitHub 建立空白 repository。
2. 在本資料夾開啟終端機，設定 Git 並提交：

```bash
git init
git add .
git commit -m "Build Wordpath TOEIC learning MVP"
git branch -M main
git remote add origin https://github.com/<你的帳號>/<repository>.git
git push -u origin main
```

請將範例網址換成自己的 repository URL。若資料夾已是 Git repository，可略過 `git init`。

## 部署到 Vercel

1. 登入 Vercel，選擇 **Add New → Project**，匯入剛推送的 GitHub repository。
2. Framework Preset 選 **Vite**；Build Command 為 `npm run build`，Output Directory 為 `dist`。
3. 按 **Deploy**。本專案附有 `vercel.json`，供 SPA 路由重新整理時回到入口頁。
4. 後續推送到 `main`，Vercel 會自動建置部署。

也可以使用 Vercel CLI：`npx vercel` 先建立預覽部署，`npx vercel --prod` 發佈正式版本。

## 資料與限制

- 單字資料位於 `src/data.js`，每個單字以完整 schema 輸出。新增單字時，請補上該情境的 `words` 陣列項目；關卡目前以每 4 字切分。
- 遊戲存檔使用 `wordpath-toeic-v1` localStorage key。更換瀏覽器或清除網站資料會重置進度；「重置示範進度」可清空現有進度。
- SRS 採固定 20 分鐘、1 天、7 天、30 天排程。卡片選擇「模糊」或「陌生」會將單字排入複習；完成到期卡片可推進間隔。
- 發音由瀏覽器提供的語音與聲音選項決定；各作業系統可用的 US / UK 聲線不同。資料集附有 IPA 欄位與音節拆分，正式教學內容仍建議由編輯校對發音與音檔。
- MVP 職涯顯示依已掌握字數映射企劃指定的五階段門檻。現有資料為示範資料集，尚未包含 600 個不同詞目。
