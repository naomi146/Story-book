# 晝涼｜日文故事與學習手帳

這個 Repository 用來保存晝涼的日文小故事、JLPT N1～N5 文法筆記與單字本，並透過 GitHub Pages 公開網站。

## 網站內容

- **小故事**：晝與涼的日常日文故事。
- **文法整理**：依 N1～N5 分級，整理句型、說明及例句。
- **單字本**：依 N1～N5 分級，整理日文、假名、中文意思及例句。
- **每日故事插畫**：同一天的故事共用一張代表插畫，並可依日期回顧。\n- **角色介紹**：保存晝與涼已確認的角色設定。

## 新增內容的位置

主要內容資料放在 `data/content.js`：

- `stories`：新增故事物件，欄位為 `title`、`date`、`level`、`summary`、`content`，並可加入 `image`（圖片路徑）與 `daySummary`（當日故事總結）。同一天的故事請使用相同圖片路徑。圖片放在 `assets/images/`，建議以日期命名，例如 `2026-12-22.png`。
- `grammar`：新增文法物件，欄位為 `level`、`title`、`category`、`explanation`、`example`、`translation`。
- `vocabulary`：新增單字物件，欄位為 `level`、`word`、`reading`、`meaning`、`example`。

級別請使用 `N1`、`N2`、`N3`、`N4`、`N5`。網站會自動提供搜尋及級別篩選。

## GitHub Pages 部署

本專案已加入 `.github/workflows/pages.yml`。每次 push 到 `main` 分支，GitHub Actions 就會自動部署網站；也可以在 Actions 頁面手動執行部署。

第一次啟用時，請到 Repository 的 **Settings → Pages → Build and deployment → Source**，選擇 **GitHub Actions**。待 Actions 首次部署成功後，即可從 Pages 頁面取得公開網址。

## 晝涼專案後續同步流程

1. 在 ChatGPT 的「晝涼」專案新增或修訂故事、文法、單字。
2. 在對話中告訴助理：**「同步到 Story-book」**。
3. 助理依本 Repository 的資料格式整理內容，先檢查既有檔案，再更新 `data/content.js`。
4. 更新提交到 `main` 後，GitHub Actions 自動重新部署，網站隨之更新。

提醒：GitHub Pages 會在 GitHub 收到提交後自動部署；ChatGPT 不會在背景自動監聽每一段新對話。因此每次整理完新內容，仍需在晝涼專案提出「同步到 Story-book」指示，才能觸發更新。

## 專案結構

```
.
├── index.html
├── assets/
│   ├── app.js
│   └── style.css
├── data/
│   └── content.js
└── .github/
    └── workflows/
        └── pages.yml
```
