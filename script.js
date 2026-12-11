const STORAGE_KEY = "nextcode-state-v1";

const CATEGORY_LABELS = {
  web: "เว็บ (HTML/CSS/JS)",
  python: "Python",
  ai: "พื้นฐาน AI",
  roblox: "Roblox Studio"
};

const DIFFICULTY_LABELS = {
  1: "ระดับ 1 — เริ่มต้น (พอดีคำ)",
  2: "ระดับ 2 — กลาง (ต่อยอดทักษะ)",
  3: "ระดับ 3 — ท้าทาย (ขยายขอบเขต)"
};

const DEFAULT_PROFILE = {
  weeklyHours: 20,
  maxDifficulty: 3,
  focusCategory: "balanced",
  priorWork: "เว็บร้านค้าออนไลน์, เว็บข้อความพร้อม QR code, โปรเจกต์ AI agent, เคยลอง Roblox Studio"
};

const ALL_IDEAS = Array.isArray(window.NEXTCODE_IDEAS) ? window.NEXTCODE_IDEAS : [];

const dom = {
  statusSummary: document.getElementById("status-summary"),
  progressFill: document.getElementById("overall-progress-fill"),
  ideaTitle: document.getElementById("idea-title"),
  ideaCategory: document.getElementById("idea-category"),
  ideaDescription: document.getElementById("idea-description"),
  ideaReason: document.getElementById("idea-reason"),
  ideaDifficulty: document.getElementById("idea-difficulty"),
  ideaTime: document.getElementById("idea-time"),
  ideaSkills: document.getElementById("idea-skills"),
  ideaTools: document.getElementById("idea-tools"),
  ideaProblem: document.getElementById("idea-problem"),
  ideaMvp: document.getElementById("idea-mvp"),
  ideaSteps: document.getElementById("idea-steps"),
  ideaFirstStep: document.getElementById("idea-first-step"),
  ideaDoneCriteria: document.getElementById("idea-done-criteria"),
  ideaExtension: document.getElementById("idea-extension"),
  startBtn: document.getElementById("start-btn"),
  completeBtn: document.getElementById("complete-btn"),
  nextBtn: document.getElementById("next-btn"),
  randomBtn: document.getElementById("random-btn"),
  easierBtn: document.getElementById("easier-btn"),
  saveBtn: document.getElementById("save-btn"),
  feedbackBanner: document.getElementById("feedback-banner"),
  activeSlot: document.getElementById("active-project-slot"),
  savedCount: document.getElementById("saved-count"),
  savedList: document.getElementById("saved-list"),
  completedCount: document.getElementById("completed-count"),
  completedList: document.getElementById("completed-list"),
  clearHistoryBtn: document.getElementById("clear-history-btn"),
  confirmDialog: document.getElementById("confirm-clear-dialog"),
  cancelClearBtn: document.getElementById("cancel-clear-btn"),
  confirmClearBtn: document.getElementById("confirm-clear-btn"),
  profileForm: document.getElementById("profile-form"),
  profileHours: document.getElementById("profile-weekly-hours"),
  profileMaxDiff: document.getElementById("profile-max-difficulty"),
  profileFocus: document.getElementById("profile-focus-category"),
  profilePrior: document.getElementById("profile-prior-work"),
  installAppBtn: document.getElementById("install-app-btn"),
  installGuideDialog: document.getElementById("install-guide-dialog"),
  closeInstallDialogBtn: document.getElementById("close-install-dialog-btn")
};

