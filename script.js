const STORAGE_KEY = "nextcode-state-v2";

const CATEGORY_LABELS = {
  web: "เว็บ (HTML/CSS/JS)",
  python: "Python",
  ai: "พื้นฐาน AI",
  roblox: "Roblox Studio"
};

const DEFAULT_PROFILE = {
  weeklyHours: 20,
  focusCategory: "balanced",
  priorWork: "เว็บร้านค้าออนไลน์, เว็บข้อความรักพร้อม QR code, โปรเจกต์ AI agent, เคยลอง Roblox Studio"
};

const ALL_IDEAS = Array.isArray(window.NEXTCODE_IDEAS) ? window.NEXTCODE_IDEAS : [];

const dom = {
  starCanvas: document.getElementById("starfield-canvas"),
  cursorGlow: document.getElementById("cursor-glow"),
  musicToggleBtn: document.getElementById("music-toggle-btn"),
  installAppBtn: document.getElementById("install-app-btn"),
  statusSummary: document.getElementById("status-summary"),
  progressFill: document.getElementById("overall-progress-fill"),
  tabDiscover: document.getElementById("tab-discover"),
  tabHistory: document.getElementById("tab-history"),
  myProjectsBadge: document.getElementById("my-projects-badge"),
  panelDiscover: document.getElementById("panel-discover"),
  panelHistory: document.getElementById("panel-history"),
  ideaTitle: document.getElementById("idea-title"),
  ideaCategory: document.getElementById("idea-category"),
  ideaDescription: document.getElementById("idea-description"),
  ideaReason: document.getElementById("idea-reason"),
  ideaTime: document.getElementById("idea-time"),
  ideaSkills: document.getElementById("idea-skills"),
  ideaTools: document.getElementById("idea-tools"),
  ideaProblem: document.getElementById("idea-problem"),
  ideaMvp: document.getElementById("idea-mvp"),
  ideaDoneCriteria: document.getElementById("idea-done-criteria"),
  ideaExtension: document.getElementById("idea-extension"),
  startBtn: document.getElementById("start-btn"),
  completeBtn: document.getElementById("complete-btn"),
  randomBtn: document.getElementById("random-btn"),
  nextBtn: document.getElementById("next-btn"),
  saveBtn: document.getElementById("save-btn"),
  feedbackBanner: document.getElementById("feedback-banner"),
  startedCount: document.getElementById("started-count"),
  startedList: document.getElementById("started-list"),
  savedCount: document.getElementById("saved-count"),
  savedList: document.getElementById("saved-list"),
  completedCount: document.getElementById("completed-count"),
  completedList: document.getElementById("completed-list"),
  clearHistoryBtn: document.getElementById("clear-history-btn"),
  confirmDialog: document.getElementById("confirm-clear-dialog"),
  cancelClearBtn: document.getElementById("cancel-clear-btn"),
  confirmClearBtn: document.getElementById("confirm-clear-btn"),
  welcomeDialog: document.getElementById("welcome-disclaimer-dialog"),
  acceptDisclaimerBtn: document.getElementById("accept-disclaimer-btn"),
  profileForm: document.getElementById("profile-form"),
  profileHours: document.getElementById("profile-weekly-hours"),
  profileFocus: document.getElementById("profile-focus-category"),
  profilePrior: document.getElementById("profile-prior-work")
};

