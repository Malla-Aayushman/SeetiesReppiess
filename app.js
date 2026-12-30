/* ═══════════════════════════════════════════
   MUSCLE GROUPS & ICONS
══════════════════════════════════════════ */
const MUSCLE_GROUPS = [
  {
    id: "chest",
    name: "Chest",
    suggestions: [
      "Bench press",
      "Incline bench press",
      "Dumbbell press",
      "Cable fly",
      "Pec deck",
      "Push-up",
      "Chest dip",
    ],
  },
  {
    id: "back",
    name: "Back",
    suggestions: [
      "Deadlift",
      "Lat pulldown",
      "Barbell row",
      "Seated cable row",
      "Pull-up",
      "T-bar row",
      "Single-arm row",
    ],
  },
  {
    id: "shoulders",
    name: "Shoulders",
    suggestions: [
      "Overhead press",
      "Lateral raise",
      "Front raise",
      "Face pull",
      "Arnold press",
      "Rear delt fly",
    ],
  },
  {
    id: "legs",
    name: "Legs",
    suggestions: [
      "Squat",
      "Leg press",
      "Romanian deadlift",
      "Leg curl",
      "Leg extension",
      "Calf raise",
      "Hack squat",
      "Lunge",
    ],
  },
  {
    id: "biceps",
    name: "Biceps",
    suggestions: [
      "Bicep curl",
      "Hammer curl",
      "Incline dumbbell curl",
      "Cable curl",
      "Preacher curl",
      "Concentration curl",
    ],
  },
  {
    id: "triceps",
    name: "Triceps",
    suggestions: [
      "Skull crushers",
      "Tricep pushdown",
      "Overhead tricep extension",
      "Close-grip bench press",
      "Dips",
    ],
  },
  {
    id: "core",
    name: "Core",
    suggestions: [
      "Plank",
      "Hanging leg raise",
      "Cable crunch",
      "Ab wheel rollout",
      "Decline sit-up",
      "Russian twist",
    ],
  },
  {
    id: "glutes",
    name: "Glutes",
    suggestions: [
      "Hip thrust",
      "Glute bridge",
      "Bulgarian split squat",
      "Cable kickback",
      "Step-up",
      "Sumo squat",
    ],
  },
];
const MG_COLORS = {
  chest: "#E8542C",
  back: "#7C8B99",
  shoulders: "#E0852E",
  legs: "#3D7A5C",
  biceps: "#C9A24B",
  triceps: "#9A8C78",
  core: "#D4537E",
  glutes: "#7F77DD",
};

const MG_IMAGES = {
  chest: "parts/chest.png",
  back: "parts/back.png",
  shoulders: "parts/shoulder.png",
  legs: "parts/legs.png",
  biceps: "parts/biceps.png",
  triceps: "parts/triceps.png",
  core: "parts/core.png",
  glutes: "parts/glutes.png",
};

function mgIcon(id, size = 32) {
  const image = MG_IMAGES[id] || MG_IMAGES.chest;
  return `<img class="muscle-icon" src="${image}" width="${size}" height="${size}" alt="" aria-hidden="true">`;
}

function uiIcon(name, size = 16) {
  const paths = {
    chart: `<path d="M4 19V5m0 14h16"/><rect x="7" y="11" width="3" height="5" rx=".5"/><rect x="12" y="8" width="3" height="8" rx=".5"/><rect x="17" y="5" width="3" height="11" rx=".5"/>`,
    userEdit: `<circle cx="9" cy="8" r="3.5"/><path d="M3.5 19c.5-3.3 2.4-5 5.5-5 1.7 0 3 .5 4 1.4M15 17l4.8-4.8 2 2L17 21l-2.5.5z"/>`,
    logout: `<path d="M10 17l5-5-5-5m5 5H3"/><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"/>`,
    trash: `<path d="M4 7h16M10 11v6m4-6v6M6 7l1 13h10l1-13M9 7V4h6v3"/>`,
    edit: `<path d="m4 16.5-.8 4 4-.8L20 7a2.1 2.1 0 0 0-3-3zM14.5 5.5l4 4"/>`,
    settings: `<path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2z"/>`,
    close: `<path d="m6 6 12 12M18 6 6 18"/>`,
    arrowLeft: `<path d="m14 5-7 7 7 7M7 12h14"/>`,
    trophy: `<path d="M8 4h8v4a4 4 0 0 1-8 0zM8 6H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4m-4 0v5m-4 4h8m-7-4h6"/>`,
    trendDown: `<path d="m3 7 6 6 4-4 8 9m-6 0h6v-6"/>`,
    trendUp: `<path d="m3 17 6-6 4 4 8-9m-6 0h6v6"/>`,
    arrowRight: `<path d="M4 12h16m-6-6 6 6-6 6"/>`,
    calendar: `<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4m8-4v4M4 10h16m-11 4h.01M12 14h.01M15 14h.01M8 17h.01M12 17h.01"/>`,
    flame: `<path d="M12 22c4.2 0 7-2.8 7-6.7 0-2.6-1.4-4.5-3.4-6.4-.2 2-1.1 3-2 3.7C13.8 8.3 11 4.7 8 2c.4 4-1 6-2.5 8.1C4.4 11.6 4 13 4 15.1 4 19.2 7.1 22 12 22z"/><path d="M12 19c1.7 0 2.8-1.1 2.8-2.6 0-1-.5-1.8-1.4-2.6-.2 1-.7 1.4-1.3 1.7-.2-1.4-.8-2.3-1.8-3.3.1 1.8-1.1 2.3-1.1 4.1 0 1.6 1.1 2.7 2.8 2.7z"/>`,
    clock: `<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`,
  };
  return `<svg class="ui-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" focusable="false">${paths[name] || paths.chart}</svg>`;
}

/* ═══════════════════════════════════════════
   STORAGE
══════════════════════════════════════════ */
const STORE_KEY = "ironledger_v3";
let _userId = null;
let _localBackupSaved = true;
function userStoreKey() {
  return STORE_KEY + "_user_" + _userId;
}
function freshStore() {
  return {
    profile: {
      weight: null,
      height: null,
      age: null,
      sex: "m",
      units: "kg",
    },
    exercises: [], // {name, muscleGroup, isCustom}
    sessions: [], // {id, exercise, date, sets:[{weight,reps}]}
  };
}
function readLegacyStore() {
  const allowedGroups = new Set(MUSCLE_GROUPS.map((group) => group.id));
  for (const key of [STORE_KEY, "ironledger_v2", "ironledger_v1"]) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      const old = JSON.parse(raw);
      if (!old || typeof old !== "object") continue;
      const migrated = freshStore();
      migrated.profile = { ...migrated.profile, ...(old.profile || {}) };
      const exercises = Array.isArray(old.exercises) ? old.exercises : [];
      migrated.exercises = exercises.flatMap((exercise) => {
        const name = typeof exercise === "string" ? exercise : exercise && exercise.name;
        if (typeof name !== "string" || !name.trim() || name.trim().length > 80) return [];
        const group = exercise && allowedGroups.has(exercise.muscleGroup)
          ? exercise.muscleGroup
          : "chest";
        return [{ name: name.trim(), muscleGroup: group, isCustom: true }];
      });
      const seenSessions = new Set();
      const maxSetWeight = migrated.profile.units === "lb" ? 22046.2 : 10000;
      migrated.sessions = (Array.isArray(old.sessions) ? old.sessions : []).flatMap((session) => {
        if (!session || typeof session.exercise !== "string" ||
            typeof session.date !== "string" ||
            localDateString(dateFromString(session.date)) !== session.date ||
            !Array.isArray(session.sets)) return [];
        const key = `${session.exercise.toLowerCase()}|${session.date}`;
        if (seenSessions.has(key)) return [];
        seenSessions.add(key);
        const sets = session.sets.filter((set) =>
          set && Number.isFinite(Number(set.weight)) &&
          Number(set.weight) >= 0 && Number(set.weight) <= maxSetWeight &&
          Number.isInteger(Number(set.reps)) &&
          Number(set.reps) >= 1 && Number(set.reps) <= 1000,
        ).map((set) => ({ weight: Number(set.weight), reps: Number(set.reps) }));
        return session.exercise.trim() && session.exercise.length <= 80 && sets.length
          ? [{ id: session.id || `${Date.now()}-${Math.random()}`, exercise: session.exercise.trim(), date: session.date, sets }]
          : [];
      });
      return migrated;
    } catch (error) {
      console.warn("Could not read legacy workout data:", error);
    }
  }
  return null;
}
function saveLocalStore() {
  try {
    localStorage.setItem(userStoreKey(), JSON.stringify(store));
    _localBackupSaved = true;
    return true;
  } catch (error) {
    _localBackupSaved = false;
    console.error("Could not save workout data on this device:", error);
    return false;
  }
}
function setSyncStatus(message, canRetry) {
  const status = document.getElementById("sync-status");
  status.classList.remove("hidden");
  document.getElementById("sync-message").textContent = message;
  document.getElementById("sync-retry").classList.toggle("hidden", !canRetry);
}
function hideSyncStatus() {
  document.getElementById("sync-status").classList.add("hidden");
}
function showLoadError(message) {
  document.getElementById("app-loading").classList.add("hidden");
  document.getElementById("app-error-message").textContent = message;
  document.getElementById("app-error").classList.remove("hidden");
}
function save() {
  const cached = saveLocalStore();
  if (!cached) toast("Could not save a backup on this device");
  if (_dbReady) syncToDB();
}
let _dbReady = false;
let _syncTimer = null;
let _syncInProgress = false;
let _syncRequested = false;
function syncToDB(immediate) {
  if (!_dbReady) return;
  clearTimeout(_syncTimer);
  setSyncStatus("Saving workout data…", false);
  _syncTimer = setTimeout(pushStore, immediate ? 0 : 250);
}
async function pushStore() {
  if (_syncInProgress) {
    _syncRequested = true;
    return;
  }
  _syncInProgress = true;
  _syncRequested = false;
  try {
    const res = await fetch("api/data.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(store),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error(data.error || "Server could not save the workout data.");
    }
    hideSyncStatus();
  } catch (error) {
    console.error("Workout sync failed:", error);
    setSyncStatus(
      _localBackupSaved
        ? "Could not sync. Your device backup is kept."
        : "Could not sync or save a device backup. Retry when connected.",
      true,
    );
  } finally {
    _syncInProgress = false;
    if (_syncRequested) syncToDB();
  }
}
let store = freshStore();

