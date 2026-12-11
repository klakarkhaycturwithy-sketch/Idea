const STORAGE_KEY = "nextcode-state-v3";

const CATEGORY_LABELS = {
  web: "เว็บ",
  python: "Python",
  ai: "พื้นฐาน AI",
  roblox: "Roblox Studio"
};

const LEVEL_LABELS = {
  1: "Beginner (ผู้เริ่มต้น / มือใหม่)",
  2: "Junior Developer (ระดับเริ่มต้นทำงาน)",
  3: "Mid-Level Developer (ระดับกลาง)",
  4: "Senior / Lead (ระดับอาวุโสและผู้นำ)"
};

const TRACK_LABELS = {
  general: "ภาพรวมหลากหลายสายงาน",
  frontend: "Frontend",
  backend: "Backend / API",
  fullstack: "Full-Stack",
  python: "Python & Automation",
  data: "Data / วิเคราะห์ข้อมูล",
  ai: "AI / Machine Learning",
  gamedev: "Game Dev (Roblox)"
};

const DEFAULT_PROFILE = {
  timeAmount: 3,
  timeUnit: "day",
  track: "general",
  level: 1,
  skillsText: "",
  customGoal: ""
};

const ALL_IDEAS = Array.isArray(window.NEXTCODE_IDEAS) ? window.NEXTCODE_IDEAS : [];

const dom = {
  starCanvas: document.getElementById("starfield-canvas"),
  cursorGlow: document.getElementById("cursor-glow"),
  musicToggleBtn: document.getElementById("music-toggle-btn"),
  installAppBtn: document.getElementById("install-app-btn"),
  statusSummary: document.getElementById("status-summary"),
  tabDiscover: document.getElementById("tab-discover"),
  tabHistory: document.getElementById("tab-history"),
  myProjectsBadge: document.getElementById("my-projects-badge"),
  panelDiscover: document.getElementById("panel-discover"),
  panelHistory: document.getElementById("panel-history"),
  toggleProfileBtn: document.getElementById("toggle-profile-btn"),
  profileSummaryLine: document.getElementById("profile-summary-line"),
  profileForm: document.getElementById("profile-form"),
  profileTimeAmount: document.getElementById("profile-time-amount"),
  profileTimeUnit: document.getElementById("profile-time-unit"),
  profileTrack: document.getElementById("profile-track"),
  profileLevel: document.getElementById("profile-level"),
  profileSkills: document.getElementById("profile-skills"),
  profileCustomGoal: document.getElementById("profile-custom-goal"),
  profileGateCard: document.getElementById("profile-gate-card"),
  ideaCardSection: document.getElementById("idea-card-section"),
  ideaTitle: document.getElementById("idea-title"),
  ideaCategory: document.getElementById("idea-category"),
  ideaDescription: document.getElementById("idea-description"),
  ideaReason: document.getElementById("idea-reason"),
  ideaTime: document.getElementById("idea-time"),
  ideaLanguages: document.getElementById("idea-languages"),
  ideaSkills: document.getElementById("idea-skills"),
  ideaProblem: document.getElementById("idea-problem"),
  ideaGoal: document.getElementById("idea-goal"),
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
  acceptDisclaimerBtn: document.getElementById("accept-disclaimer-btn")
};