function createInitialState() {
  return {
    profile: { ...DEFAULT_PROFILE },
    activeId: null,
    completedIds: [],
    skippedIds: [],
    savedIds: [],
    currentRecommendationId: null
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createInitialState();
    }
    const parsed = JSON.parse(raw);
    return {
      profile: { ...DEFAULT_PROFILE, ...(parsed.profile || {}) },
      activeId: parsed.activeId || null,
      completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
      skippedIds: Array.isArray(parsed.skippedIds) ? parsed.skippedIds : [],
      savedIds: Array.isArray(parsed.savedIds) ? parsed.savedIds : [],
      currentRecommendationId: parsed.currentRecommendationId || null
    };
  } catch {
    return createInitialState();
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function findIdeaById(ideaId) {
  return ALL_IDEAS.find((idea) => idea.id === ideaId) || null;
}

function getTargetDifficulty(state) {
  const completedCount = state.completedIds.length;
  const maxAllowed = Number(state.profile.maxDifficulty) || 3;
  if (completedCount < 2) {
    return Math.min(1, maxAllowed);
  }
  if (completedCount < 6) {
    return Math.min(2, maxAllowed);
  }
  return maxAllowed;
}

function getRecentCategories(state) {
  return state.completedIds
    .slice(-2)
    .map((id) => findIdeaById(id))
    .filter(Boolean)
    .map((idea) => idea.category);
}

function scoreIdea(idea, state, options) {
  let score = 50;
  const targetDifficulty = getTargetDifficulty(state);
  const diffDelta = Math.abs(idea.difficulty - targetDifficulty);
  score -= diffDelta * 14;

  if (idea.difficulty > Number(state.profile.maxDifficulty)) {
    score -= 35;
  }

  if (options.maxDifficulty && idea.difficulty > options.maxDifficulty) {
    score -= 60;
  }

  if (idea.estimatedHours <= state.profile.weeklyHours) {
    score += 12;
  } else {
    score -= 15;
  }

  const focusCategory = state.profile.focusCategory;
  if (focusCategory !== "balanced" && idea.category === focusCategory) {
    score += 24;
  }

  const recentCategories = getRecentCategories(state);
  const repeatedSameCategory =
    recentCategories.length === 2 &&
    recentCategories[0] === recentCategories[1] &&
    recentCategories[0] === idea.category;

  if (focusCategory === "balanced" && repeatedSameCategory) {
    score -= 22;
  } else if (focusCategory === "balanced" && !recentCategories.includes(idea.category)) {
    score += 10;
  }

  const skipIndex = state.skippedIds.lastIndexOf(idea.id);
  if (skipIndex !== -1) {
    const recency = state.skippedIds.length - skipIndex;
    score -= Math.max(12, 45 - recency * 5);
  }

  if (state.savedIds.includes(idea.id)) {
    score -= 8;
  }

  const priorText = (state.profile.priorWork || "").toLowerCase();
  if (priorText.includes("roblox") && idea.id === "rbx-01") {
    score += 6;
  }

  return score;
}

function selectNextIdea(state, options = {}) {
  if (ALL_IDEAS.length === 0) {
    return null;
  }

  const excludeId = options.excludeId || null;
  const uncompleted = ALL_IDEAS.filter(
    (idea) => !state.completedIds.includes(idea.id) && idea.id !== state.activeId
  );

  const pool = uncompleted.length > 0 ? uncompleted : ALL_IDEAS;
  const filteredPool =
    pool.length > 1 && excludeId ? pool.filter((idea) => idea.id !== excludeId) : pool;

  const ranked = filteredPool
    .map((idea) => ({ idea, score: scoreIdea(idea, state, options) }))
    .sort((first, second) => second.score - first.score);

  return ranked[0] ? ranked[0].idea : null;
}

function selectRandomIdea(state, excludeId = null) {
  if (ALL_IDEAS.length === 0) {
    return null;
  }

  const uncompleted = ALL_IDEAS.filter(
    (idea) => !state.completedIds.includes(idea.id) && idea.id !== state.activeId
  );

  const pool = uncompleted.length > 0 ? uncompleted : ALL_IDEAS;
  const filteredPool =
    pool.length > 1 && excludeId ? pool.filter((idea) => idea.id !== excludeId) : pool;

  const randomIndex = Math.floor(Math.random() * filteredPool.length);
  return filteredPool[randomIndex] || null;
}

function buildReasonText(idea, state, reasonMode = "ranked") {
  if (reasonMode === "random") {
    return `สุ่มจากคลังเพื่อทดสอบฝีมือแบบข้ามแนว (${CATEGORY_LABELS[idea.category] || idea.category}) — ถ้าถูกใจกด 'เริ่มโปรเจกต์นี้' เพื่อลงมือทำได้ทันที`;
  }
  if (reasonMode === "easier") {
    return `ปรับระดับความยากลงเป็น${DIFFICULTY_LABELS[idea.difficulty]} ใช้เวลาประมาณ ${idea.estimatedLabel} เพื่อให้เริ่มลงมือได้ทันที`;
  }

  const completedCount = state.completedIds.length;
  const recentCategories = getRecentCategories(state);

  if (completedCount === 0 && idea.category === "web") {
    return "เหมาะเป็นก้าวแรกจากพื้นฐาน HTML/CSS/JS ที่มีอยู่ เพื่อสร้างชิ้นงานส่วนตัวที่ใช้งานได้จริงทันที";
  }
  if (completedCount > 0 && !recentCategories.includes(idea.category)) {
    return `เปลี่ยนบรรยากาศมาฝึกหมวด${CATEGORY_LABELS[idea.category]} เพื่อขยายทักษะให้รอบด้านโดยไม่ยากเกินระดับ`;
  }
  if (idea.category === "roblox") {
    return "ออกแบบให้เริ่มจากบล็อก Part พื้นฐานและสคริปต์สั้น ๆ จบได้ในไม่กี่วัน แก้ปัญหาที่เคยลองแล้วยังทำไม่จบ";
  }
  return `ตรงกับเวลาฝึก ${state.profile.weeklyHours} ชม./สัปดาห์ และช่วยต่อยอดทักษะใหม่ทีละ 1–2 เรื่องอย่างพอดี`;
}

function renderTags(container, labels) {
  container.textContent = "";
  labels.forEach((label) => {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = label;
    container.appendChild(span);
  });
}

function showFeedback(message) {
  dom.feedbackBanner.textContent = message;
  dom.feedbackBanner.hidden = false;
}

function hideFeedback() {
  dom.feedbackBanner.hidden = true;
}

function renderRecommendation(state, idea, reasonMode = "ranked") {
  if (!idea) {
    dom.ideaTitle.textContent = "คุณทำโปรเจกต์ครบทุกไอเดียในคลังแล้ว!";
    dom.ideaDescription.textContent = "สามารถล้างประวัติเพื่อเริ่มรอบใหม่ หรือต่อยอดจากไอเดียที่บันทึกไว้ได้";
    dom.ideaReason.textContent = "คลัง 32 โปรเจกต์เสร็จสมบูรณ์";
    return;
  }

  dom.ideaTitle.textContent = idea.title;
  dom.ideaCategory.textContent = CATEGORY_LABELS[idea.category] || idea.category;
  dom.ideaDescription.textContent = idea.description;
  dom.ideaReason.textContent = buildReasonText(idea, state, reasonMode);
  dom.ideaDifficulty.textContent = DIFFICULTY_LABELS[idea.difficulty] || `ระดับ ${idea.difficulty}`;
  dom.ideaTime.textContent = idea.estimatedLabel;
  renderTags(dom.ideaSkills, idea.skills);
  renderTags(dom.ideaTools, idea.freeTools);
  dom.ideaProblem.textContent = idea.problem;
  dom.ideaMvp.textContent = idea.mvp;

  dom.ideaSteps.textContent = "";
  idea.steps.forEach((stepText) => {
    const li = document.createElement("li");
    li.textContent = stepText;
    dom.ideaSteps.appendChild(li);
  });

  dom.ideaFirstStep.textContent = idea.firstStep;
  dom.ideaDoneCriteria.textContent = idea.doneCriteria;
  dom.ideaExtension.textContent = idea.nextExtension;
}

function renderSidebar(state) {
  const completedCount = state.completedIds.length;
  const totalCount = ALL_IDEAS.length || 1;
  const percent = Math.round((completedCount / totalCount) * 100);
  dom.progressFill.style.width = `${percent}%`;
  dom.statusSummary.textContent = `เสร็จแล้ว ${completedCount} / ${totalCount} โปรเจกต์ (${percent}%)`;

  const activeIdea = state.activeId ? findIdeaById(state.activeId) : null;
  dom.activeSlot.textContent = "";
  if (!activeIdea) {
    dom.activeSlot.className = "empty-state";
    dom.activeSlot.textContent = "ยังไม่ได้เริ่มโปรเจกต์ใด กด 'เริ่มโปรเจกต์นี้' เพื่อปักหมุดงานปัจจุบัน";
  } else {
    dom.activeSlot.className = "active-box";
    const titleEl = document.createElement("div");
    titleEl.className = "active-box-title";
    titleEl.textContent = activeIdea.title;

    const actionRow = document.createElement("div");
    actionRow.className = "compact-item-actions";

    const viewBtn = document.createElement("button");
    viewBtn.type = "button";
    viewBtn.className = "btn btn-secondary btn-sm";
    viewBtn.textContent = "เปิดดู";
    viewBtn.addEventListener("click", () => {
      appState.currentRecommendationId = activeIdea.id;
      saveState(appState);
      renderRecommendation(appState, activeIdea);
      hideFeedback();
    });

    const finishActiveBtn = document.createElement("button");
    finishActiveBtn.type = "button";
    finishActiveBtn.className = "btn btn-success btn-sm";
    finishActiveBtn.textContent = "เสร็จแล้ว";
    finishActiveBtn.addEventListener("click", () => markProjectCompleted(activeIdea.id));

    actionRow.append(viewBtn, finishActiveBtn);
    dom.activeSlot.append(titleEl, actionRow);
  }

  dom.savedCount.textContent = String(state.savedIds.length);
  dom.savedList.textContent = "";
  if (state.savedIds.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.className = "empty-state";
    emptyLi.textContent = "ยังไม่มีโปรเจกต์ที่บันทึกไว้";
    dom.savedList.appendChild(emptyLi);
  } else {
    state.savedIds.forEach((savedId) => {
      const idea = findIdeaById(savedId);
      if (!idea) {
        return;
      }
      const li = document.createElement("li");
      li.className = "compact-item";
      const labelSpan = document.createElement("span");
      labelSpan.textContent = idea.title;

      const actions = document.createElement("div");
      actions.className = "compact-item-actions";

      const pickBtn = document.createElement("button");
      pickBtn.type = "button";
      pickBtn.className = "btn btn-secondary btn-sm";
      pickBtn.textContent = "เลือก";
      pickBtn.addEventListener("click", () => {
        appState.currentRecommendationId = idea.id;
        saveState(appState);
        renderRecommendation(appState, idea);
        hideFeedback();
      });

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "btn btn-ghost btn-sm";
      removeBtn.textContent = "ลบ";
      removeBtn.addEventListener("click", () => {
        appState.savedIds = appState.savedIds.filter((id) => id !== idea.id);
        saveState(appState);
        renderSidebar(appState);
      });

      actions.append(pickBtn, removeBtn);
      li.append(labelSpan, actions);
      dom.savedList.appendChild(li);
    });
  }

  dom.completedCount.textContent = String(state.completedIds.length);
  dom.completedList.textContent = "";
  if (state.completedIds.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.className = "empty-state";
    emptyLi.textContent = "ยังไม่มีโปรเจกต์ที่ทำเสร็จ";
    dom.completedList.appendChild(emptyLi);
  } else {
    [...state.completedIds].reverse().forEach((doneId) => {
      const idea = findIdeaById(doneId);
      if (!idea) {
        return;
      }
      const li = document.createElement("li");
      li.className = "compact-item";
      li.textContent = `✓ ${idea.title}`;
      dom.completedList.appendChild(li);
    });
  }
}

function syncProfileForm(state) {
  dom.profileHours.value = String(state.profile.weeklyHours);
  dom.profileMaxDiff.value = String(state.profile.maxDifficulty);
  dom.profileFocus.value = state.profile.focusCategory;
  dom.profilePrior.value = state.profile.priorWork;
}

function markProjectCompleted(targetId) {
  if (!targetId) {
    return;
  }
  if (!appState.completedIds.includes(targetId)) {
    appState.completedIds.push(targetId);
  }
  if (appState.activeId === targetId) {
    appState.activeId = null;
  }
  appState.savedIds = appState.savedIds.filter((id) => id !== targetId);

  const nextIdea = selectNextIdea(appState, { excludeId: targetId });
  appState.currentRecommendationId = nextIdea ? nextIdea.id : null;
  saveState(appState);
  renderRecommendation(appState, nextIdea);
  renderSidebar(appState);
  showFeedback("บันทึกว่าทำเสร็จแล้ว! ระบบเลือกโปรเจกต์ถัดไปให้คุณเรียบร้อย");
}

const appState = loadState();

function initApp() {
  let initialIdea = appState.currentRecommendationId
    ? findIdeaById(appState.currentRecommendationId)
    : null;

  if (!initialIdea || appState.completedIds.includes(initialIdea.id)) {
    initialIdea = selectNextIdea(appState);
    appState.currentRecommendationId = initialIdea ? initialIdea.id : null;
    saveState(appState);
  }

  syncProfileForm(appState);
  renderRecommendation(appState, initialIdea);
  renderSidebar(appState);
}

dom.startBtn.addEventListener("click", () => {
  const currentId = appState.currentRecommendationId;
  if (!currentId) {
    return;
  }
  appState.activeId = currentId;
  appState.savedIds = appState.savedIds.filter((id) => id !== currentId);
  saveState(appState);
  renderSidebar(appState);
  showFeedback("ปักหมุดเป็นงานปัจจุบันแล้ว! เริ่มทำตามกล่อง 'เริ่มขั้นแรก' ได้เลย");
});

dom.completeBtn.addEventListener("click", () => {
  markProjectCompleted(appState.currentRecommendationId);
});

dom.nextBtn.addEventListener("click", () => {
  const currentId = appState.currentRecommendationId;
  if (currentId) {
    appState.skippedIds.push(currentId);
  }
  const nextIdea = selectNextIdea(appState, { excludeId: currentId });
  appState.currentRecommendationId = nextIdea ? nextIdea.id : null;
  saveState(appState);
  renderRecommendation(appState, nextIdea);
  hideFeedback();
});

dom.randomBtn.addEventListener("click", () => {
  const currentId = appState.currentRecommendationId;
  const randomIdea = selectRandomIdea(appState, currentId);
  appState.currentRecommendationId = randomIdea ? randomIdea.id : null;
  saveState(appState);
  renderRecommendation(appState, randomIdea, "random");
  showFeedback("สุ่มโปรเจกต์ใหม่ให้แล้ว! ถ้าถูกใจอยากลองทดสอบฝีมือ กด 'เริ่มโปรเจกต์นี้' ได้เลย");
});

dom.easierBtn.addEventListener("click", () => {
  const currentId = appState.currentRecommendationId;
  const currentIdea = currentId ? findIdeaById(currentId) : null;
  if (currentId) {
    appState.skippedIds.push(currentId);
  }
  const targetMax = currentIdea && currentIdea.difficulty > 1 ? currentIdea.difficulty - 1 : 1;
  const easierIdea = selectNextIdea(appState, {
    excludeId: currentId,
    maxDifficulty: targetMax
  });
  appState.currentRecommendationId = easierIdea ? easierIdea.id : null;
  saveState(appState);
  renderRecommendation(appState, easierIdea, "easier");
  hideFeedback();
});

dom.saveBtn.addEventListener("click", () => {
  const currentId = appState.currentRecommendationId;
  if (!currentId) {
    return;
  }
  if (!appState.savedIds.includes(currentId)) {
    appState.savedIds.push(currentId);
  }
  const nextIdea = selectNextIdea(appState, { excludeId: currentId });
  appState.currentRecommendationId = nextIdea ? nextIdea.id : null;
  saveState(appState);
  renderRecommendation(appState, nextIdea);
  renderSidebar(appState);
  showFeedback("บันทึกโปรเจกต์ไว้ทำภายหลังแล้ว และเสนอไอเดียถัดไปให้แทน");
});

dom.profileForm.addEventListener("submit", (event) => {
  event.preventDefault();
  appState.profile = {
    weeklyHours: Math.max(2, Number(dom.profileHours.value) || 20),
    maxDifficulty: Number(dom.profileMaxDiff.value) || 3,
    focusCategory: dom.profileFocus.value,
    priorWork: dom.profilePrior.value.trim()
  };
  const nextIdea = selectNextIdea(appState);
  appState.currentRecommendationId = nextIdea ? nextIdea.id : null;
  saveState(appState);
  renderRecommendation(appState, nextIdea);
  showFeedback("บันทึกโปรไฟล์ทักษะและปรับคำแนะนำใหม่แล้ว");
});

dom.clearHistoryBtn.addEventListener("click", () => {
  dom.confirmDialog.showModal();
});

dom.cancelClearBtn.addEventListener("click", () => {
  dom.confirmDialog.close();
});

dom.confirmClearBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  const freshState = createInitialState();
  Object.assign(appState, freshState);
  const firstIdea = selectNextIdea(appState);
  appState.currentRecommendationId = firstIdea ? firstIdea.id : null;
  saveState(appState);
  syncProfileForm(appState);
  renderRecommendation(appState, firstIdea);
  renderSidebar(appState);
  dom.confirmDialog.close();
  showFeedback("ล้างประวัติทั้งหมดเรียบร้อยแล้ว");
});

let deferredInstallPrompt = null;

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  if (dom.installAppBtn) {
    dom.installAppBtn.textContent = "ติดตั้งลงมือถือ";
  }
});

if (dom.installAppBtn) {
  dom.installAppBtn.addEventListener("click", async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      if (choice && choice.outcome === "accepted") {
        showFeedback("กำลังติดตั้ง NextCode ลงหน้าจอหลักของคุณ!");
      }
      return;
    }
    if (dom.installGuideDialog) {
      dom.installGuideDialog.showModal();
    }
  });
}

if (dom.closeInstallDialogBtn && dom.installGuideDialog) {
  dom.closeInstallDialogBtn.addEventListener("click", () => {
    dom.installGuideDialog.close();
  });
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

initApp();