function exObj(name) {
  return store.exercises.find((e) => e.name === name);
}
function exInGroup(gid) {
  return store.exercises.filter((e) => e.muscleGroup === gid);
}
function allExNames() {
  return store.exercises.map((e) => e.name);
}

/* ═══════════════════════════════════════════
   HELPERS
══════════════════════════════════════════ */
function localDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
function dateFromString(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);
}
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window._tt);
  window._tt = setTimeout(() => t.classList.remove("show"), 2200);
}
function est1RM(w, r) {
  return r <= 1 ? w : w * (1 + r / 30);
}
function sessionBest1RM(s) {
  return s.sets.reduce(
    (b, set) => Math.max(b, est1RM(set.weight, set.reps)),
    0,
  );
}
function sessionVolume(s) {
  return s.sets.reduce((b, set) => b + set.weight * set.reps, 0);
}
function sessionTopWeight(s) {
  return s.sets.reduce((b, set) => Math.max(b, set.weight), 0);
}
function fmt(n) {
  return Math.round(n * 10) / 10;
}
const U = () => (store.profile.units === "lb" ? "lb" : "kg");

/* ═══════════════════════════════════════════
   TAB / VIEW ROUTING
══════════════════════════════════════════ */
function showView(name) {
  document.querySelectorAll(".tab").forEach((tab) => {
    const active = tab.dataset.view === name;
    tab.classList.toggle("active", active);
    if (active) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
  });
  document
    .querySelectorAll(".view")
    .forEach((view) => view.classList.remove("active"));
  const el = document.getElementById("view-" + name);
  if (el) el.classList.add("active");
  if (name === "dashboard") renderDashboard();
  if (name === "progress") renderProgress();
  if (name === "insights") renderInsights();
  requestAnimationFrame(updateAppScrollCue);
}
document.getElementById("app-shell").addEventListener("scroll", updateAppScrollCue);
window.addEventListener("resize", updateAppScrollCue);

function updateAppScrollCue() {
  const app = document.getElementById("app-shell");
  const cue = document.getElementById("app-scroll-cue");
  const canScroll = app.scrollHeight > app.clientHeight + 12;
  const atBottom = app.scrollTop + app.clientHeight >= app.scrollHeight - 20;
  cue.classList.toggle("hidden", app.classList.contains("hidden") || !canScroll || atBottom);
}
document.querySelectorAll(".tab").forEach((tab) => {
  if (tab.id !== "tab-group") {
    tab.addEventListener("click", () => showView(tab.dataset.view));
  }
});

