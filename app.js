import { calculateProgress, createQuest, exportQuestMarkdown } from "./learning-engine.mjs";

const STORAGE_KEY = "curiosity-compass-quest-v1";
const sample = {
  topic: "AI 如何辨識圖片",
  outcome: "做一張能向同學解釋原理的資訊圖",
  minutes: 30,
};

const elements = {
  setupView: document.querySelector("#setupView"),
  workspaceView: document.querySelector("#workspaceView"),
  questForm: document.querySelector("#questForm"),
  sampleButton: document.querySelector("#sampleButton"),
  newQuestButton: document.querySelector("#newQuestButton"),
  questTitle: document.querySelector("#questTitle"),
  questOutcome: document.querySelector("#questOutcome"),
  progressDial: document.querySelector("#progressDial"),
  progressNumber: document.querySelector("#progressNumber"),
  dayList: document.querySelector("#dayList"),
  dayLabel: document.querySelector("#dayLabel"),
  timeLabel: document.querySelector("#timeLabel"),
  phaseLabel: document.querySelector("#phaseLabel"),
  missionTitle: document.querySelector("#missionTitle"),
  missionDescription: document.querySelector("#missionDescription"),
  deliverableText: document.querySelector("#deliverableText"),
  evidence: document.querySelector("#evidence"),
  reflection: document.querySelector("#reflection"),
  completeButton: document.querySelector("#completeButton"),
  logForm: document.querySelector("#logForm"),
  saveStatus: document.querySelector("#saveStatus"),
  exportButton: document.querySelector("#exportButton"),
  resetDialog: document.querySelector("#resetDialog"),
  confirmReset: document.querySelector("#confirmReset"),
};

let quest = loadQuest();
let activeDay = 0;

if (quest) showWorkspace();

elements.questForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  quest = createQuest(Object.fromEntries(data));
  saveQuest();
  showWorkspace();
});

elements.sampleButton.addEventListener("click", () => {
  quest = createQuest(sample);
  quest.days[0].evidence = "完成一張「像素、特徵、分類」的概念草圖。";
  quest.days[0].reflection = "我原本以為模型直接看見物體，後來發現它處理的是數字化的像素與特徵。";
  quest.days[0].completed = true;
  saveQuest();
  showWorkspace();
});

elements.dayList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-day]");
  if (!button) return;
  persistInputs();
  activeDay = Number(button.dataset.day);
  render();
});

elements.logForm.addEventListener("submit", (event) => {
  event.preventDefault();
  persistInputs();
  quest.days[activeDay].completed = !quest.days[activeDay].completed;
  saveQuest("已儲存");
  render();
});

for (const input of [elements.evidence, elements.reflection]) {
  input.addEventListener("input", () => {
    persistInputs();
    saveQuest("自動儲存");
  });
}

elements.exportButton.addEventListener("click", () => {
  persistInputs();
  saveQuest();
  const blob = new Blob([exportQuestMarkdown(quest)], { type: "text/markdown;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${safeFilename(quest.topic)}-學習歷程.md`;
  link.click();
  URL.revokeObjectURL(link.href);
});

elements.newQuestButton.addEventListener("click", () => elements.resetDialog.showModal());
elements.confirmReset.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  quest = null;
  activeDay = 0;
  elements.workspaceView.classList.add("hidden");
  elements.setupView.classList.remove("hidden");
  elements.newQuestButton.classList.add("hidden");
  elements.questForm.reset();
});

function showWorkspace() {
  elements.setupView.classList.add("hidden");
  elements.workspaceView.classList.remove("hidden");
  elements.newQuestButton.classList.remove("hidden");
  activeDay = Math.max(0, quest.days.findIndex((day) => !day.completed));
  render();
}

function render() {
  const day = quest.days[activeDay];
  const progress = calculateProgress(quest);
  elements.questTitle.textContent = quest.topic;
  elements.questOutcome.textContent = `目標成果：${quest.outcome}`;
  elements.progressDial.style.setProperty("--progress", progress);
  elements.progressNumber.textContent = `${progress}%`;

  elements.dayList.innerHTML = quest.days.map((item, index) => `
    <button type="button" data-day="${index}" class="${index === activeDay ? "active" : ""} ${item.completed ? "done" : ""}" aria-current="${index === activeDay ? "step" : "false"}">
      <span class="day-number">${item.completed ? "✓" : String(item.day).padStart(2, "0")}</span>
      <span><small>DAY ${item.day}</small><strong>${escapeHtml(item.phase)}</strong></span>
      <span class="day-arrow" aria-hidden="true">→</span>
    </button>`).join("");

  elements.dayLabel.textContent = `DAY ${day.day} / 7`;
  elements.timeLabel.textContent = `約 ${quest.minutes} 分鐘`;
  elements.phaseLabel.textContent = day.phase;
  elements.missionTitle.textContent = day.title;
  elements.missionDescription.textContent = day.description;
  elements.deliverableText.textContent = day.deliverable;
  elements.evidence.value = day.evidence;
  elements.reflection.value = day.reflection;
  elements.completeButton.textContent = day.completed ? "設為未完成" : "標記完成";
  elements.completeButton.classList.toggle("is-complete", day.completed);
}

function persistInputs() {
  if (!quest) return;
  quest.days[activeDay].evidence = elements.evidence.value.trim();
  quest.days[activeDay].reflection = elements.reflection.value.trim();
}

function saveQuest(message = "") {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(quest));
  if (!message) return;
  elements.saveStatus.textContent = message;
  window.clearTimeout(saveQuest.timer);
  saveQuest.timer = window.setTimeout(() => { elements.saveStatus.textContent = ""; }, 1400);
}

function loadQuest() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved?.days?.length === 7 ? saved : null;
  } catch {
    return null;
  }
}

function safeFilename(value) {
  return value.replace(/[<>:"/\\|?*]+/g, "-").slice(0, 40);
}

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char]);
}