function createInitialState() {
  return {
    profile: { ...DEFAULT_PROFILE },
    profileSaved: false,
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
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createInitialState();
    }
    const parsed = JSON.parse(raw);
    return {
      profile: { ...DEFAULT_PROFILE, ...(parsed.profile || {}) },
      profileSaved: Boolean(parsed.profileSaved),
      startedIds: Array.isArray(parsed.startedIds) ? parsed.startedIds : [],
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

function getWeeklyHours(profile) {
  const amount = Math.max(1, Number(profile.timeAmount) || 3);
  return profile.timeUnit === "day" ? amount * 7 : amount;
}

function parseUserSkillTokens(skillsText) {
  return (skillsText || "")
    .toLowerCase()
    .split(/[,/|\s]+/)
    .map((token) => token.trim())
    .filter((token) => token.length > 1);
}

function scoreIdea(idea, state) {
  let score = 50;
  const userLevel = Number(state.profile.level) || 1;
  const levelDiff = idea.difficulty - userLevel;

  if (levelDiff === 0) {
    score += 24;
  } else if (levelDiff === 1) {
    score += 14;
  } else if (levelDiff === -1) {
    score += 8;
  } else {
    score -= Math.abs(levelDiff) * 18;
  }

  const track = state.profile.track || "general";
  const ideaTracks = Array.isArray(idea.tracks) ? idea.tracks : [];
  if (track !== "general") {
    if (ideaTracks.includes(track)) {
      score += 28;
    } else {
      score -= 12;
    }
  }

  const userTokens = parseUserSkillTokens(state.profile.skillsText);
  if (userTokens.length > 0) {
    const combinedText = [...(idea.languages || []), ...(idea.skills || [])]
      .join(" ")
      .toLowerCase();
    const matchedCount = userTokens.filter((token) => combinedText.includes(token)).length;
    score += Math.min(20, matchedCount * 7);
  }

  const weeklyHours = getWeeklyHours(state.profile);
  if (idea.estimatedHours <= weeklyHours) {
    score += 10;
  } else {
    score -= 12;
  }

  const skipIndex = state.skippedIds.lastIndexOf(idea.id);
  if (skipIndex !== -1) {
    const recency = state.skippedIds.length - skipIndex;
    score -= Math.max(10, 40 - recency * 5);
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

function filterPoolForProfile(pool, state) {
  const userLevel = Number(state.profile.level) || 1;
  const track = state.profile.track || "general";

  const trackAndLevelMatches = pool.filter((idea) => {
    const levelFit = idea.difficulty <= userLevel + 1 && idea.difficulty >= Math.max(1, userLevel - 1);
    const trackFit = track === "general" || (idea.tracks && idea.tracks.includes(track));
    return levelFit && trackFit;
  });
  if (trackAndLevelMatches.length > 0) {
    return trackAndLevelMatches;
  }

  const levelMatches = pool.filter((idea) => Math.abs(idea.difficulty - userLevel) <= 1);
  return levelMatches.length > 0 ? levelMatches : pool;
}

function selectRandomUniqueIdea(state, excludeId = null) {
  if (ALL_IDEAS.length === 0) {
    return null;
  }
  const freshPool = getFreshPool(state, excludeId);
  const targetedPool = filterPoolForProfile(freshPool, state);
  const randomIndex = Math.floor(Math.random() * targetedPool.length);
  const chosen = targetedPool[randomIndex] || null;
  if (chosen && !state.seenIds.includes(chosen.id)) {
    state.seenIds.push(chosen.id);
  }
  return chosen;
}

function selectRankedIdea(state, excludeId = null) {
  if (ALL_IDEAS.length === 0) {
    return null;
  }
  const freshPool = getFreshPool(state, excludeId);
  const ranked = freshPool
    .map((idea) => ({ idea, score: scoreIdea(idea, state) }))
    .sort((first, second) => second.score - first.score);

  const chosen = ranked[0] ? ranked[0].idea : null;
  if (chosen && !state.seenIds.includes(chosen.id)) {
    state.seenIds.push(chosen.id);
  }
  return chosen;
}

function buildReasonText(idea, state, reasonMode = "random") {
  const trackLabel = TRACK_LABELS[state.profile.track] || "สายงานที่เลือก";
  if (reasonMode === "history") {
    return "เปิดดูโปรเจกต์ที่อยู่ในรายการของคุณ — สามารถศึกษาต่อยอดและอัปเดตสถานะได้ตลอดเวลา";
  }
  if (reasonMode === "ranked") {
    return `คัดให้สอดคล้องกับสายงาน${trackLabel}, เวลาฝึก ${state.profile.timeAmount} ชม./${state.profile.timeUnit === "day" ? "วัน" : "สัปดาห์"} และทักษะที่คุณระบุ`;
  }
  return `สุ่มไอเดียใหม่แบบไม่ซ้ำรอบเดิมตามโปรไฟล์สายงาน${trackLabel} เพื่อให้นำไปค้นคว้าและต่อยอดด้วยตัวเอง`;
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

function renderProfileSection(state, forceOpen = false) {
  dom.profileTimeAmount.value = String(state.profile.timeAmount || 3);
  dom.profileTimeUnit.value = state.profile.timeUnit || "day";
  dom.profileTrack.value = state.profile.track || "general";
  dom.profileLevel.value = String(state.profile.level || 1);
  dom.profileSkills.value = state.profile.skillsText || "";
  dom.profileCustomGoal.value = state.profile.customGoal || "";

  if (!state.profileSaved) {
    dom.profileForm.hidden = false;
    dom.profileSummaryLine.hidden = true;
    dom.toggleProfileBtn.hidden = true;
    dom.profileGateCard.hidden = false;
    dom.ideaCardSection.hidden = true;
    return;
  }

  const unitText = state.profile.timeUnit === "day" ? "ชม./วัน" : "ชม./สัปดาห์";
  const trackText = TRACK_LABELS[state.profile.track] || "ทั่วไป";
  const levelText = LEVEL_LABELS[state.profile.level] || "Beginner";
  dom.profileSummaryLine.textContent =
    `สายงาน: ${trackText} · เวลา: ${state.profile.timeAmount} ${unitText} · ระดับ: ${levelText} · ทักษะ: ${state.profile.skillsText}`;

  dom.profileForm.hidden = !forceOpen;
  dom.profileSummaryLine.hidden = forceOpen;
  dom.toggleProfileBtn.hidden = false;
  dom.toggleProfileBtn.textContent = forceOpen ? "ซ่อนฟอร์ม" : "แก้ไขข้อมูลส่วนตัว";
  dom.profileGateCard.hidden = true;
  dom.ideaCardSection.hidden = false;
}

function renderRecommendation(state, idea, reasonMode = "random") {
  if (!state.profileSaved) {
    return;
  }
  if (!idea) {
    dom.ideaTitle.textContent = "ไม่มีไอเดียที่ตรงเงื่อนไขเพิ่มเติมในรอบนี้";
    dom.ideaDescription.textContent = "ลองกด 'สุ่มโปรเจกต์ใหม่' หรือแก้สายงาน/ทักษะในข้อมูลส่วนตัวด้านบนได้";
    dom.ideaReason.textContent = "พร้อมเริ่มรอบใหม่ได้เสมอ";
    return;
  }

  dom.ideaTitle.textContent = idea.title;
  dom.ideaCategory.textContent = CATEGORY_LABELS[idea.category] || idea.category;
  dom.ideaDescription.textContent = idea.description;
  dom.ideaReason.textContent = buildReasonText(idea, state, reasonMode);
  dom.ideaTime.textContent = idea.estimatedLabel;
  renderTags(dom.ideaLanguages, idea.languages || []);
  renderTags(dom.ideaSkills, idea.skills || []);
  dom.ideaProblem.textContent = idea.problem;
  dom.ideaGoal.textContent = idea.goal;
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
  const startedLen = state.startedIds.length;
  const savedLen = state.savedIds.length;
  const completedLen = state.completedIds.length;
  const myTotal = startedLen + savedLen + completedLen;

  dom.myProjectsBadge.textContent = String(myTotal);
  dom.statusSummary.textContent =
    myTotal === 0
      ? "เปิดรับไอเดียและต่อยอดได้ไม่จำกัด"
      : `กำลังทำ ${startedLen} · สนใจ ${savedLen} · ต่อยอดแล้ว ${completedLen}`;

  dom.startedCount.textContent = String(startedLen);
  dom.startedList.textContent = "";
  if (startedLen === 0) {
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

  dom.savedCount.textContent = String(savedLen);
  dom.savedList.textContent = "";
  if (savedLen === 0) {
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

  dom.completedCount.textContent = String(completedLen);
  dom.completedList.textContent = "";
  if (completedLen === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.className = "empty-state";
    emptyLi.textContent = "ยังไม่มีโปรเจกต์ที่บันทึกว่าทำเสร็จ";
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
  showFeedback("บันทึกเข้าประวัติแล้ว! NextCode เสนอโปรเจกต์ใหม่เพื่อต่อยอดฝีมือให้เรียบร้อย");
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
  chords: [
    [261.63, 329.63, 392.0],
    [220.0, 261.63, 329.63],
    [174.61, 220.0, 261.63],
    [196.0, 246.94, 293.66]
  ]
};

function updateMusicButton() {
  if (!dom.musicToggleBtn) {
    return;
  }
  const active = ambientAudio.isPlaying && !appState.musicMuted;
  dom.musicToggleBtn.textContent = active ? "เพลง: เปิด" : "เพลง: ปิด";
  dom.musicToggleBtn.setAttribute("aria-pressed", String(active));
}

function playSoftChord(frequencies) {
  if (!ambientAudio.ctx || !ambientAudio.masterGain || ambientAudio.ctx.state !== "running") {
    return;
  }
  const now = ambientAudio.ctx.currentTime;
  frequencies.forEach((freq, idx) => {
    const osc = ambientAudio.ctx.createOscillator();
    const noteGain = ambientAudio.ctx.createGain();
    osc.type = idx === 0 ? "triangle" : "sine";
    osc.frequency.setValueAtTime(freq, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(idx === 0 ? 0.22 : 0.14, now + 0.7);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

    osc.connect(noteGain);
    noteGain.connect(ambientAudio.masterGain);
    osc.start(now);
    osc.stop(now + 3.3);
  });
}

async function startAmbientMusic() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) {
    return;
  }
  if (!ambientAudio.ctx) {
    ambientAudio.ctx = new AudioCtx();
    ambientAudio.masterGain = ambientAudio.ctx.createGain();
    ambientAudio.masterGain.gain.value = 0.22;
    ambientAudio.masterGain.connect(ambientAudio.ctx.destination);
  }
  if (ambientAudio.ctx.state === "suspended") {
    try {
      await ambientAudio.ctx.resume();
    } catch {
      return;
    }
  }

  ambientAudio.masterGain.gain.setValueAtTime(0.22, ambientAudio.ctx.currentTime);
  if (ambientAudio.timerId) {
    clearInterval(ambientAudio.timerId);
  }

  ambientAudio.isPlaying = true;
  playSoftChord(ambientAudio.chords[ambientAudio.noteIndex % ambientAudio.chords.length]);
  ambientAudio.noteIndex += 1;

  ambientAudio.timerId = window.setInterval(() => {
    if (!ambientAudio.isPlaying || appState.musicMuted) {
      return;
    }
    playSoftChord(ambientAudio.chords[ambientAudio.noteIndex % ambientAudio.chords.length]);
    ambientAudio.noteIndex += 1;
  }, 3000);

  updateMusicButton();
}

async function stopAmbientMusic() {
  ambientAudio.isPlaying = false;
  if (ambientAudio.timerId) {
    clearInterval(ambientAudio.timerId);
    ambientAudio.timerId = null;
  }
  if (ambientAudio.ctx && ambientAudio.masterGain) {
    ambientAudio.masterGain.gain.setValueAtTime(0, ambientAudio.ctx.currentTime);
    if (ambientAudio.ctx.state === "running") {
      try {
        await ambientAudio.ctx.suspend();
      } catch {
        // ignore suspend errors
      }
    }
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

  renderProfileSection(appState, false);

  if (appState.profileSaved) {
    const initialIdea = selectRandomUniqueIdea(appState, appState.currentRecommendationId);
    appState.currentRecommendationId = initialIdea ? initialIdea.id : null;
    saveState(appState);
    renderRecommendation(appState, initialIdea, "random");
  }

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

dom.musicToggleBtn.addEventListener("click", async () => {
  if (ambientAudio.isPlaying && !appState.musicMuted) {
    appState.musicMuted = true;
    saveState(appState);
    await stopAmbientMusic();
    return;
  }
  appState.musicMuted = false;
  saveState(appState);
  await startAmbientMusic();
});

dom.acceptDisclaimerBtn.addEventListener("click", async () => {
  if (dom.welcomeDialog) {
    dom.welcomeDialog.close();
  }
  if (!appState.musicMuted) {
    await startAmbientMusic();
  }
});

dom.toggleProfileBtn.addEventListener("click", () => {
  const shouldOpen = dom.profileForm.hidden;
  renderProfileSection(appState, shouldOpen);
});

dom.profileForm.addEventListener("submit", (event) => {
  event.preventDefault();
  appState.profile = {
    timeAmount: Math.max(1, Number(dom.profileTimeAmount.value) || 3),
    timeUnit: dom.profileTimeUnit.value === "week" ? "week" : "day",
    track: dom.profileTrack.value || "general",
    level: Number(dom.profileLevel.value) || 1,
    skillsText: dom.profileSkills.value.trim(),
    customGoal: dom.profileCustomGoal.value.trim()
  };
  appState.profileSaved = true;

  const pickedIdea = selectRandomUniqueIdea(appState, appState.currentRecommendationId);
  appState.currentRecommendationId = pickedIdea ? pickedIdea.id : null;
  saveState(appState);

  renderProfileSection(appState, false);
  renderRecommendation(appState, pickedIdea, "random");
  showFeedback("บันทึกข้อมูลส่วนตัวของคุณเรียบร้อยแล้ว! ข้อมูลนี้เห็นได้เฉพาะคุณคนเดียว");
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

dom.clearHistoryBtn.addEventListener("click", () => {
  dom.confirmDialog.showModal();
});

dom.cancelClearBtn.addEventListener("click", () => {
  dom.confirmDialog.close();
});

dom.confirmClearBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem("nextcode-state-v2");
  localStorage.removeItem("nextcode-state-v1");
  const freshState = createInitialState();
  Object.assign(appState, freshState);
  saveState(appState);
  renderProfileSection(appState, true);
  renderHistory(appState);
  dom.confirmDialog.close();
  switchTab("discover");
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