/* ═══════════════════════════════════════════
   DASHBOARD
══════════════════════════════════════════ */
function computeStreak() {
  const dates = new Set(store.sessions.map((session) => session.date));
  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 0; i < 3650; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    if (dates.has(localDateString(date))) streak++;
    else if (i === 0) continue;
    else break;
  }
  return streak;
}
function findLatestPR() {
  let best = null;
  [...new Set(store.sessions.map((s) => s.exercise))].forEach((ex) => {
    const ss = store.sessions
      .filter((s) => s.exercise === ex)
      .sort((a, b) => a.date.localeCompare(b.date));
    let runBest = 0,
      prS = null;
    ss.forEach((s) => {
      const rm = sessionBest1RM(s);
      if (rm > runBest) {
        runBest = rm;
        prS = s;
      }
    });
    if (prS && (!best || prS.date > best.date))
      best = { exercise: ex, date: prS.date, weight: fmt(runBest) };
  });
  return best;
}
function renderDashboard() {
  document.getElementById("dash-date").textContent =
    new Date().toLocaleDateString(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  document.getElementById("dash-streak-num").textContent =
    computeStreak();
  document.getElementById("dash-total").textContent =
    store.sessions.length;
  const today = new Date();
  const weekStart = new Date(today);
  weekStart.setHours(0, 0, 0, 0);
  weekStart.setDate(weekStart.getDate() - 6);
  const startDate = localDateString(weekStart);
  const endDate = localDateString(today);
  document.getElementById("dash-week").textContent =
    store.sessions.filter((s) => s.date >= startDate && s.date <= endDate).length;
  const pr = findLatestPR();
  document.getElementById("dash-pr").textContent = pr
    ? `${pr.exercise.split(" ")[0]} ${pr.weight}${U()}`
    : "—";
  document.getElementById("first-use-guide").classList.toggle(
    "hidden",
    store.exercises.length > 0,
  );
  const grid = document.getElementById("muscle-grid");
  grid.innerHTML = "";
  MUSCLE_GROUPS.forEach((g) => {
    const cnt = exInGroup(g.id).length;
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "muscle-tile";
    tile.setAttribute("aria-label", `${g.name}, ${cnt} exercises`);
    tile.innerHTML = `${mgIcon(g.id, 32)}<span class="m-name">${g.name}</span><span class="m-count">${cnt} exercise${cnt === 1 ? "" : "s"}</span>`;
    tile.addEventListener("click", () => openGroup(g.id));
    grid.appendChild(tile);
  });
}

function openFirstWorkoutGuide() {
  showView("dashboard");
  const grid = document.getElementById("muscle-grid");
  grid.scrollIntoView({ behavior: "smooth", block: "start" });
  const firstTile = grid.querySelector("button");
  if (firstTile) firstTile.focus({ preventScroll: true });
}

document.getElementById("first-use-start")
  .addEventListener("click", openFirstWorkoutGuide);
document.getElementById("log-empty-start")
  .addEventListener("click", openFirstWorkoutGuide);
/* ═══════════════════════════════════════════
   GROUP DETAIL
══════════════════════════════════════════ */
let currentGroup = null;
function openGroup(gid) {
  currentGroup = gid;
  const g = MUSCLE_GROUPS.find((x) => x.id === gid);
  document.getElementById("gh-icon").innerHTML = mgIcon(gid, 38);
  document.getElementById("gh-name").textContent = g.name;
  renderGroupList();
  renderSuggestions();
  document.getElementById("add-ex-panel").classList.add("hidden");
  document.getElementById("add-ex-toggle").classList.remove("open");
  document.getElementById("add-ex-toggle").setAttribute("aria-expanded", "false");
  document.getElementById("add-ex-hint").textContent =
    "Add an exercise to this group";
  showView("group");
}
document
  .getElementById("group-back")
  .addEventListener("click", () => showView("dashboard"));

function renderGroupList() {
  const el = document.getElementById("group-ex-list");
  el.replaceChildren();
  const exs = exInGroup(currentGroup);
  if (exs.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No exercises here yet. Tap + to add your first one.";
    el.appendChild(empty);
    return;
  }
  exs.forEach((ex) => {
    const sessions = store.sessions
      .filter((session) => session.exercise === ex.name)
      .sort((a, b) => b.date.localeCompare(a.date));
    const row = document.createElement("div");
    row.className = "group-ex-row";
    const openButton = document.createElement("button");
    openButton.type = "button";
    openButton.className = "group-ex-open";
    const name = document.createElement("span");
    name.className = "ex-name";
    name.textContent = ex.name;
    openButton.appendChild(name);
    if (ex.isCustom) {
      const badge = document.createElement("span");
      badge.className = "custom-badge";
      badge.textContent = "custom";
      openButton.appendChild(badge);
    }
    const meta = document.createElement("span");
    meta.className = "ex-meta";
    meta.textContent = sessions.length ? `last: ${sessions[0].date}` : "no logs yet";
    openButton.appendChild(meta);
    openButton.addEventListener("click", () => {
      selectExercise(ex.name);
      showView("log");
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "ex-delete-btn";
    deleteButton.title = `Delete ${ex.name}`;
    deleteButton.setAttribute("aria-label", `Delete ${ex.name}`);
    deleteButton.innerHTML = uiIcon("trash", 16);
    deleteButton.addEventListener("click", () => {
      confirmModal(
        "Delete exercise?",
        `Remove "${ex.name}" from this group? Its session history will be kept.`,
        "Delete",
        () => {
          store.exercises = store.exercises.filter(
            (x) => x.name !== ex.name,
          );
          save();
          populateExerciseSelects();
          renderGroupList();
          renderSuggestions();
          toast("Deleted " + ex.name);
        },
      );
    });
    row.append(openButton, deleteButton);
    el.appendChild(row);
  });
}
function renderSuggestions() {
  const g = MUSCLE_GROUPS.find((x) => x.id === currentGroup);
  const existing = new Set(
    exInGroup(currentGroup).map((e) => e.name.toLowerCase()),
  );
  const grid = document.getElementById("suggestion-grid");
  grid.innerHTML = "";
  g.suggestions.forEach((s) => {
    const used = existing.has(s.toLowerCase());
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "sug-chip" + (used ? " used" : "");
    chip.textContent = s;
    chip.disabled = used;
    if (!used) chip.addEventListener("click", () => addExercise(s, currentGroup));
    grid.appendChild(chip);
  });
}
function addExercise(name, gid) {
  if (
    store.exercises.some(
      (e) => e.name.toLowerCase() === name.toLowerCase(),
    )
  ) {
    toast("Already exists");
    return;
  }
  store.exercises.push({ name, muscleGroup: gid, isCustom: true });
  save();
  renderGroupList();
  renderSuggestions();
  populateExerciseSelects();
  toast("Added " + name);
}

document.getElementById("add-ex-toggle").addEventListener("click", () => {
  const panel = document.getElementById("add-ex-panel");
  const btn = document.getElementById("add-ex-toggle");
  const hint = document.getElementById("add-ex-hint");
  const open = panel.classList.contains("hidden");
  panel.classList.toggle("hidden", !open);
  btn.classList.toggle("open", open);
  btn.setAttribute("aria-expanded", String(open));
  hint.textContent = open ? "Close" : "Add an exercise to this group";
  requestAnimationFrame(updateAppScrollCue);
});
document
  .getElementById("group-custom-add")
  .addEventListener("click", () => {
    const inp = document.getElementById("group-custom-name");
    const name = inp.value.trim();
    if (!name) return;
    addExercise(name, currentGroup);
    inp.value = "";
  });

/* ═══════════════════════════════════════════
   LOG VIEW — exercise select
══════════════════════════════════════════ */
function populateExerciseSelects() {
  const names = allExNames();
  [
    document.getElementById("log-exercise"),
    document.getElementById("progress-exercise"),
  ].forEach((sel) => {
    const prev = sel.value;
    sel.innerHTML = "";
    if (names.length === 0) {
      const o = document.createElement("option");
      o.textContent = "— no exercises yet —";
      sel.appendChild(o);
      return;
    }
    names.forEach((n) => {
      const o = document.createElement("option");
      o.value = n;
      o.textContent = n;
      sel.appendChild(o);
    });
    if (names.includes(prev)) sel.value = prev;
  });
  const hasExercises = names.length > 0;
  document.getElementById("log-empty-state").classList.toggle("hidden", hasExercises);
  document.getElementById("log-form-card").classList.toggle("hidden", !hasExercises);
  document.getElementById("log-history-card").classList.toggle("hidden", !hasExercises);
  document.getElementById("save-session-btn").disabled = !hasExercises;
  renderPrevBanner();
  renderExistingSessionBanner();
  renderHistory();
}
function selectExercise(name) {
  populateExerciseSelects();
  document.getElementById("log-exercise").value = name;
  document.getElementById("progress-exercise").value = name;
  renderPrevBanner();
  renderExistingSessionBanner();
  renderHistory();
  resetSetBlocks();
}

document.getElementById("log-exercise").addEventListener("change", () => {
  renderPrevBanner();
  renderExistingSessionBanner();
  renderHistory();
  resetSetBlocks();
});
document.getElementById("log-date").addEventListener("change", renderExistingSessionBanner);

/* ═══════════════════════════════════════════
   PREVIOUS WORKOUT BANNER
══════════════════════════════════════════ */
function renderPrevBanner() {
  const ex = document.getElementById("log-exercise").value;
  const ss = store.sessions
    .filter((s) => s.exercise === ex)
    .sort((a, b) => b.date.localeCompare(a.date));
  const banner = document.getElementById("prev-banner");
  if (ss.length === 0) {
    banner.classList.add("hidden");
    return;
  }
  const last = ss[0];
  document.getElementById("prev-banner-sets").textContent = last.sets
    .map((s) => `${s.weight}${U()}×${s.reps}`)
    .join("  ·  ");
  banner.classList.remove("hidden");
}

function renderExistingSessionBanner() {
  const banner = document.getElementById("existing-session-banner");
  const ex = document.getElementById("log-exercise").value;
  const date = document.getElementById("log-date").value;
  const existing = store.sessions.find(
    (session) => session.exercise === ex && session.date === date,
  );
  if (!existing || _editingSessionId) {
    banner.classList.add("hidden");
    return;
  }
  document.getElementById("existing-session-message").textContent =
    `A ${ex} session is already saved for ${date}.`;
  document.getElementById("edit-existing-session").dataset.sessionId = existing.id;
  banner.classList.remove("hidden");
}

document.getElementById("edit-existing-session")
  .addEventListener("click", (event) => {
    const sessionId = event.currentTarget.dataset.sessionId;
    if (sessionId) startEditSession(sessionId);
  });

/* ═══════════════════════════════════════════
   PICKER OVERLAY (singleton floating popup)
══════════════════════════════════════════ */
const OVERLAY_EL = document.createElement("div");
OVERLAY_EL.className = "picker-overlay hidden";
OVERLAY_EL.id = "picker-overlay";
OVERLAY_EL.setAttribute("role", "group");
OVERLAY_EL.setAttribute("aria-label", "Suggested weights and repetitions");
document.body.appendChild(OVERLAY_EL);

let _overlayTarget = null;

function positionOverlay(input) {
  const rect = input.getBoundingClientRect();
  const width = Math.min(320, window.innerWidth - 16);
  const height = OVERLAY_EL.offsetHeight;
  const left = Math.max(8, Math.min(rect.left, window.innerWidth - width - 8));
  const above = rect.top - height - 10;
  const top = above >= 8
    ? above
    : Math.min(rect.bottom + 10, window.innerHeight - height - 8);
  OVERLAY_EL.style.width = `${width}px`;
  OVERLAY_EL.style.left = `${left}px`;
  OVERLAY_EL.style.top = `${Math.max(8, top)}px`;
}

function selectPickerValue(input, button) {
  input.value = button.dataset.val;
  input.dispatchEvent(new Event("input", { bubbles: true }));
  closeOverlay();
}
function buildWeightOverlay(exName, input) {
  const std =
    store.profile.units === "lb" ? STD_WEIGHTS_LB : STD_WEIGHTS_KG;
  const ss = store.sessions
    .filter((s) => s.exercise === exName)
    .sort((a, b) => b.date.localeCompare(a.date));
  let prevWeights = [],
    anchor = null;
  if (ss.length > 0) {
    prevWeights = [...new Set(ss[0].sets.map((s) => s.weight))];
    anchor = Math.max(...prevWeights);
  }
  let nearby =
    anchor != null
      ? std
        .filter((w) => w >= anchor * 0.7 && w <= anchor * 1.5)
        .slice(0, 12)
      : std.slice(0, 12);
  if (anchor != null && !nearby.includes(anchor)) nearby.push(anchor);
  nearby.sort((a, b) => a - b);
  const current = parseFloat(input.value);

  function addSection(title, values, previous) {
    if (!values.length) return;
    const label = document.createElement("div");
    label.className = "picker-section-label";
    label.textContent = title;
    OVERLAY_EL.appendChild(label);
    const row = document.createElement("div");
    row.className = "picker-row";
    values.forEach((value) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "bubble" + (previous ? " prev-bubble" : "");
      button.classList.toggle("selected", value === current);
      button.dataset.val = value;
      button.textContent = `${value}${U()}`;
      button.addEventListener("click", () => selectPickerValue(input, button));
      row.appendChild(button);
    });
    OVERLAY_EL.appendChild(row);
  }
  OVERLAY_EL.replaceChildren();
  addSection("Previous", prevWeights, true);
  addSection("Standard", nearby, false);
}

function buildRepOverlay(exName, input) {
  const ss = store.sessions
    .filter((s) => s.exercise === exName)
    .sort((a, b) => b.date.localeCompare(a.date));
  const suggestRep = ss.length > 0 && ss[0].sets.length > 0
    ? ss[0].sets[0].reps
    : null;
  const current = parseInt(input.value, 10);

  function addSection(title, values, previous) {
    if (!values.length) return;
    const label = document.createElement("div");
    label.className = "picker-section-label";
    label.textContent = title;
    OVERLAY_EL.appendChild(label);
    const row = document.createElement("div");
    row.className = "picker-row";
    values.forEach((value) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "bubble" + (previous ? " prev-bubble" : "");
      button.classList.toggle("selected", value === current);
      button.dataset.val = value;
      button.textContent = String(value);
      button.addEventListener("click", () => selectPickerValue(input, button));
      row.appendChild(button);
    });
    OVERLAY_EL.appendChild(row);
  }
  OVERLAY_EL.replaceChildren();
  addSection("Previous", suggestRep === null ? [] : [suggestRep], true);
  addSection("Standard", REP_OPTIONS, false);
}

function openOverlay(input, type, exName) {
  _overlayTarget = { input, type, exName };
  if (type === "weight") buildWeightOverlay(exName, input);
  else buildRepOverlay(exName, input);
  OVERLAY_EL.classList.remove("hidden");
  positionOverlay(input);
}

function closeOverlay() {
  OVERLAY_EL.classList.add("hidden");
  _overlayTarget = null;
}

document.addEventListener("pointerdown", (e) => {
  if (
    !OVERLAY_EL.contains(e.target) &&
    e.target !== (_overlayTarget && _overlayTarget.input)
  ) {
    closeOverlay();
  }
}, true);
window.addEventListener("scroll", () => {
  if (_overlayTarget) positionOverlay(_overlayTarget.input);
}, true);
window.addEventListener("resize", () => {
  if (_overlayTarget) positionOverlay(_overlayTarget.input);
});

/* ═══════════════════════════════════════════
   SET ROWS
══════════════════════════════════════════ */
const STD_WEIGHTS_KG = [
  10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 90, 100,
  110, 120, 140, 160,
];
const STD_WEIGHTS_LB = [
  22, 33, 44, 55, 66, 77, 88, 99, 110, 121, 132, 143, 154, 176, 198, 220,
  242, 264, 308, 352,
];
const REP_OPTIONS = [4, 5, 6, 8, 10, 12, 15, 16, 18, 20];

let setRowCount = 0;

function createSetRow(idx, exName) {
  const row = document.createElement("div");
  row.className = "set-row";
  const maxWeight = store.profile.units === "lb" ? 22046.2 : 10000;
  row.innerHTML = `
    <span class="set-label">#${idx}</span>
    <div class="set-cell">
      <input type="number" step=".1" min="0" max="${maxWeight}" placeholder="${U()}" class="w-input" autocomplete="off" aria-label="Set ${idx} weight in ${U()}">
    </div>
    <div class="set-cell">
      <input type="number" step="1" min="1" max="1000" placeholder="reps" class="r-input" autocomplete="off" aria-label="Set ${idx} repetitions">
    </div>
  `;
  const wInput = row.querySelector(".w-input");
  const rInput = row.querySelector(".r-input");

  const ss = store.sessions
    .filter((s) => s.exercise === exName)
    .sort((a, b) => b.date.localeCompare(a.date));
  if (ss.length > 0) {
    const lastSet = ss[0].sets[Math.min(idx - 1, ss[0].sets.length - 1)];
    if (lastSet) {
      wInput.value = lastSet.weight;
      rInput.value = lastSet.reps;
    }
  }

  wInput.addEventListener("focus", () =>
    openOverlay(wInput, "weight", exName),
  );
  rInput.addEventListener("focus", () =>
    openOverlay(rInput, "rep", exName),
  );
  wInput.addEventListener("input", () => {
    if (_overlayTarget && _overlayTarget.input === wInput)
      buildWeightOverlay(exName, wInput);
  });
  rInput.addEventListener("input", () => {
    if (_overlayTarget && _overlayTarget.input === rInput)
      buildRepOverlay(exName, rInput);
  });

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "rm";
  remove.textContent = "✕";
  remove.setAttribute("aria-label", `Remove set ${idx}`);
  remove.addEventListener("click", () => {
    row.remove();
    renumberRows();
  });
  row.appendChild(remove);
  return row;
}

function renumberRows() {
  document.querySelectorAll("#set-rows .set-row").forEach((row, i) => {
    const index = i + 1;
    row.querySelector(".set-label").textContent = "#" + index;
    row.querySelector(".w-input").setAttribute("aria-label", `Set ${index} weight in ${U()}`);
    row.querySelector(".r-input").setAttribute("aria-label", `Set ${index} repetitions`);
    row.querySelector(".rm").setAttribute("aria-label", `Remove set ${index}`);
  });
  setRowCount = document.querySelectorAll("#set-rows .set-row").length;
}

function resetSetBlocks() {
  const wrap = document.getElementById("set-rows");
  wrap.innerHTML = "";
  setRowCount = 0;
  const ex = document.getElementById("log-exercise").value;
  addSetRow(ex);
  addSetRow(ex);
}

function addSetRow(exName) {
  setRowCount++;
  const ex = exName || document.getElementById("log-exercise").value;
  document
    .getElementById("set-rows")
    .appendChild(createSetRow(setRowCount, ex));
}
document.getElementById("add-set-btn").addEventListener("click", () => {
  addSetRow();
});

/* ═══════════════════════════════════════════
   CONFIRM MODAL
══════════════════════════════════════════ */
function confirmModal(title, bodyText, confirmLabel, onYes) {
  const previousFocus = document.activeElement;
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.innerHTML = `
    <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="confirm-title" tabindex="-1">
      <div class="modal-title" id="confirm-title"></div>
      <div class="modal-body"></div>
      <div class="modal-btns">
        <button class="btn-ghost" id="modal-no" type="button">Cancel</button>
        <button class="btn" id="modal-yes" type="button"></button>
      </div>
    </div>`;
  overlay.querySelector(".modal-title").textContent = title;
  overlay.querySelector(".modal-body").textContent = bodyText;
  overlay.querySelector("#modal-yes").textContent = confirmLabel;
  document.body.appendChild(overlay);
  const dialog = overlay.querySelector(".modal-box");
  const close = () => {
    overlay.remove();
    if (previousFocus instanceof HTMLElement) previousFocus.focus();
  };
  overlay.querySelector("#modal-no").addEventListener("click", close);
  overlay.querySelector("#modal-yes").addEventListener("click", () => {
    close();
    onYes();
  });
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  overlay.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
    if (e.key === "Tab") {
      const buttons = [...dialog.querySelectorAll("button")];
      if (e.shiftKey && document.activeElement === buttons[0]) {
        e.preventDefault();
        buttons[buttons.length - 1].focus();
      } else if (!e.shiftKey && document.activeElement === buttons[buttons.length - 1]) {
        e.preventDefault();
        buttons[0].focus();
      }
    }
  });
  overlay.querySelector("#modal-no").focus();
}

