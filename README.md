# 好奇羅盤 Curiosity Compass

[![Tests](https://img.shields.io/badge/tests-4%20passed-dbff69?style=flat-square&labelColor=10221b)](https://github.com/hou96150/curiosity-compass/actions)
[![License: MIT](https://img.shields.io/badge/license-MIT-dbff69?style=flat-square&labelColor=10221b)](LICENSE)
[![Live Demo](https://img.shields.io/badge/live-GitHub%20Pages-dbff69?style=flat-square&labelColor=10221b)](https://hou96150.github.io/curiosity-compass/)

[繁體中文](#繁體中文)｜[English](#english-version)

![好奇羅盤桌面版畫面／Curiosity Compass desktop preview](docs/preview.png)

---

## 繁體中文

> 別只收藏知識。做出一個證明。

好奇羅盤是一個免登入、可離線使用的 7 日學習任務產生器。輸入想學的主題與期望成果，它會把模糊的「我想學」拆成每天做得完的任務。使用者可以留下作品證據與一句話反思，最後匯出成 Markdown 學習歷程。

### 為什麼做這個作品？

學習最常見的問題不是沒有資料，而是收藏了很多資料，卻沒有真正產出。好奇羅盤把學習設計成一條短而完整的路徑：

1. 定位不知道的地方。
2. 建立基本知識骨架。
3. 用白話重新解釋。
4. 動手做最小實驗。
5. 刻意尋找錯誤。
6. 完成可分享成果。
7. 回顧並把方法帶到下一個問題。

每一天都要求一個「看得見的證據」，就像健身不能只看教學影片，還是要真的完成一組動作。

### 功能

- 依主題、成果及每日時間產生 7 日任務。
- 每日記錄作品證據與反思，自動儲存於瀏覽器。
- 完成進度即時更新，重新開啟頁面仍保留資料。
- 一鍵匯出 Markdown，方便放入 GitHub 或學習檔案。
- 支援桌機與手機，包含鍵盤操作與減少動態效果偏好。
- 純前端、零追蹤、零帳號、零後端成本。

### 技術與設計決策

| 面向 | 做法 | 原因 |
|---|---|---|
| 架構 | Vanilla HTML、CSS、JavaScript | 讓核心邏輯透明，不用框架掩蓋基本功。 |
| 資料 | `localStorage` | 個人學習紀錄不需上傳伺服器，隱私與使用成本較低。 |
| 邏輯 | 獨立 `learning-engine.mjs` | 將任務產生、進度與匯出功能和畫面分開，便於測試。 |
| 測試 | Node.js 內建測試工具 | 不增加套件，仍能驗證輸入、進度與 Markdown 匯出。 |
| 視覺 | 響應式 CSS、自訂設計系統 | 練習資訊層級、色彩、版面與行動裝置適配。 |

### 在本機執行

不需要安裝依賴。使用任一靜態伺服器即可：

```powershell
python -m http.server 8000
```

接著開啟 `http://localhost:8000`。

執行測試：

```powershell
npm.cmd test
```

### 驗證結果

- `node --check app.js`：通過。
- `node --check learning-engine.mjs`：通過。
- `npm.cmd test`：4 / 4 通過。
- 真實瀏覽器流程：建立任務、填寫紀錄、完成任務及重新載入保存，皆通過。
- 響應式檢查：`390 px` 手機版無水平溢位。

完整開發紀錄請見 [PROJECT_LOG.md](PROJECT_LOG.md)。

### 授權

[MIT License](LICENSE) © 2026 侯旭昇

---

## English Version

> Don't just collect knowledge. Make something that proves what you learned.

Curiosity Compass is a login-free, offline-friendly seven-day learning quest generator. Enter a topic and a desired outcome, and it turns a vague “I want to learn this” into manageable daily missions. Learners can record evidence and a short reflection each day, then export the complete journey as Markdown.

### Why This Project?

The most common learning problem is not a lack of information. It is collecting plenty of resources without producing anything. Curiosity Compass turns learning into a short but complete path:

1. Identify what you do not know.
2. Build a basic knowledge framework.
3. Explain the idea in plain language.
4. Run a minimal hands-on experiment.
5. Deliberately look for mistakes.
6. Complete a shareable outcome.
7. Reflect and transfer the method to a new problem.

Every day requires a piece of visible evidence. Learning is like exercise: watching tutorials is not the same as completing the workout yourself.

### Features

- Generate a seven-day quest from a topic, desired outcome, and daily time budget.
- Record evidence and reflections with automatic browser storage.
- Update progress instantly and restore data after reopening the page.
- Export the complete learning journey as Markdown with one click.
- Support desktop and mobile layouts, keyboard navigation, and reduced-motion preferences.
- Use a frontend-only architecture with no tracking, account, or backend cost.

### Technical and Design Decisions

| Area | Approach | Reason |
|---|---|---|
| Architecture | Vanilla HTML, CSS, and JavaScript | Keeps the core logic visible and demonstrates web fundamentals without hiding them behind a framework. |
| Data | `localStorage` | Personal learning records stay on the device, reducing privacy concerns and operating costs. |
| Logic | Separate `learning-engine.mjs` module | Keeps quest generation, progress calculation, and export logic independent from the interface and easy to test. |
| Testing | Node.js built-in test runner | Verifies input handling, progress, and Markdown export without adding dependencies. |
| Visual design | Responsive CSS and a custom design system | Demonstrates information hierarchy, color, layout, and mobile adaptation. |

### Run Locally

No dependencies are required. Start any static file server:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

Run the tests:

```powershell
npm.cmd test
```

### Verification Results

- `node --check app.js`: passed.
- `node --check learning-engine.mjs`: passed.
- `npm.cmd test`: 4 / 4 passed.
- Real-browser flow: quest creation, record entry, completion, and persistence after reloading all passed.
- Responsive check: no horizontal overflow at a `390 px` mobile width.

See [PROJECT_LOG.md](PROJECT_LOG.md) for the complete development record.

### License

[MIT License](LICENSE) © 2026 侯旭昇
