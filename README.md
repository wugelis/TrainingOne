# Claude Code 企業開發實戰

企業包班、實戰課程的簡報網頁，講師：吳俊毅 (Gelis)。

🌐 **線上簡報**：https://wugelis.github.io/TrainingOne/

## 課程重點
- 活用 Command / Skill，建立最佳且符合團隊規範的開發流程
- Context 聚焦與 CLAUDE.md：使用時機 vs. 最佳實踐
- 企業 Legacy System 的切入點與導入策略
- 重新定義 AI 時代的 SDLC 軟體開發
- 以 Skills 定義系統開發與設計的標準流程

## 專案內容
| 路徑 | 說明 |
|---|---|
| `src/` | 簡報網頁（靜態 HTML），部署到 GitHub Pages 的內容 |
| `Claude_Code_企業開發實戰.pptx` | PPT 版本 |
| `Claude Code 企業包班_01.jpg` | 宣傳圖 |
| `.github/workflows/pages.yml` | 自動部署 workflow |
| `src/assessment.html`、`assessment.js`、`assessment.css` | 線上自評表（見下方〈線上自評表〉） |
| `apps-script/Code.gs` | 自評結果匿名統計的 Google Apps Script（不會部署到網站，需貼到 Google 試算表） |

## 部署方式
push 到 `main` 且 `src/**` 有變動時，GitHub Actions 會先檢查必要檔案與本機連結，通過後自動發佈 `src/` 到 GitHub Pages，約 1 分鐘上線。Pull Request 只做檢查，不會發佈。

詳細說明請見 [GitHub_Page_Workflow_README.md](GitHub_Page_Workflow_README.md)。

## 線上自評表

網址：`src/assessment.html`，有兩份自評表，以分頁切換（網址 `#legacy`、`#ai` 可直接開啟）：

| key | 名稱 | 等級名稱 |
|---|---|---|
| `legacy` | Legacy .NET 系統 AI 健檢自評表 | 體質良好／有明顯風險／高風險 |
| `ai` | 企業導入 Claude Code / GitHub Copilot 避坑檢核表 | 導入體質良好／有踩坑風險／高風險 |

每份都是 **5 個面向 × 4 題 = 20 題**，題目與面向名稱都寫在 `src/assessment.js` 的 `DATA`。作答進度會存在瀏覽器的 localStorage，重新整理不會消失；全部答完按「看我的結果」才會顯示結果。

### 計分方式

| 選項 | 分數 |
|---|---|
| 是 | **2** |
| 部分 | **1** |
| 否 | **0** |

- **面向分數**：該面向 4 題的分數相加，範圍 **0～8**（4 題全答「是」= 8；全答「部分」= 4；全答「否」= 0）。
- **總分**：20 題相加，範圍 **0～40**。
- **等級**：總分 **≥ 32** 為最好的一級；**20～31** 為中間級；**≤ 19** 為「高風險」。
- 結果頁會標示得分比例最低的面向為「最需優先處理」。

### 匿名統計（寫入 Google 試算表）

使用者按下「看我的結果」，且 20 題都答完後，網頁會把結果匿名送到 Google 試算表，用來統計有多少人做過自評。**不會收集姓名、公司、Email 或 IP**，頁面上也有說明文字。

運作方式：

1. 網頁（`assessment.js` 的 `report()`）用 `fetch` POST 到 Apps Script 網頁應用程式網址（`STATS_URL`）。
2. `apps-script/Code.gs` 的 `doPost` 收到後，在綁定的試算表**第一個工作表**新增一列。第一次寫入時會自動建立標題列。
3. 按「Email 結果」或「複製結果」不會寫入試算表，只有「看我的結果」會。

#### 試算表欄位

| 欄位 | 內容 |
|---|---|
| 時間 | 伺服器寫入時間 |
| 表單 | `legacy` 或 `ai` |
| 總分 | 0～40 |
| 等級 | 等級名稱（上表） |
| 面向1～面向5 | 各面向 4 題的**分數加總**，0～8（依表單內的面向順序，兩份表單的面向不同） |
| Q1～Q20 | 每題的**原始分數**：2＝是、1＝部分、0＝否（不記錄文字） |

> 例：面向欄位出現 4，代表該面向 4 題加總為 4，例如 4 題都答「部分」（1+1+1+1），或 2 題「是」＋2 題「否」（2+2+0+0）。4 是 0～8 的中間值，所以很常見。

#### 設定步驟（換試算表或重新部署時）

1. 建立一份**原生的 Google 試算表**（雲端硬碟「新增 → Google 試算表」），建議專用、保持私人，不要開放共用。
2. 在該試算表選「擴充功能 → Apps Script」，把 `apps-script/Code.gs` 整份貼上並儲存。
3. 函式選單選 `testWrite`，按「執行」並**允許授權**（包含雲端硬碟）。成功時記錄顯示 `ok`，試算表第一個工作表會多出標題列和一列「測試資料」，確認後可刪除。
4. 「部署 → 新增部署作業 → 網頁應用程式」：執行身分選「**我**」，誰可以存取選「**所有人**」。
5. 複製以 `/exec` 結尾的網址，填入 `src/assessment.js` 最上方的 `STATS_URL`（留空則完全不送出資料）。
6. 之後修改 `Code.gs`，要在「管理部署作業」編輯現有部署並選「新版本」，網址才不會改變。

#### 注意事項與已知限制

- **一定要保留 `DriveApp.getRootFolder()` 那一行。** 這個帳號只用試算表權限時，寫入會逾時並出現 `Service Spreadsheets failed while accessing document`；加上雲端硬碟授權後才成功。
- 網頁取不到 Apps Script 的回應（`no-cors`），所以送出失敗時使用者不會看到錯誤。
- **防重複**：同一個瀏覽器、同一組答案只會送出一次（記在 localStorage 的 `as-sent`）。要重測請**改任一題答案**。但網頁無法得知是否真的送成功，先前送失敗的答案之後也不會重送。
- 統計的是「完成並按下看結果」的人數；換瀏覽器或清除資料再做，會算成新的一筆。
- `/exec` 網址公開在前端，任何人都能送資料，統計數字僅供參考。目前沒有防灌水、也沒有檢查欄位內容（例如等級文字、每題只能是 0～2）；若日後出現灌水或亂資料，再加上驗證（白名單、重算總分、Cloudflare Turnstile 等）。

## 簡報操作
`←` `→` 換頁、`f` 全螢幕，網址加 `#3` 可直接開第 3 頁；手機可左右滑動。

## 聯絡方式
- LINE ID：geliswu
- Email：wergelis@msn.com
- Discord：https://discord.gg/UAAvQC7NV