/* SUCCESS FLASH */
function showSuccessFlash(msg) {
  const el = document.createElement("div");
  el.className = "success-flash";
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1200);
}

/* ═══════════════════════════════════════════
   SAVE SESSION — one per day per exercise
══════════════════════════════════════════ */
document
  .getElementById("save-session-btn")
  .addEventListener("click", () => {
    const btn = document.getElementById("save-session-btn");
    if (btn.disabled) return;
    const ex = document.getElementById("log-exercise").value;
    const date = document.getElementById("log-date").value;
    if (!date) {
      toast("Pick a date");
      return;
    }
    const sets = [];
    document.querySelectorAll("#set-rows .set-row").forEach((row) => {
      const wInput = row.querySelector(".w-input");
      const rInput = row.querySelector(".r-input");
      const w = parseFloat(wInput.value);
      const r = parseInt(rInput.value, 10);
      if (
        wInput.checkValidity() &&
        rInput.checkValidity() &&
        Number.isFinite(w) &&
        Number.isInteger(r)
      ) sets.push({ weight: w, reps: r });
    });
    if (sets.length === 0) {
      toast("Add at least one valid set");
      return;
    }

    if (_editingSessionId) {
      const conflicting = store.sessions.find(
        (s) => s.id !== _editingSessionId && s.exercise === ex && s.date === date,
      );
      if (conflicting) {
        toast("Another session exists for that date. Edit that session instead.");
        return;
      }
      confirmModal(
        "Replace session?",
        `Replace the ${ex} session on ${date} with your new sets?`,
        "Replace",
        () => {
          const idx = store.sessions.findIndex(
            (s) => s.id === _editingSessionId,
          );
          if (idx >= 0) {
            store.sessions[idx].sets = sets;
            store.sessions[idx].date = date;
          }
          store.sessions.sort((a, b) => a.date.localeCompare(b.date));
          save();
          _editingSessionId = null;
          document.getElementById("log-exercise").disabled = false;
          document.getElementById("cancel-edit-btn").classList.add("hidden");
          showSuccessFlash("✓ Session Updated!");
          btn.textContent = "Save session";
          btn.classList.remove("save-btn-done");
          btn.disabled = false;
          delete btn.dataset.editMode;
          renderHistory();
          renderPrevBanner();
          renderExistingSessionBanner();
          resetSetBlocks();
          showView("log");
        },
      );
      return;
    }

    const existing = store.sessions.find(
      (s) => s.exercise === ex && s.date === date,
    );
    if (existing) {
      toast("Already logged this exercise on that date. Edit it from history.");
      return;
    }
    store.sessions.push({
      id: Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      exercise: ex,
      date,
      sets,
    });
    store.sessions.sort((a, b) => a.date.localeCompare(b.date));
    save();
    btn.textContent = "✓ Session Saved";
    btn.classList.add("save-btn-done");
    btn.disabled = true;
    showSuccessFlash("✓ Session Saved!");
    renderPrevBanner();
    renderExistingSessionBanner();
    renderHistory();
    setTimeout(() => {
      btn.textContent = "Save session";
      btn.classList.remove("save-btn-done");
      btn.disabled = false;
      resetSetBlocks();
    }, 3000);
  });

/* ═══════════════════════════════════════════
   HISTORY + EDIT SESSION
══════════════════════════════════════════ */
let _editingSessionId = null;

function renderHistory() {
  const ex = document.getElementById("log-exercise").value;
  document.getElementById("history-title").textContent =
    "History — " + ex;
  const ss = store.sessions
    .filter((s) => s.exercise === ex)
    .sort((a, b) => b.date.localeCompare(a.date));
  const el = document.getElementById("history-list");
  el.replaceChildren();
  if (ss.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No sessions logged yet.";
    el.appendChild(empty);
    requestAnimationFrame(updateAppScrollCue);
    return;
  }
  ss.forEach((s) => {
    const item = document.createElement("div");
    item.className = "history-item";
    const date = document.createElement("span");
    date.className = "history-date";
    date.textContent = s.date;
    const sets = document.createElement("span");
    sets.className = "history-sets";
    sets.textContent = s.sets.map((x) => `${x.weight}${U()}×${x.reps}`).join(" · ");
    const volume = document.createElement("span");
    volume.className = "history-vol";
    volume.textContent = `vol ${Math.round(sessionVolume(s))}`;
    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "history-edit";
    edit.title = "Edit this session";
    edit.setAttribute("aria-label", `Edit session from ${s.date}`);
    edit.innerHTML = uiIcon("edit", 16);
    edit.addEventListener("click", () => startEditSession(s.id));
    item.append(date, sets, volume, edit);
    el.appendChild(item);
  });
  requestAnimationFrame(updateAppScrollCue);
}

