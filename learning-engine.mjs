const PHASES = [
  {
    phase: "定位問題",
    title: "畫出你的未知地圖",
    description: (topic) => `先別急著找答案。寫下你對「${topic}」已經知道的 3 件事，以及最困惑的 3 個問題。`,
    deliverable: "一張「已知／未知」雙欄筆記",
  },
  {
    phase: "建立骨架",
    title: "用三個來源拼出全貌",
    description: (topic) => `找 3 種不同形式的資料理解「${topic}」：一篇入門文章、一支影片，以及一份第一手資料或案例。`,
    deliverable: "3 個來源＋每個來源的一句重點",
  },
  {
    phase: "白話重述",
    title: "講給十二歲的自己聽",
    description: (topic) => `不用專有名詞，以生活中的比喻解釋「${topic}」。卡住的地方，就是明天要實驗的線索。`,
    deliverable: "一段 150 字內的白話解釋",
  },
  {
    phase: "動手驗證",
    title: "做一個最小實驗",
    description: () => "把目前的理解變成可以操作、比較或觀察的小實驗。重點不是做大，而是讓一個假設接受現實檢驗。",
    deliverable: "實驗截圖、程式、表格或操作紀錄",
  },
  {
    phase: "刻意找錯",
    title: "挑戰自己的理解",
    description: () => "列出目前成果可能失效的 2 種情況，實際測試其中一種，並記下結果和原本預期有何不同。",
    deliverable: "一個失敗案例＋修正方式",
  },
  {
    phase: "整合輸出",
    title: "完成可分享的成果",
    description: (_topic, outcome) => `把前五天的發現整合成「${outcome}」。先完成能被看懂的版本，再處理裝飾。`,
    deliverable: "成果連結、檔案或完整截圖",
  },
  {
    phase: "回顧遷移",
    title: "寫下下一次會更好的方法",
    description: (topic) => `回看七天紀錄：你對「${topic}」改變最大的想法是什麼？這套方法還能用在哪個新問題？`,
    deliverable: "三點回顧＋一個下一步行動",
  },
];

export function createQuest({ topic, outcome, minutes = 30, createdAt = new Date().toISOString() }) {
  const cleanTopic = normalizeText(topic);
  const cleanOutcome = normalizeText(outcome);
  const time = Number(minutes);

  if (!cleanTopic || !cleanOutcome) throw new Error("主題與成果不可留白");
  if (![15, 30, 60].includes(time)) throw new Error("時間必須是 15、30 或 60 分鐘");

  return {
    topic: cleanTopic,
    outcome: cleanOutcome,
    minutes: time,
    createdAt,
    days: PHASES.map((item, index) => ({
      day: index + 1,
      phase: item.phase,
      title: item.title,
      description: item.description(cleanTopic, cleanOutcome),
      deliverable: item.deliverable,
      evidence: "",
      reflection: "",
      completed: false,
    })),
  };
}

export function calculateProgress(quest) {
  if (!quest?.days?.length) return 0;
  return Math.round((quest.days.filter((day) => day.completed).length / quest.days.length) * 100);
}

export function exportQuestMarkdown(quest) {
  if (!quest?.days?.length) throw new Error("沒有可匯出的學習任務");
  const date = new Date(quest.createdAt).toLocaleDateString("zh-TW");
  const completed = quest.days.filter((day) => day.completed).length;
  const sections = quest.days.map((day) => `## Day ${day.day}｜${day.phase}：${day.title}

- 任務：${day.description}
- 今天的產出：${day.deliverable}
- 狀態：${day.completed ? "已完成" : "進行中"}
- 證據／作品：${day.evidence || "尚未填寫"}
- 一句話反思：${day.reflection || "尚未填寫"}`);

  return `# ${quest.topic}｜7 日學習歷程

> 目標成果：${quest.outcome}  
> 每日投入：${quest.minutes} 分鐘  
> 開始日期：${date}  
> 完成進度：${completed} / ${quest.days.length}

${sections.join("\n\n")}

---

由 [好奇羅盤 Curiosity Compass](https://github.com/hou96150/curiosity-compass) 產生。`;
}

export function normalizeText(value) {
  return String(value ?? "").trim().replace(/\s+/g, " ");
}
