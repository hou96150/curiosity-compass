import test from "node:test";
import assert from "node:assert/strict";
import { calculateProgress, createQuest, exportQuestMarkdown } from "../learning-engine.mjs";

test("建立完整的七日學習任務", () => {
  const quest = createQuest({ topic: "  機器學習  ", outcome: "做一個模型", minutes: "30" });
  assert.equal(quest.topic, "機器學習");
  assert.equal(quest.days.length, 7);
  assert.match(quest.days[0].description, /機器學習/);
  assert.match(quest.days[5].description, /做一個模型/);
});

test("拒絕空白內容與不支援的時間", () => {
  assert.throws(() => createQuest({ topic: " ", outcome: "作品", minutes: 30 }));
  assert.throws(() => createQuest({ topic: "主題", outcome: "作品", minutes: 45 }));
});

test("進度以完成天數計算", () => {
  const quest = createQuest({ topic: "主題", outcome: "作品", minutes: 15 });
  quest.days[0].completed = true;
  quest.days[1].completed = true;
  assert.equal(calculateProgress(quest), 29);
  assert.equal(calculateProgress(null), 0);
});

test("匯出內容包含目標、證據與完成狀態", () => {
  const quest = createQuest({ topic: "網頁設計", outcome: "完成首頁", minutes: 60, createdAt: "2026-07-15T00:00:00.000Z" });
  quest.days[0].completed = true;
  quest.days[0].evidence = "https://example.com/work";
  const markdown = exportQuestMarkdown(quest);
  assert.match(markdown, /# 網頁設計｜7 日學習歷程/);
  assert.match(markdown, /完成進度：1 \/ 7/);
  assert.match(markdown, /https:\/\/example.com\/work/);
});