function startEditSession(sessionId) {
  const s = store.sessions.find((x) => x.id === sessionId);
  if (!s) return;
  _editingSessionId = sessionId;
  document.getElementById("log-exercise").value = s.exercise;
  document.getElementById("log-exercise").disabled = true;
  document.getElementById("log-date").value = s.date;
  resetSetBlocks();
  const wrap = document.getElementById("set-rows");
  wrap.innerHTML = "";
  setRowCount = 0;
  s.sets.forEach((set) => {
    setRowCount++;
    const row = createSetRow(setRowCount, s.exercise);
    row.querySelector(".w-input").value = set.weight;
    row.querySelector(".r-input").value = set.reps;
    wrap.appendChild(row);
  });
  renderPrevBanner();
  const btn = document.getElementById("save-session-btn");
  btn.textContent = "Save changes";
  btn.classList.remove("save-btn-done");
  btn.disabled = false;
  btn.dataset.editMode = "1";
  document.getElementById("cancel-edit-btn").classList.remove("hidden");
  renderExistingSessionBanner();
  showView("log");
  document.getElementById("app-shell").scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("cancel-edit-btn")
  .addEventListener("click", () => {
    if (!_editingSessionId) return;
    _editingSessionId = null;
    const btn = document.getElementById("save-session-btn");
    btn.textContent = "Save session";
    btn.classList.remove("save-btn-done");
    btn.disabled = false;
    delete btn.dataset.editMode;
    document.getElementById("log-exercise").disabled = false;
    document.getElementById("cancel-edit-btn").classList.add("hidden");
    renderExistingSessionBanner();
    resetSetBlocks();
  });

/* ═══════════════════════════════════════════
   PROGRESS VIEW
══════════════════════════════════════════ */
let progressChartSessions = [];
let selectedProgressIndex = -1;
let progressExerciseName = null;
let progressResizeTimer = null;
const progressSvg = document.getElementById("progress-chart");

progressSvg.addEventListener("click", (event) => {
  const point = event.target.closest(".progress-chart-point");
  if (point) selectProgressPoint(Number(point.dataset.pointIndex));
});
progressSvg.addEventListener("keydown", (event) => {
  const point = event.target.closest(".progress-chart-point");
  if (!point) return;

  let index = Number(point.dataset.pointIndex);
  if (event.key === "ArrowLeft") index = Math.max(0, index - 1);
  else if (event.key === "ArrowRight") {
    index = Math.min(progressChartSessions.length - 1, index + 1);
  } else if (event.key === "Home") index = 0;
  else if (event.key === "End") index = progressChartSessions.length - 1;
  else if (event.key !== "Enter" && event.key !== " ") return;

  event.preventDefault();
  selectProgressPoint(index);
  const nextPoint = progressSvg.querySelector(
    `[data-point-index="${index}"]`,
  );
  if (nextPoint) nextPoint.focus();
});

function selectProgressPoint(index) {
  if (index < 0 || index >= progressChartSessions.length) return;
  selectedProgressIndex = index;
  const session = progressChartSessions[index];
  document.getElementById("progress-point-date").textContent =
    `Workout date: ${session.date}`;
  document.getElementById("progress-point-value").textContent =
    `Estimated 1RM: ${fmt(sessionBest1RM(session))}${U()}`;

  progressSvg.querySelectorAll(".progress-chart-point").forEach((point, i) => {
    const selected = i === index;
    point.classList.toggle("selected", selected);
    point.setAttribute("aria-pressed", String(selected));
    point.setAttribute("tabindex", selected ? "0" : "-1");
  });
}

document
  .getElementById("progress-exercise")
  .addEventListener("change", renderProgress);
window.addEventListener("resize", () => {
  if (!document.getElementById("view-progress").classList.contains("active")) {
    return;
  }
  clearTimeout(progressResizeTimer);
  progressResizeTimer = setTimeout(renderProgress, 100);
});

function renderProgress() {
  const ex = document.getElementById("progress-exercise").value;
  if (ex !== progressExerciseName) {
    progressExerciseName = ex;
    selectedProgressIndex = -1;
  }
  const ss = store.sessions
    .filter((s) => s.exercise === ex)
    .sort((a, b) => a.date.localeCompare(b.date));
  if (ss.length === 0) {
    ["st-first", "st-best", "st-delta"].forEach(
      (id) => (document.getElementById(id).textContent = "—"),
    );
    ["st-first-date", "st-best-date", "st-delta-pct"].forEach(
      (id) => (document.getElementById(id).textContent = ""),
    );
    drawExChart([]);
    populateCmpSelects([]);
    return;
  }
  const firstRM = sessionBest1RM(ss[0]);
  let bestRM = 0,
    bestS = ss[0];
  ss.forEach((s) => {
    const rm = sessionBest1RM(s);
    if (rm > bestRM) {
      bestRM = rm;
      bestS = s;
    }
  });
  document.getElementById("st-first").textContent =
    `${fmt(firstRM)}${U()}`;
  document.getElementById("st-first-date").textContent = ss[0].date;
  document.getElementById("st-best").textContent = `${fmt(bestRM)}${U()}`;
  document.getElementById("st-best-date").textContent =
    "on " + bestS.date;
  const diff = bestRM - firstRM;
  const pct = firstRM > 0 ? (diff / firstRM) * 100 : 0;
  const dEl = document.getElementById("st-delta");
  dEl.textContent = (diff >= 0 ? "+" : "") + fmt(diff) + U();
  dEl.className = "s-val" + (diff >= 0 ? " up" : "");
  const pEl = document.getElementById("st-delta-pct");
  pEl.textContent = (diff >= 0 ? "+" : "") + fmt(pct) + "% since first";
  pEl.className = "s-sub" + (diff >= 0 ? " pos" : "");
  drawExChart(ss);
  populateCmpSelects(ss);
}
function drawExChart(sessions) {
  const svg = document.getElementById("progress-chart");
  const W = Math.max(1, Math.round(svg.getBoundingClientRect().width));
  const H = 220,
    pL = 46,
    pR = 14,
    pT = 24,
    pB = 38;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  if (sessions.length === 0) {
    progressChartSessions = [];
    selectedProgressIndex = -1;
    document.getElementById("progress-point-date").textContent =
      "No workouts logged for this exercise yet.";
    document.getElementById("progress-point-value").textContent = "";
    svg.innerHTML = `<text x="${W / 2}" y="${H / 2}" text-anchor="middle" fill="#8B8680" font-size="13" font-family="Inter">No data yet</text>`;
    return;
  }
  progressChartSessions = sessions;
  const selectedIndex =
    selectedProgressIndex >= 0 && selectedProgressIndex < sessions.length
      ? selectedProgressIndex
      : sessions.length - 1;
  selectedProgressIndex = selectedIndex;
  const pts = sessions.map((s) => ({ d: s.date, v: sessionBest1RM(s) }));
  const rawMax = Math.max(...pts.map((p) => p.v));
  const step =
    rawMax <= 50 ? 5 : rawMax <= 100 ? 10 : rawMax <= 200 ? 20 : 50;
  const maxV = Math.ceil(rawMax / step) * step + step * 1.5;
  const minV = 0;
  const xf = (i) =>
    pL +
    (pts.length === 1
      ? (W - pL - pR) / 2
      : (i * (W - pL - pR)) / (pts.length - 1));
  const yf = (v) => pT + (H - pT - pB) * (1 - (v - minV) / (maxV - minV));
  const uid = "ex" + Date.now();

  const bPath = smoothChartPath(pts, xf, yf);
  const areaPath =
    bPath + ` L${xf(pts.length - 1)},${H - pB} H${xf(0)} Z`;

  let grid = "";
  const tickCount = Math.min(5, Math.floor(maxV / step));
  for (let t = 0; t <= tickCount; t++) {
    const v = t * (maxV / tickCount);
    const yy = yf(v);
    grid += `<line x1="${pL}" y1="${yy}" x2="${W - pR}" y2="${yy}" stroke="#2A2A2E" stroke-width="1"/>`;
    grid += `<text x="${pL - 8}" y="${yy + 4}" text-anchor="end" fill="#8B8680" font-size="11" font-family="JetBrains Mono">${Math.round(v)}${U()}</text>`;
  }

  let dots = "",
    xLabels = "";
  const labelCount = Math.max(2, Math.floor((W - pL - pR) / 52) + 1);
  const labelInterval = Math.max(
    1,
    Math.ceil((pts.length - 1) / (labelCount - 1)),
  );
  pts.forEach((p, i) => {
    const cx = xf(i),
      cy = yf(p.v);
    const show =
      i === 0 ||
      i === pts.length - 1 ||
      i % labelInterval === 0;
    const labelCenterX = Math.max(26, Math.min(cx, W - 26));
    const labelY = Math.max(2, cy - 30);
    const selected = i === selectedIndex;
    dots += `<g class="progress-chart-point${selected ? " selected" : ""}" data-point-index="${i}" role="button" aria-label="Workout on ${p.d}, estimated one-rep max ${fmt(p.v)} ${U()}" aria-pressed="${selected}" tabindex="${selected ? 0 : -1}">`;
    dots += `<circle class="progress-point-hit" cx="${cx}" cy="${cy}" r="14"/>`;
    dots += `<circle class="progress-point-halo" cx="${cx}" cy="${cy}" r="8" fill="#E8542C" opacity="0.15"/>`;
    dots += `<circle class="progress-point-dot" cx="${cx}" cy="${cy}" r="5" fill="#E8542C" stroke="#0E0E10" stroke-width="2"/>`;
    dots += `<g class="progress-point-value"><rect x="${labelCenterX - 26}" y="${labelY}" width="52" height="20" rx="4" fill="#2A2010" opacity="0.95"/><text x="${labelCenterX}" y="${labelY + 14}" text-anchor="middle" fill="#E8542C" font-size="12" font-weight="700" font-family="JetBrains Mono">${fmt(p.v)}${U()}</text></g></g>`;
    if (show) {
      const labelX = Math.max(18, Math.min(cx, W - 18));
      xLabels += `<text x="${labelX}" y="${H - 12}" text-anchor="middle" fill="#8B8680" font-size="11" font-family="JetBrains Mono">${p.d.slice(5)}</text>`;
    }
  });

  svg.innerHTML = `
    <defs>
      <linearGradient id="agrad-${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E8542C" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="#E8542C" stop-opacity="0.02"/>
      </linearGradient>
    </defs>
    ${grid}
    <path d="${areaPath}" fill="url(#agrad-${uid})"/>
    <path d="${bPath}" fill="none" stroke="#E8542C" stroke-width="2.5" stroke-linejoin="round"/>
    ${dots}${xLabels}
  `;
  selectProgressPoint(selectedIndex);
}
function populateCmpSelects(sessions) {
  ["cmp-a", "cmp-b"].forEach((id) => {
    const s = document.getElementById(id);
    s.innerHTML = "";
    sessions.forEach((sess) => {
      const o = document.createElement("option");
      o.value = sess.id;
      o.textContent = `${sess.date} (${sessionTopWeight(sess)}${U()})`;
      s.appendChild(o);
    });
  });
  if (sessions.length >= 2) {
    document.getElementById("cmp-a").value = sessions[0].id;
    document.getElementById("cmp-b").value =
      sessions[sessions.length - 1].id;
  }
  renderCmp(sessions);
}
function renderCmp(sessions) {
  const ex = document.getElementById("progress-exercise").value;
  const ss = sessions || store.sessions.filter((s) => s.exercise === ex);
  const a = ss.find(
    (s) => s.id === document.getElementById("cmp-a").value,
  );
  const b = ss.find(
    (s) => s.id === document.getElementById("cmp-b").value,
  );
  const el = document.getElementById("cmp-result");
  el.replaceChildren();
  if (!a || !b) return;
  const aRM = sessionBest1RM(a),
    bRM = sessionBest1RM(b),
    diff = bRM - aRM,
    pct = aRM > 0 ? (diff / aRM) * 100 : 0;
  const grid = document.createElement("div");
  grid.className = "stat-grid compare-grid";
  [[a, aRM, false], [b, bRM, diff >= 0]].forEach(([session, rm, improved]) => {
    const box = document.createElement("div");
    box.className = "stat-box";
    const date = document.createElement("div");
    date.className = "s-label";
    date.textContent = session.date;
    const value = document.createElement("div");
    value.className = "s-val" + (improved ? " up" : "");
    value.textContent = `${fmt(rm)}${U()}`;
    box.append(date, value);
    grid.appendChild(box);
  });
  const note = document.createElement("p");
  note.className = "note compare-note";
  note.textContent = `${diff >= 0 ? "Improved" : "Down"} by ${Math.abs(fmt(diff))}${U()} (${diff >= 0 ? "+" : ""}${fmt(pct)}%) in estimated 1RM.`;
  el.append(grid, note);
}
["cmp-a", "cmp-b"].forEach((id) =>
  document
    .getElementById(id)
    .addEventListener("change", () => renderCmp()),
);

function smoothChartPath(points, xFor, yFor) {
  if (points.length === 1) return `M${xFor(0)},${yFor(points[0].v)}`;
  let path = `M${xFor(0)},${yFor(points[0].v)}`;
  for (let i = 1; i < points.length; i++) {
    const x1 = xFor(i - 1),
      y1 = yFor(points[i - 1].v),
      x2 = xFor(i),
      y2 = yFor(points[i].v);
    const controlX = (x1 + x2) / 2;
    path += ` C${controlX},${y1} ${controlX},${y2} ${x2},${y2}`;
  }
  return path;
}

/* ═══════════════════════════════════════════
   INSIGHTS — MUSCLE GROUP CHART
══════════════════════════════════════════ */
let mgChartGroup = "chest",
  mgChartRange = "week",
  mgChartPoints = [],
  selectedMGPointIndex = -1,
  mgChartResizeTimer = null;
const mgSvg = document.getElementById("mg-chart");

mgSvg.addEventListener("click", (event) => {
  const point = event.target.closest(".mg-chart-point");
  if (point) selectMGPoint(Number(point.dataset.pointIndex));
});
mgSvg.addEventListener("keydown", (event) => {
  const point = event.target.closest(".mg-chart-point");
  if (!point) return;

  let index = Number(point.dataset.pointIndex);
  if (event.key === "ArrowLeft") index = Math.max(0, index - 1);
  else if (event.key === "ArrowRight") {
    index = Math.min(mgChartPoints.length - 1, index + 1);
  } else if (event.key === "Home") index = 0;
  else if (event.key === "End") index = mgChartPoints.length - 1;
  else if (event.key !== "Enter" && event.key !== " ") return;

  event.preventDefault();
  selectMGPoint(index);
  const nextPoint = mgSvg.querySelector(`[data-point-index="${index}"]`);
  if (nextPoint) nextPoint.focus();
});

function selectMGPoint(index) {
  if (index < 0 || index >= mgChartPoints.length) return;
  selectedMGPointIndex = index;
  const point = mgChartPoints[index];
  document.getElementById("mg-point-date").textContent =
    `Workout date: ${point.d}`;
  document.getElementById("mg-point-value").textContent =
    `Training volume: ${fmt(point.v)}${U()}`;

  mgSvg.querySelectorAll(".mg-chart-point").forEach((chartPoint, i) => {
    const selected = i === index;
    chartPoint.classList.toggle("selected", selected);
    chartPoint.setAttribute("aria-pressed", String(selected));
    chartPoint.setAttribute("tabindex", selected ? "0" : "-1");
  });
}

function renderMGGroupBtns() {
  const wrap = document.getElementById("mg-group-btns");
  wrap.innerHTML = "";
  MUSCLE_GROUPS.forEach((g) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className =
      "mg-group-btn" + (g.id === mgChartGroup ? " active" : "");
    b.setAttribute("aria-pressed", String(g.id === mgChartGroup));
    b.textContent = g.name;
    b.dataset.gid = g.id;
    b.addEventListener("click", () => {
      mgChartGroup = g.id;
      selectedMGPointIndex = -1;
      renderMGGroupBtns();
      drawMGChart();
    });
    wrap.appendChild(b);
  });
}
document.querySelectorAll(".mg-toggle").forEach((b) => {
  b.addEventListener("click", () => {
    mgChartRange = b.dataset.range;
    selectedMGPointIndex = -1;
    document
      .querySelectorAll(".mg-toggle")
      .forEach((x) => {
        x.classList.toggle("active", x === b);
        x.setAttribute("aria-pressed", String(x === b));
      });
    drawMGChart();
  });
});