function createInitialState() {
  return {
    profile: { ...DEFAULT_PROFILE },
    startedIds: [],
    completedIds: [],
    skippedIds: [],
    savedIds: [],
    seenIds: [],
    currentRecommendationId: null,
    musicMuted: false
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("nextcode-state-v1");
    if (!raw) {
      return createInitialState();
    }
    const parsed = JSON.parse(raw);
    const startedIds = Array.isArray(parsed.startedIds) ? [...parsed.startedIds] : [];
    if (parsed.activeId && !startedIds.includes(parsed.activeId)) {
      startedIds.push(parsed.activeId);
    }
    return {
      profile: { ...DEFAULT_PROFILE, ...(parsed.profile || {}) },
      startedIds,
      completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
      skippedIds: Array.isArray(parsed.skippedIds) ? parsed.skippedIds : [],
      savedIds: Array.isArray(parsed.savedIds) ? parsed.savedIds : [],
      seenIds: Array.isArray(parsed.seenIds) ? parsed.seenIds : [],
      currentRecommendationId: parsed.currentRecommendationId || null,
      musicMuted: Boolean(parsed.musicMuted)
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
  if (completedCount < 3) {
    return 1;
  }
  if (completedCount < 8) {
    return 2;
  }
  return 3;
}

function getRecentCategories(state) {
  return state.completedIds
    .slice(-2)
    .map((id) => findIdeaById(id))
    .filter(Boolean)
    .map((idea) => idea.category);
}

function scoreIdea(idea, state) {
  let score = 50;
  const targetDifficulty = getTargetDifficulty(state);
  score -= Math.abs(idea.difficulty - targetDifficulty) * 14;

  if (idea.estimatedHours <= state.profile.weeklyHours) {
    score += 12;
  } else {
    score -= 14;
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

  if (state.seenIds.includes(idea.id)) {
    score -= 18;
  }

  return score;
}

function getFreshPool(state, excludeId) {
  const activeSet = new Set([...state.completedIds, ...state.startedIds]);
  const unpicked = ALL_IDEAS.filter((idea) => !activeSet.has(idea.id));
  const basePool = unpicked.length > 0 ? unpicked : ALL_IDEAS;
  const unseen = basePool.filter((idea) => !state.seenIds.includes(idea.id) && idea.id !== excludeId);

  if (unseen.length > 0) {
    return unseen;
  }

  state.seenIds = excludeId ? [excludeId] : [];
  const resetPool = basePool.filter((idea) => idea.id !== excludeId);
  return resetPool.length > 0 ? resetPool : basePool;
}

function selectRandomUniqueIdea(state, excludeId = null) {
  if (ALL_IDEAS.length === 0) {
    return null;
  }
  const pool = getFreshPool(state, excludeId);
  const randomIndex = Math.floor(Math.random() * pool.length);
  const chosen = pool[randomIndex] || null;
  if (chosen && !state.seenIds.includes(chosen.id)) {
    state.seenIds.push(chosen.id);
  }
  return chosen;
}

function selectRankedIdea(state, excludeId = null) {
  if (ALL_IDEAS.length === 0) {
    return null;
  }
  const pool = getFreshPool(state, excludeId);
  const ranked = pool
    .map((idea) => ({ idea, score: scoreIdea(idea, state) }))
    .sort((first, second) => second.score - first.score);

  const chosen = ranked[0] ? ranked[0].idea : null;
  if (chosen && !state.seenIds.includes(chosen.id)) {
    state.seenIds.push(chosen.id);
  }
  return chosen;
}

function buildReasonText(idea, state, reasonMode = "random") {
  if (reasonMode === "history") {
    return "เปิดดูโปรเจกต์ที่อยู่ในรายการของคุณ — สามารถศึกษาต่อยอดและอัปเดตสถานะได้ทันที";
  }
  if (reasonMode === "ranked") {
    return `ระบบคัดเลือกให้เหมาะกับพื้นฐานและเวลาฝึก ${state.profile.weeklyHours} ชม./สัปดาห์ โดยไม่ซ้ำกับโปรเจกต์ที่ผ่านมา`;
  }
  return `สุ่มมาให้ใหม่แบบไม่ซ้ำรอบเดิมในหมวด${CATEGORY_LABELS[idea.category] || idea.category} — นำโจทย์นี้ไปค้นคว้าและต่อยอดด้วยตัวเองได้เลย`;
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

function switchTab(target) {
  const showDiscover = target === "discover";
  dom.tabDiscover.classList.toggle("is-active", showDiscover);
  dom.tabDiscover.setAttribute("aria-selected", String(showDiscover));
  dom.panelDiscover.hidden = !showDiscover;

  dom.tabHistory.classList.toggle("is-active", !showDiscover);
  dom.tabHistory.setAttribute("aria-selected", String(!showDiscover));
  dom.panelHistory.hidden = showDiscover;
}

function renderRecommendation(state, idea, reasonMode = "random") {
  if (!idea) {
    dom.ideaTitle.textContent = "คุณสำรวจไอเดียครบทุกโปรเจกต์แล้ว!";
    dom.ideaDescription.textContent = "สามารถกดสุ่มรอบใหม่หรือดูโปรเจกต์ที่เก็บไว้ในแท็บ 'โปรเจกต์ของฉัน' ได้";
    dom.ideaReason.textContent = "ครบทุกไอเดียในคลัง";
    return;
  }

  dom.ideaTitle.textContent = idea.title;
  dom.ideaCategory.textContent = CATEGORY_LABELS[idea.category] || idea.category;
  dom.ideaDescription.textContent = idea.description;
  dom.ideaReason.textContent = buildReasonText(idea, state, reasonMode);
  dom.ideaTime.textContent = idea.estimatedLabel;
  renderTags(dom.ideaSkills, idea.skills);
  renderTags(dom.ideaTools, idea.freeTools);
  dom.ideaProblem.textContent = idea.problem;
  dom.ideaMvp.textContent = idea.mvp;
  dom.ideaDoneCriteria.textContent = idea.doneCriteria;
  dom.ideaExtension.textContent = idea.nextExtension;
}

function createProjectListItem(idea, actionButtons) {
  const li = document.createElement("li");
  li.className = "compact-item";

  const titleSpan = document.createElement("span");
  titleSpan.textContent = idea.title;

  const actionsDiv = document.createElement("div");
  actionsDiv.className = "compact-item-actions";
  actionButtons.forEach((btn) => actionsDiv.appendChild(btn));

  li.append(titleSpan, actionsDiv);
  return li;
}

function makeSmallButton(label, className, onClick) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = `btn btn-sm ${className}`;
  btn.textContent = label;
  btn.addEventListener("click", onClick);
  return btn;
}

function renderHistory(state) {
  const completedCount = state.completedIds.length;
  const totalCount = ALL_IDEAS.length || 1;
  const percent = Math.round((completedCount / totalCount) * 100);
  dom.progressFill.style.width = `${percent}%`;
  dom.statusSummary.textContent = `เสร็จแล้ว ${completedCount} / ${totalCount} โปรเจกต์`;

  const myTotal = state.startedIds.length + state.savedIds.length + state.completedIds.length;
  dom.myProjectsBadge.textContent = String(myTotal);

  dom.startedCount.textContent = String(state.startedIds.length);
  dom.startedList.textContent = "";
  if (state.startedIds.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.className = "empty-state";
    emptyLi.textContent = "ยังไม่มีโปรเจกต์ที่เริ่มทำ";
    dom.startedList.appendChild(emptyLi);
  } else {
    [...state.startedIds].reverse().forEach((startedId) => {
      const idea = findIdeaById(startedId);
      if (!idea) {
        return;
      }
      const openBtn = makeSmallButton("เปิดดู", "btn-secondary", () => {
        appState.currentRecommendationId = idea.id;
        saveState(appState);
        renderRecommendation(appState, idea, "history");
        hideFeedback();
        switchTab("discover");
      });
      const doneBtn = makeSmallButton("เสร็จแล้ว", "btn-success", () => {
        markProjectCompleted(idea.id);
      });
      dom.startedList.appendChild(createProjectListItem(idea, [openBtn, doneBtn]));
    });
  }

  dom.savedCount.textContent = String(state.savedIds.length);
  dom.savedList.textContent = "";
  if (state.savedIds.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.className = "empty-state";
    emptyLi.textContent = "ยังไม่มีโปรเจกต์ที่สนใจบันทึกไว้";
    dom.savedList.appendChild(emptyLi);
  } else {
    [...state.savedIds].reverse().forEach((savedId) => {
      const idea = findIdeaById(savedId);
      if (!idea) {
        return;
      }
      const openBtn = makeSmallButton("เปิดดู", "btn-secondary", () => {
        appState.currentRecommendationId = idea.id;
        saveState(appState);
        renderRecommendation(appState, idea, "history");
        hideFeedback();
        switchTab("discover");
      });
      const removeBtn = makeSmallButton("ลบ", "btn-ghost", () => {
        appState.savedIds = appState.savedIds.filter((id) => id !== idea.id);
        saveState(appState);
        renderHistory(appState);
      });
      dom.savedList.appendChild(createProjectListItem(idea, [openBtn, removeBtn]));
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
      const openBtn = makeSmallButton("ดูซ้ำ", "btn-ghost", () => {
        appState.currentRecommendationId = idea.id;
        saveState(appState);
        renderRecommendation(appState, idea, "history");
        hideFeedback();
        switchTab("discover");
      });
      dom.completedList.appendChild(createProjectListItem(idea, [openBtn]));
    });
  }
}

function syncProfileForm(state) {
  dom.profileHours.value = String(state.profile.weeklyHours);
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
  appState.startedIds = appState.startedIds.filter((id) => id !== targetId);
  appState.savedIds = appState.savedIds.filter((id) => id !== targetId);

  const nextIdea = selectRankedIdea(appState, targetId);
  appState.currentRecommendationId = nextIdea ? nextIdea.id : null;
  saveState(appState);
  renderRecommendation(appState, nextIdea, "ranked");
  renderHistory(appState);
  showFeedback("บันทึกว่าทำเสร็จแล้ว! ระบบจัดโปรเจกต์ถัดไปให้คุณเรียบร้อย");
}

/* ==================== SHOOTING STARS BACKGROUND ==================== */
function initStarfield() {
  const canvas = dom.starCanvas;
  if (!canvas) {
    return;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return;
  }

  let width = 0;
  let height = 0;
  let stars = [];
  let shootingStars = [];

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    const count = Math.min(110, Math.floor((width * height) / 14000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.4 + 0.4,
      alpha: Math.random() * 0.6 + 0.25,
      twinkleSpeed: Math.random() * 0.015 + 0.005
    }));
  }

  function spawnShootingStar() {
    shootingStars.push({
      x: Math.random() * width * 0.85 + width * 0.1,
      y: Math.random() * height * 0.35,
      vx: -(Math.random() * 4 + 5),
      vy: Math.random() * 2.5 + 2.5,
      length: Math.random() * 90 + 70,
      life: 1
    });
  }

  function tick() {
    ctx.clearRect(0, 0, width, height);

    for (const star of stars) {
      star.alpha += star.twinkleSpeed;
      if (star.alpha > 0.9 || star.alpha < 0.2) {
        star.twinkleSpeed *= -1;
      }
      ctx.fillStyle = `rgba(210, 228, 255, ${star.alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    if (Math.random() < 0.014 && shootingStars.length < 3) {
      spawnShootingStar();
    }

    shootingStars = shootingStars.filter((meteor) => meteor.life > 0.02);
    for (const meteor of shootingStars) {
      const tailX = meteor.x - meteor.vx * (meteor.length / 8);
      const tailY = meteor.y - meteor.vy * (meteor.length / 8);
      const grad = ctx.createLinearGradient(meteor.x, meteor.y, tailX, tailY);
      grad.addColorStop(0, `rgba(147, 197, 253, ${meteor.life.toFixed(2)})`);
      grad.addColorStop(1, "rgba(147, 197, 253, 0)");

      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(meteor.x, meteor.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();

      meteor.x += meteor.vx;
      meteor.y += meteor.vy;
      meteor.life *= 0.965;
    }

    requestAnimationFrame(tick);
  }

  resize();
  window.addEventListener("resize", resize);
  tick();
}

/* ==================== SOFT CURSOR GLOW ==================== */
function initCursorGlow() {
  const glow = dom.cursorGlow;
  if (!glow || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    return;
  }

  window.addEventListener("pointermove", (event) => {
    const offsetX = event.clientX - 170;
    const offsetY = event.clientY - 170;
    glow.style.opacity = "1";
    glow.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
  });

  document.addEventListener("mouseleave", () => {
    glow.style.opacity = "0";
  });
}

/* ==================== SOFT AMBIENT MUSIC (WEB AUDIO API) ==================== */
const ambientAudio = {
  ctx: null,
  masterGain: null,
  timerId: null,
  isPlaying: false,
  noteIndex: 0,
  notes: [261.63, 329.63, 392.0, 493.88, 392.0, 329.63, 293.66, 349.23]
};

function updateMusicButton() {
  if (!dom.musicToggleBtn) {
    return;
  }
  const active = ambientAudio.isPlaying && !appState.musicMuted;
  dom.musicToggleBtn.textContent = active ? "เพลง: เปิด" : "เพลง: ปิด";
  dom.musicToggleBtn.setAttribute("aria-pressed", String(active));
}

function playSoftNote(freq) {
  if (!ambientAudio.ctx || !ambientAudio.masterGain) {
    return;
  }
  const now = ambientAudio.ctx.currentTime;
  const osc = ambientAudio.ctx.createOscillator();
  const noteGain = ambientAudio.ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);

  noteGain.gain.setValueAtTime(0.0001, now);
  noteGain.gain.exponentialRampToValueAtTime(0.28, now + 0.6);
  noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);

  osc.connect(noteGain);
  noteGain.connect(ambientAudio.masterGain);
  osc.start(now);
  osc.stop(now + 2.9);
}

function startAmbientMusic() {
  if (appState.musicMuted || ambientAudio.isPlaying) {
    updateMusicButton();
    return;
  }
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) {
    return;
  }
  if (!ambientAudio.ctx) {
    ambientAudio.ctx = new AudioCtx();
    ambientAudio.masterGain = ambientAudio.ctx.createGain();
    ambientAudio.masterGain.gain.value = 0.035;
    ambientAudio.masterGain.connect(ambientAudio.ctx.destination);
  }
  if (ambientAudio.ctx.state === "suspended") {
    ambientAudio.ctx.resume().catch(() => {});
  }

  ambientAudio.isPlaying = true;
  playSoftNote(ambientAudio.notes[ambientAudio.noteIndex % ambientAudio.notes.length]);
  ambientAudio.noteIndex += 1;

  ambientAudio.timerId = window.setInterval(() => {
    if (!ambientAudio.isPlaying || appState.musicMuted) {
      return;
    }
    playSoftNote(ambientAudio.notes[ambientAudio.noteIndex % ambientAudio.notes.length]);
    ambientAudio.noteIndex += 1;
  }, 2400);

  updateMusicButton();
}

function stopAmbientMusic() {
  ambientAudio.isPlaying = false;
  if (ambientAudio.timerId) {
    clearInterval(ambientAudio.timerId);
    ambientAudio.timerId = null;
  }
  updateMusicButton();
}

/* ==================== APP INIT & EVENTS ==================== */
const appState = loadState();

function initApp() {
  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  if (isStandalone && dom.installAppBtn) {
    dom.installAppBtn.hidden = true;
  }

  const initialIdea = selectRandomUniqueIdea(appState, appState.currentRecommendationId);
  appState.currentRecommendationId = initialIdea ? initialIdea.id : null;
  saveState(appState);

  syncProfileForm(appState);
  renderRecommendation(appState, initialIdea, "random");
  renderHistory(appState);
  updateMusicButton();
  initStarfield();
  initCursorGlow();

  if (dom.welcomeDialog && typeof dom.welcomeDialog.showModal === "function") {
    dom.welcomeDialog.showModal();
  }
}

dom.tabDiscover.addEventListener("click", () => switchTab("discover"));
dom.tabHistory.addEventListener("click", () => switchTab("history"));

dom.musicToggleBtn.addEventListener("click", () => {
  if (ambientAudio.isPlaying && !appState.musicMuted) {
    appState.musicMuted = true;
    saveState(appState);
    stopAmbientMusic();
    return;
  }
  appState.musicMuted = false;
  saveState(appState);
  startAmbientMusic();
});

dom.acceptDisclaimerBtn.addEventListener("click", () => {
  if (dom.welcomeDialog) {
    dom.welcomeDialog.close();
  }
  if (!appState.musicMuted) {
    startAmbientMusic();
  }
});

dom.startBtn.addEventListener("click", () => {
  const currentId = appState.currentRecommendationId;
  if (!currentId) {
    return;
  }
  if (!appState.startedIds.includes(currentId)) {
    appState.startedIds.push(currentId);
  }
  appState.savedIds = appState.savedIds.filter((id) => id !== currentId);
  saveState(appState);
  renderHistory(appState);
  showFeedback("บันทึกเข้า 'เริ่มทำ / กำลังทำอยู่' ในแท็บโปรเจกต์ของฉันแล้ว — ข้อมูลนี้จะถูกเก็บไว้ตลอด");
});

dom.completeBtn.addEventListener("click", () => {
  markProjectCompleted(appState.currentRecommendationId);
});

dom.randomBtn.addEventListener("click", () => {
  const currentId = appState.currentRecommendationId;
  const randomIdea = selectRandomUniqueIdea(appState, currentId);
  appState.currentRecommendationId = randomIdea ? randomIdea.id : null;
  saveState(appState);
  renderRecommendation(appState, randomIdea, "random");
  hideFeedback();
});

dom.nextBtn.addEventListener("click", () => {
  const currentId = appState.currentRecommendationId;
  if (currentId) {
    appState.skippedIds.push(currentId);
  }
  const nextIdea = selectRankedIdea(appState, currentId);
  appState.currentRecommendationId = nextIdea ? nextIdea.id : null;
  saveState(appState);
  renderRecommendation(appState, nextIdea, "ranked");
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
  const nextIdea = selectRandomUniqueIdea(appState, currentId);
  appState.currentRecommendationId = nextIdea ? nextIdea.id : null;
  saveState(appState);
  renderRecommendation(appState, nextIdea, "random");
  renderHistory(appState);
  showFeedback("บันทึกไว้ใน 'สนใจ / ทำภายหลัง' แล้ว และสุ่มโปรเจกต์ใหม่ให้แทน");
});

dom.profileForm.addEventListener("submit", (event) => {
  event.preventDefault();
  appState.profile = {
    weeklyHours: Math.max(2, Number(dom.profileHours.value) || 20),
    focusCategory: dom.profileFocus.value,
    priorWork: dom.profilePrior.value.trim()
  };
  const nextIdea = selectRankedIdea(appState, appState.currentRecommendationId);
  appState.currentRecommendationId = nextIdea ? nextIdea.id : null;
  saveState(appState);
  renderRecommendation(appState, nextIdea, "ranked");
  switchTab("discover");
  showFeedback("บันทึกโปรไฟล์ความสนใจและคัดไอเดียใหม่ให้แล้ว");
});

dom.clearHistoryBtn.addEventListener("click", () => {
  dom.confirmDialog.showModal();
});

dom.cancelClearBtn.addEventListener("click", () => {
  dom.confirmDialog.close();
});

dom.confirmClearBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem("nextcode-state-v1");
  const freshState = createInitialState();
  Object.assign(appState, freshState);
  const firstIdea = selectRandomUniqueIdea(appState);
  appState.currentRecommendationId = firstIdea ? firstIdea.id : null;
  saveState(appState);
  syncProfileForm(appState);
  renderRecommendation(appState, firstIdea, "random");
  renderHistory(appState);
  dom.confirmDialog.close();
  showFeedback("ล้างประวัติทั้งหมดเรียบร้อยแล้ว");
});

let deferredInstallPrompt = null;

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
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
    showFeedback("บน Android (Chrome): กดจุด 3 จุดมุมขวาบน > ติดตั้งแอป | บน iPhone: กดแชร์ > เพิ่มไปยังหน้าจอโฮม");
  });
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then((registration) => registration.update().catch(() => {}))
      .catch(() => {});
  });
}

initApp();
