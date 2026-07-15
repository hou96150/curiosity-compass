# 好奇羅盤 Curiosity Compass

[![Tests](https://img.shields.io/badge/tests-4%20passed-dbff69?style=flat-square&labelColor=10221b)](https://github.com/hou96150/curiosity-compass/actions)
[![License: MIT](https://img.shields.io/badge/license-MIT-dbff69?style=flat-square&labelColor=10221b)](LICENSE)
[![Live Demo](https://img.shields.io/badge/live-GitHub%20Pages-dbff69?style=flat-square&labelColor=10221b)](https://hou96150.github.io/curiosity-compass/)

> 別只收藏知識。做出一個證明。

好奇羅盤是一個免登入、可離線使用的 7 日學習任務產生器。輸入想學的主題與期望成果，它會把模糊的「我想學」拆成每天做得完的任務；使用者可以留下作品證據與一句話反思，最後匯出成 Markdown 學習歷程。

![好奇羅盤桌面版畫面](docs/preview.png)

## 為什麼做這個作品？

學習最常見的問題不是沒有資料，而是收藏了很多資料，卻沒有真正產出。好奇羅盤把學習設計成一條短而完整的路徑：

1. 定位不知道的地方。
2. 建立基本知識骨架。
3. 用白話重新解釋。
4. 動手做最小實驗。
5. 刻意尋找錯誤。
6. 完成可分享成果。
7. 回顧並把方法帶到下一個問題。

每一天都要求一個「看得見的證據」，就像健身不能只看教學影片，還是要真的完成一組動作。

## 功能

- 依主題、成果及每日時間產生 7 日任務。
- 每日記錄作品證據與反思，自動儲存於瀏覽器。
- 完成進度即時更新，重新開啟頁面仍保留資料。
- 一鍵匯出 Markdown，方便放入 GitHub 或學習檔案。
- 支援桌機與手機，包含鍵盤操作與減少動態效果偏好。
- 純前端、零追蹤、零帳號、零後端成本。

## 技術與設計決策

| 面向 | 做法 | 原因 |
|---|---|---|
| 架構 | Vanilla HTML、CSS、JavaScript | 讓核心邏輯透明，不用框架掩蓋基本功。 |
| 資料 | `localStorage` | 個人學習紀錄不需上傳伺服器，隱私與使用成本較低。 |
| 邏輯 | 獨立 `learning-engine.mjs` | 將任務產生、進度與匯出功能和畫面分開，便於測試。 |
| 測試 | Node.js 內建測試工具 | 不增加套件，仍能驗證輸入、進度與 Markdown 匯出。 |
| 視覺 | 響應式 CSS、自訂設計系統 | 練習資訊層級、色彩、版面與行動裝置適配。 |

## 在本機執行

不需要安裝依賴。使用任一靜態伺服器即可：

```powershell
python -m http.server 8000
```

接著開啟 `http://localhost:8000`。

執行測試：

```powershell
npm.cmd test
```

## 驗證結果

- `node --check app.js`：通過。
- `node --check learning-engine.mjs`：通過。
- `npm.cmd test`：4 / 4 通過。
- 真實瀏覽器流程：建立任務、填寫紀錄、完成任務及重新載入保存，皆通過。
- 響應式檢查：`390 px` 手機版無水平溢位。

完整開發紀錄請見 [PROJECT_LOG.md](PROJECT_LOG.md)。

## English Summary

Curiosity Compass is a privacy-friendly, dependency-free web app that turns a learning topic into a seven-day quest. Each day asks the learner to create visible evidence, record a short reflection, and gradually build a shareable outcome. Progress is stored locally and the complete learning journey can be exported as Markdown.

Built with semantic HTML, responsive CSS, vanilla JavaScript, local storage, and Node's built-in test runner.

## 授權

[MIT License](LICENSE) © 2026 侯旭昇