window.addEventListener("resize", () => {
  if (!document.getElementById("view-insights").classList.contains("active")) {
    return;
  }
  clearTimeout(mgChartResizeTimer);
  mgChartResizeTimer = setTimeout(drawMGChart, 100);
});

function drawMGChart() {
  const svg = mgSvg;
  const color = MG_COLORS[mgChartGroup] || "#E8542C";
  const gName = MUSCLE_GROUPS.find((g) => g.id === mgChartGroup).name;
  const W = Math.max(1, Math.round(svg.getBoundingClientRect().width));
  const H = 220;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let cutoff = new Date(today);
  if (mgChartRange === "week") cutoff.setDate(today.getDate() - 6);
  else if (mgChartRange === "month") cutoff.setDate(today.getDate() - 29);
  else cutoff = new Date(2000, 0, 1);
  const cutoffString = localDateString(cutoff);
  const todayString = localDateString(today);
  const exNames = exInGroup(mgChartGroup).map((e) => e.name);
  const ss = store.sessions.filter(
    (s) =>
      exNames.includes(s.exercise) &&
      (mgChartRange === "all" || s.date >= cutoffString) &&
      s.date <= todayString,
  );
  if (ss.length === 0) {
    mgChartPoints = [];
    selectedMGPointIndex = -1;
    document.getElementById("mg-point-date").textContent =
      `No ${gName.toLowerCase()} sessions in this period.`;
    document.getElementById("mg-point-value").textContent = "";
    svg.innerHTML = `<text x="${W / 2}" y="${H / 2}" text-anchor="middle" fill="#8B8680" font-size="13" font-family="Inter">No ${gName.toLowerCase()} sessions in this period</text>`;
    return;
  }
  const byDate = {};
  ss.forEach((s) => {
    byDate[s.date] = (byDate[s.date] || 0) + sessionVolume(s);
  });
  const pts = Object.keys(byDate)
    .sort()
    .map((d) => ({ d, v: byDate[d] }));
  mgChartPoints = pts;
  const selectedIndex =
    selectedMGPointIndex >= 0 && selectedMGPointIndex < pts.length
      ? selectedMGPointIndex
      : pts.length - 1;
  selectedMGPointIndex = selectedIndex;
  const pL = 52,
    pR = 14,
    pT = 30,
    pB = 38;
  const rawMax = Math.max(...pts.map((p) => p.v));
  const step =
    rawMax <= 200
      ? 50
      : rawMax <= 500
        ? 100
        : rawMax <= 2000
          ? 500
          : 1000;
  const maxV = Math.ceil(rawMax / step) * step + step;
  const minV = 0;
  const xf = (i) =>
    pL +
    (pts.length === 1
      ? (W - pL - pR) / 2
      : (i * (W - pL - pR)) / (pts.length - 1));
  const yf = (v) => pT + (H - pT - pB) * (1 - (v - minV) / (maxV - minV));
  const uid = "mg" + Date.now();

  const bPath = smoothChartPath(pts, xf, yf);
  const areaPath =
    bPath + ` L${xf(pts.length - 1)},${H - pB} H${xf(0)} Z`;

  let grid = "";
  const tickCount = Math.min(4, Math.floor(maxV / step));
  for (let t = 0; t <= tickCount; t++) {
    const v = t * (maxV / tickCount);
    const yy = yf(v);
    grid += `<line x1="${pL}" y1="${yy}" x2="${W - pR}" y2="${yy}" stroke="#2A2A2E" stroke-width="1"/>`;
    grid += `<text x="${pL - 8}" y="${yy + 4}" text-anchor="end" fill="#8B8680" font-size="11" font-family="JetBrains Mono">${Math.round(v)}</text>`;
  }

  let dots = "",
    xLabels = "";
  const labelCount = Math.max(2, Math.floor((W - pL - pR) / 52) + 1);
  const labelInterval = Math.max(
    1,
    Math.ceil((pts.length - 1) / (labelCount - 1)),
  );
  pts.forEach((p, i) => {
    const cx = xf(i),
      cy = yf(p.v);
    const show =
      i === 0 ||
      i === pts.length - 1 ||
      i % labelInterval === 0;
    const labelWidth = Math.max(48, String(Math.round(p.v)).length * 8 + 14);
    const labelCenterX = Math.max(
      labelWidth / 2 + 2,
      Math.min(cx, W - labelWidth / 2 - 2),
    );
    const labelY = Math.max(4, cy - 30);
    const selected = i === selectedIndex;
    dots += `<g class="mg-chart-point${selected ? " selected" : ""}" data-point-index="${i}" role="button" aria-label="Workout on ${p.d}, training volume ${fmt(p.v)} ${U()}" aria-pressed="${selected}" tabindex="${selected ? 0 : -1}">`;
    dots += `<circle class="mg-point-hit" cx="${cx}" cy="${cy}" r="14"/>`;
    dots += `<circle class="mg-point-halo" cx="${cx}" cy="${cy}" r="8" fill="${color}" opacity="0.15"/>`;
    dots += `<circle class="mg-point-dot" cx="${cx}" cy="${cy}" r="5" fill="${color}" stroke="#0E0E10" stroke-width="2"/>`;
    dots += `<g class="mg-point-value"><rect x="${labelCenterX - labelWidth / 2}" y="${labelY}" width="${labelWidth}" height="20" rx="4" fill="#2A2010" opacity="0.95"/><text x="${labelCenterX}" y="${labelY + 14}" text-anchor="middle" fill="${color}" font-size="12" font-weight="700" font-family="JetBrains Mono">${fmt(p.v)}</text></g></g>`;
    if (show) {
      const labelX = Math.max(18, Math.min(cx, W - 18));
      xLabels += `<text x="${labelX}" y="${H - 12}" text-anchor="middle" fill="#8B8680" font-size="11" font-family="JetBrains Mono">${p.d.slice(5)}</text>`;
    }
  });
  const unitLbl = `Volume (${U()})`;
  svg.innerHTML = `
    <defs>
      <linearGradient id="mgrad-${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${color}" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="${color}" stop-opacity="0.02"/>
      </linearGradient>
    </defs>
    ${grid}
    <text x="${pL}" y="${pT - 10}" fill="#8B8680" font-size="11" font-family="Inter">${unitLbl}</text>
    <path d="${areaPath}" fill="url(#mgrad-${uid})"/>
    <path d="${bPath}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>
    ${dots}${xLabels}
  `;
  selectMGPoint(selectedIndex);
}

/* ═══════════════════════════════════════════
   INSIGHTS — AUTO-ANALYSIS
══════════════════════════════════════════ */
function buildInsights() {
  const ins = [];
  const exNames = [...new Set(store.sessions.map((s) => s.exercise))];

  exNames.forEach((ex) => {
    const ss = store.sessions
      .filter((s) => s.exercise === ex)
      .sort((a, b) => a.date.localeCompare(b.date));
    if (ss.length < 2) return;
    const latest = ss[ss.length - 1];
    const priorBest = Math.max(...ss.slice(0, -1).map(sessionBest1RM));
    const latRM = sessionBest1RM(latest);
    if (latRM > priorBest)
      ins.push({
        type: "pr",
        icon: "trophy",
        label: "New PR",
        text: `<strong>${escapeHTML(ex)}</strong> hit a new personal record on ${escapeHTML(latest.date)} — est. 1RM of <strong>${fmt(latRM)}${U()}</strong>, up <strong>${fmt(latRM - priorBest)}${U()}</strong> from previous best.`,
      });
  });

  exNames.forEach((ex) => {
    const ss = store.sessions
      .filter((s) => s.exercise === ex)
      .sort((a, b) => a.date.localeCompare(b.date));
    if (ss.length < 4) return;
    const recent = ss.slice(-4);
    const rms = recent.map(sessionBest1RM);
    if (Math.max(rms[2], rms[3]) <= Math.max(rms[0], rms[1]) * 1.01)
      ins.push({
        type: "plateau",
        icon: "trendDown",
        label: "Plateau",
        text: `<strong>${escapeHTML(ex)}</strong> hasn't improved in your last ${recent.length} sessions (~${fmt(Math.max(...rms))}${U()} est. 1RM). Try varying rep ranges, adding sets, or taking a deload week.`,
      });
  });

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const thisStart = new Date(today.getFullYear(), today.getMonth(), 1);
  const lastStart = new Date(today.getFullYear(), today.getMonth() - 1, 1);
  const lastEnd = new Date(
    lastStart.getFullYear(),
    lastStart.getMonth(),
    Math.min(today.getDate(), new Date(today.getFullYear(), today.getMonth(), 0).getDate()),
  );
  const thisStartString = localDateString(thisStart);
  const todayString = localDateString(today);
  const lastStartString = localDateString(lastStart);
  const lastEndString = localDateString(lastEnd);
  const vols = {};
  MUSCLE_GROUPS.forEach((g) => {
    vols[g.id] = { this: 0, last: 0 };
  });
  store.sessions.forEach((s) => {
    const ex = exObj(s.exercise);
    if (!ex) return;
    if (s.date >= thisStartString && s.date <= todayString)
      vols[ex.muscleGroup].this += sessionVolume(s);
    else if (s.date >= lastStartString && s.date <= lastEndString)
      vols[ex.muscleGroup].last += sessionVolume(s);
  });
  const trends = MUSCLE_GROUPS.map((g) => ({
    name: g.name,
    pct:
      vols[g.id].last > 0
        ? Math.round(
          ((vols[g.id].this - vols[g.id].last) / vols[g.id].last) * 100,
        )
        : null,
  }))
    .filter((x) => x.pct !== null)
    .sort((a, b) => b.pct - a.pct);
  trends.forEach((t) => {
    if (t.pct >= 10)
      ins.push({
        type: "pr",
        icon: "trendUp",
        label: "Volume Up",
        text: `<strong>${t.name}</strong> training volume is up <strong>${t.pct}%</strong> this month vs the same period last month.`,
      });
    else if (t.pct <= -10)
      ins.push({
        type: "trend-down",
        icon: "trendDown",
        label: "Volume Down",
        text: `<strong>${t.name}</strong> training volume dropped <strong>${Math.abs(t.pct)}%</strong> this month vs the same period last month.`,
      });
    else if (t.pct >= 0 && t.pct < 10)
      ins.push({
        type: "trend-up",
        icon: "arrowRight",
        label: "Steady",
        text: `<strong>${t.name}</strong> volume is similar to the same period last month (+${t.pct}%).`,
      });
  });

  if (store.sessions.length >= 5) {
    const dc = [0, 0, 0, 0, 0, 0, 0];
    store.sessions.forEach((s) => {
      dc[dateFromString(s.date).getDay()]++;
    });
    const max = Math.max(...dc),
      dayIdx = dc.indexOf(max);
    const days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    if (max >= 3)
      ins.push({
        type: "info",
        icon: "calendar",
        label: "Consistency",
        text: `You train most often on <strong>${days[dayIdx]}s</strong> (${max} sessions). Sticking to a schedule is one of the biggest predictors of long-term progress.`,
      });
  }

  const streak = computeStreak();
  if (streak >= 3)
    ins.push({
      type: "streak",
      icon: "flame",
      label: "On a streak",
      text: `You're on a <strong>${streak}-day</strong> logging streak. Keep it going.`,
    });
  else if (streak === 0 && store.sessions.length > 0)
    ins.push({
      type: "info",
      icon: "clock",
      label: "No recent activity",
      text: "No sessions logged in the past day or two.",
    });

  return ins;
}

function renderInsights() {
  renderMGGroupBtns();
  drawMGChart();
  const list = document.getElementById("insights-list");
  const ins = buildInsights();
  list.replaceChildren();
  if (ins.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent =
      "Log a few sessions across different exercises and dates — insights will appear here automatically.";
    list.appendChild(empty);
    return;
  }
  ins.forEach((insight) => {
    const card = document.createElement("div");
    card.className = `insight-card ${insight.type}`;
    const tag = document.createElement("div");
    tag.className = "insight-tag";
    tag.innerHTML = `${uiIcon(insight.icon, 14)}<span>${insight.label}</span>`;
    const text = document.createElement("div");
    text.className = "insight-text";
    text.innerHTML = insight.text;
    card.append(tag, text);
    list.appendChild(card);
  });
}

/* ═══════════════════════════════════════════
   PROFILE
══════════════════════════════════════════ */
const PROFILE_FIELDS = [
  { id: "p-weight", label: "Weight", ranges: { kg: [20, 500], lb: [44.1, 1102.3] } },
  { id: "p-height", label: "Height", ranges: { kg: [60, 250], lb: [23.6, 98.4] } },
  { id: "p-age", label: "Age", ranges: { kg: [5, 80], lb: [5, 80] }, whole: true },
];

function updateProfileUnitDisplay() {
  const units = document.getElementById("p-units").value;
  document.querySelector('label[for="p-weight"]').textContent =
    `Bodyweight (${units})`;
  document.getElementById("p-height-label").textContent =
    `Height (${units === "kg" ? "cm" : "in"})`;

  PROFILE_FIELDS.forEach((field) => {
    const [min, max] = field.ranges[units];
    const input = document.getElementById(field.id);
    input.min = min;
    input.max = max;
  });
}

function validateProfileFields(units = document.getElementById("p-units").value) {
  let firstInvalid = null;
  PROFILE_FIELDS.forEach((field) => {
    const input = document.getElementById(field.id);
    const error = document.getElementById(`${field.id}-error`);
    const text = input.value.trim();
    let message = "";
    const [min, max] = field.ranges[units];

    if (input.validity.badInput) {
      message = `Enter a valid ${field.label.toLowerCase()}.`;
    } else if (text !== "") {
      const value = Number(text);
      if (!Number.isFinite(value) || value < min || value > max) {
        message = `${field.label} must be between ${min} and ${max}.`;
      } else if (field.whole && !Number.isInteger(value)) {
        message = `${field.label} must be a whole number.`;
      }
    }

    error.textContent = message;
    if (message) {
      input.setAttribute("aria-invalid", "true");
      if (!firstInvalid) firstInvalid = input;
    } else {
      input.removeAttribute("aria-invalid");
    }
  });

  document.getElementById("save-profile-btn").disabled = !!firstInvalid;
  return firstInvalid;
}

function convertUnitValue(value, kind, fromUnits, toUnits) {
  if (value === null || fromUnits === toUnits) return value;
  let factor;
  if (kind === "weight") {
    factor = fromUnits === "kg" ? 2.2046226218 : 1 / 2.2046226218;
  } else {
    factor = fromUnits === "kg" ? 1 / 2.54 : 2.54;
  }
  return Math.round(value * factor * 10) / 10;
}

function handleProfileUnitChange() {
  const unitsInput = document.getElementById("p-units");
  const fromUnits = store.profile.units || "kg";
  const toUnits = unitsInput.value;
  if (fromUnits === toUnits) return;

  const invalidField = validateProfileFields(fromUnits);
  if (invalidField) {
    unitsInput.value = fromUnits;
    updateProfileUnitDisplay();
    validateProfileFields();
    invalidField.focus();
    toast("Correct the profile fields before changing units.");
    return;
  }

  const targetUnits = toUnits === "lb" ? "pounds and inches" : "kilograms and centimeters";
  if (!confirm(`Convert your saved measurements and workout weights to ${targetUnits}?`)) {
    unitsInput.value = fromUnits;
    updateProfileUnitDisplay();
    validateProfileFields();
    return;
  }

  const weightText = document.getElementById("p-weight").value.trim();
  const heightText = document.getElementById("p-height").value.trim();
  const ageText = document.getElementById("p-age").value.trim();
  store.sessions = store.sessions.map((session) => ({
    ...session,
    sets: session.sets.map((set) => ({
      ...set,
      weight: convertUnitValue(set.weight, "weight", fromUnits, toUnits),
    })),
  }));
  store.profile = {
    weight: convertUnitValue(
      weightText === "" ? null : Number(weightText),
      "weight",
      fromUnits,
      toUnits,
    ),
    height: convertUnitValue(
      heightText === "" ? null : Number(heightText),
      "height",
      fromUnits,
      toUnits,
    ),
    age: ageText === "" ? null : Number(ageText),
    sex: document.getElementById("p-sex").value,
    units: toUnits,
  };
  closeOverlay();
  document.querySelectorAll("#set-rows .w-input").forEach((input) => {
    const value = input.value.trim();
    const numericValue = value === "" ? null : Number(value);
    if (numericValue !== null && Number.isFinite(numericValue)) {
      input.value = convertUnitValue(numericValue, "weight", fromUnits, toUnits);
    }
    input.max = toUnits === "lb" ? 22046.2 : 10000;
    input.placeholder = U();
  });
  renumberRows();
  updateProfileUnitDisplay();
  loadProfileForm();
  renderPrevBanner();
  renderExistingSessionBanner();
  renderHistory();
  save();
  toast("Measurements and workout weights converted.");
}

PROFILE_FIELDS.forEach((field) => {
  const input = document.getElementById(field.id);
  input.addEventListener("input", () => validateProfileFields());
  input.addEventListener("change", () => validateProfileFields());
});

function loadProfileForm() {
  const p = store.profile;
  document.getElementById("p-weight").value = p.weight ?? "";
  document.getElementById("p-height").value = p.height ?? "";
  document.getElementById("p-age").value = p.age ?? "";
  document.getElementById("p-sex").value = p.sex || "m";
  document.getElementById("p-units").value = p.units || "kg";
  updateProfileUnitDisplay();
  validateProfileFields();
  renderProfileSummary();
}

document.getElementById("p-units")
  .addEventListener("change", handleProfileUnitChange);

function renderProfileSummary() {
  const profile = store.profile;
  const units = profile.units === "lb" ? "lb" : "kg";
  const heightUnit = units === "lb" ? "in" : "cm";
  document.getElementById("profile-stat-weight").textContent =
    profile.weight == null ? "Not set" : `${fmt(Number(profile.weight))} ${units}`;
  document.getElementById("profile-stat-height").textContent =
    profile.height == null ? "Not set" : `${fmt(Number(profile.height))} ${heightUnit}`;
  document.getElementById("profile-stat-age").textContent =
    profile.age == null ? "Not set" : `${profile.age} years`;
  document.getElementById("profile-stat-sex").textContent =
    profile.sex === "f" ? "Female" : "Male";
  document.getElementById("profile-stat-units").textContent =
    units === "lb" ? "lb / in" : "kg / cm";
}

function profileFormIsDirty() {
  const profile = store.profile;
  const values = PROFILE_FIELDS.map((field) => {
    const input = document.getElementById(field.id);
    if (input.validity.badInput) return NaN;
    const text = input.value.trim();
    return text === "" ? null : Number(text);
  });
  return values.some((value, index) =>
    Number.isNaN(value) || value !== profile[["weight", "height", "age"][index]],
  ) ||
    document.getElementById("p-sex").value !== profile.sex ||
    document.getElementById("p-units").value !== profile.units;
}

function setProfileEditMode(open) {
  if (!open && profileFormIsDirty() &&
      !confirm("Discard your unsaved stats changes?")) return false;
  if (!open) loadProfileForm();

  document.getElementById("profile-display").classList.toggle("hidden", open);
  document.getElementById("profile-edit-panel").classList.toggle("hidden", !open);
  const button = document.getElementById("profile-edit-toggle");
  button.innerHTML = uiIcon(open ? "close" : "settings", 18);
  button.title = open ? "Close stats editor" : "Edit stats";
  button.setAttribute("aria-label", button.title);
  button.setAttribute("aria-expanded", String(open));
  requestAnimationFrame(updateAppScrollCue);
  return true;
}

document.getElementById("profile-edit-toggle")
  .addEventListener("click", () => {
    const open = !document.getElementById("profile-edit-panel").classList.contains("hidden");
    if (open) {
      setProfileEditMode(false);
    } else {
      loadProfileForm();
      setProfileEditMode(true);
    }
  });
document.getElementById("cancel-profile-edit")
  .addEventListener("click", () => setProfileEditMode(false));

function saveProfile() {
  const invalidField = validateProfileFields();
  if (invalidField) {
    toast("Please correct the highlighted profile fields.");
    invalidField.focus();
    return;
  }

  const weightText = document.getElementById("p-weight").value.trim();
  const heightText = document.getElementById("p-height").value.trim();
  const ageText = document.getElementById("p-age").value.trim();
  const weight = weightText === "" ? null : Number(weightText);
  const height = heightText === "" ? null : Number(heightText);
  const age = ageText === "" ? null : Number(ageText);

  store.profile = {
    weight,
    height,
    age,
    sex: document.getElementById("p-sex").value,
    units: document.getElementById("p-units").value
  };
  setProfileEditMode(false);
  save();
  toast("Profile saved");
}

document.getElementById("save-profile-btn")
  .addEventListener("click", saveProfile);

document.getElementById("reset-profile-btn")
  .addEventListener("click", () => {
    if (!confirm("Are you sure you want to reset your profile?")) return;
    const units = store.profile.units || "kg";
    document.getElementById("p-weight").value = "";
    document.getElementById("p-height").value = "";
    document.getElementById("p-age").value = "";
    document.getElementById("p-sex").value = "m";
    document.getElementById("p-units").value = units;
    updateProfileUnitDisplay();
    validateProfileFields();
    store.profile = {
      weight: null,
      height: null,
      age: null,
      sex: "m",
      units
    };
    setProfileEditMode(false);
    save();
    toast("Profile reset");
  });

/* ═══════════════════════════════════════════
   USER CHIP + DROPDOWN + EDIT PROFILE MODAL
══════════════════════════════════════════ */
function setChip(username) {
  document.getElementById("user-avatar").textContent =
    (username || "?")[0].toUpperCase();
  document.getElementById("user-name").textContent = username || "—";
  document.getElementById("edit-name").value = username || "";
}

document.getElementById("user-chip").addEventListener("click", (e) => {
  e.stopPropagation();
  const menu = document.getElementById("user-menu");
  const open = menu.classList.contains("hidden");
  menu.classList.toggle("hidden", !open);
  e.currentTarget.setAttribute("aria-expanded", String(open));
});
function closeUserMenu() {
  document.getElementById("user-menu").classList.add("hidden");
  document.getElementById("user-chip").setAttribute("aria-expanded", "false");
}
document.addEventListener("click", closeUserMenu);
document.getElementById("menu-stats").addEventListener("click", () => {
  if (!setProfileEditMode(false)) return;
  closeUserMenu();
  showView("profile");
  document.getElementById("app-shell").scrollTo({ top: 0, behavior: "smooth" });
  document.querySelector("#view-profile .card-title").focus();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !document.getElementById("user-menu").classList.contains("hidden")) {
    closeUserMenu();
    document.getElementById("user-chip").focus();
  }
});

let _modalReturnFocus = null;
function closeEditModal() {
  document.getElementById("edit-modal").classList.add("hidden");
  if (_modalReturnFocus instanceof HTMLElement) _modalReturnFocus.focus();
}
document.getElementById("menu-edit").addEventListener("click", () => {
  closeUserMenu();
  document.getElementById("edit-error").textContent = "";
  document.getElementById("edit-pass").value = "";
  _modalReturnFocus = document.getElementById("user-chip");
  document.getElementById("edit-modal").classList.remove("hidden");
  document.getElementById("edit-name").focus();
});
document.getElementById("edit-cancel").addEventListener("click", closeEditModal);
document.getElementById("edit-modal").addEventListener("click", (e) => {
  if (e.target === document.getElementById("edit-modal")) closeEditModal();
});
document.addEventListener("keydown", (e) => {
  const modal = document.getElementById("edit-modal");
  if (modal.classList.contains("hidden")) return;
  if (e.key === "Escape") {
    closeEditModal();
    return;
  }
  if (e.key === "Tab") {
    const controls = [...modal.querySelectorAll("input, button")];
    if (e.shiftKey && document.activeElement === controls[0]) {
      e.preventDefault();
      controls[controls.length - 1].focus();
    } else if (!e.shiftKey && document.activeElement === controls[controls.length - 1]) {
      e.preventDefault();
      controls[0].focus();
    }
  }
});

document.getElementById("edit-save").addEventListener("click", async () => {
  const btn = document.getElementById("edit-save");
  const errEl = document.getElementById("edit-error");
  const name = document.getElementById("edit-name").value.trim();
  const pass = document.getElementById("edit-pass").value;
  errEl.textContent = "";
  if (!/^[A-Za-z0-9_. -]{4,20}$/.test(name)) {
    errEl.textContent = "Name must be 4–20 characters. Use letters, numbers, spaces, periods, underscores, or hyphens.";
    return;
  }
  if (pass) {
    if ([...pass].length < 4) {
      errEl.textContent = "Please use at least 4 characters for your password.";
      return;
    }
    if (new TextEncoder().encode(pass).length > 72) {
      errEl.textContent = "That password is too long. Please choose a shorter one.";
      return;
    }
  }
  btn.disabled = true;
  btn.textContent = "Saving…";
  try {
    const res = await fetch("api/account.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, password: pass }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      errEl.textContent = data.error || "Could not save changes.";
    } else {
      setChip(data.user.username);
      closeEditModal();
      toast("Profile updated");
    }
  } catch (error) {
    console.error("Account update failed:", error);
    errEl.textContent = "Network error — is XAMPP running?";
  } finally {
    btn.disabled = false;
    btn.textContent = "Save changes";
  }
});

document.getElementById("menu-logout").addEventListener("click", async () => {
  try {
    const res = await fetch("api/logout.php", { method: "POST" });
    if (!res.ok) throw new Error("Logout request failed.");
  } catch (error) {
    console.error("Logout request failed:", error);
    toast("Could not log out. Please try again.");
    return;
  }
  window.location.href = "login.php";
});

document.getElementById("app-retry").addEventListener("click", () => {
  window.location.reload();
});
document.getElementById("sync-retry").addEventListener("click", () => {
  syncToDB(true);
});

/* ═══════════════════════════════════════════
   INIT — load authenticated account data
══════════════════════════════════════════ */
async function initApp() {
  let sessionData;
  try {
    const res = await fetch("api/session.php");
    sessionData = await res.json();
    if (!res.ok) throw new Error("Could not check the login session.");
  } catch (error) {
    console.error("Session check failed:", error);
    showLoadError("Could not connect to the server. Check XAMPP and retry.");
    return;
  }
  if (!sessionData.logged_in) {
    window.location.href = "login.php";
    return;
  }
  if (!sessionData.user || !sessionData.user.id) {
    showLoadError("The server returned an invalid account. Please log in again.");
    return;
  }

  _userId = sessionData.user.id;
  setChip(sessionData.user.username);

  let data;
  try {
    const res = await fetch("api/data.php");
    data = await res.json();
    if (!res.ok || !data.ok || !data.store ||
        !Array.isArray(data.store.exercises) ||
        !Array.isArray(data.store.sessions)) {
      throw new Error(data.error || "Could not load workout data.");
    }
  } catch (error) {
    console.error("Workout data load failed:", error);
    showLoadError("Could not load your workouts. Your account data was not changed. Retry when the server is available.");
    return;
  }

  store = data.store;
  store.profile = sessionData.user.profile;
  _dbReady = true;
  let importedLegacy = false;
  if (store.exercises.length === 0 && store.sessions.length === 0) {
    const legacy = readLegacyStore();
    if (legacy && (legacy.exercises.length > 0 || legacy.sessions.length > 0) &&
        confirm("Import old workout data from this browser? It may belong to another account.")) {
      store = legacy;
      store.profile = sessionData.user.profile;
      importedLegacy = true;
    }
  }
  saveLocalStore();

  document.getElementById("app-loading").classList.add("hidden");
  document.getElementById("app-shell").classList.remove("hidden");
  if (importedLegacy) syncToDB();
  document.getElementById("log-date").value = localDateString(new Date());
  populateExerciseSelects();
  resetSetBlocks();
  loadProfileForm();
  renderDashboard();
  requestAnimationFrame(updateAppScrollCue);
}

initApp();
