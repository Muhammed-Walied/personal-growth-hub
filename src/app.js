import { ICONS, MERN_ICONS } from "./data/icons.js";
import { PILLARS, WEEKS, RESOURCES, ALL_TASKS } from "./data/pillars.js";
import {
  MERN_LANES,
  ALL_MERN_BLOCKS,
  getLessonUrl,
} from "./data/mernRoadmap.js";
import {
  ENGLISH_LANES,
  ALL_ENGLISH_BLOCKS,
  getEnglishLessonUrl,
} from "./data/englishRoadmap.js";
import {
  JOURNEY_DAYS,
  TASK_XP,
  todayISO,
  shiftISO,
  formatArabicDate,
  defaultState,
  loadState,
  saveState,
  getDayLog,
  ensureDayLog,
  countTaskDays,
  computeStreak,
  computeActiveDays,
  computeTotalXp,
  computeBestWpm,
  loadSyncConfig,
  saveSyncConfig,
  pushStateToGist,
  pullStateFromGist,
} from "./state/storage.js";

let state = loadState();
let selectedDate = todayISO();
let activeRoadmapKind = "mern";
let activeBlockId = null;

function getRoadmapMeta(kind) {
  if (kind === "english") {
    return {
      kind: "english",
      lanes: ENGLISH_LANES,
      blocks: ALL_ENGLISH_BLOCKS,
      statusMap: state.engStatus,
      subtopicsMap: state.engSubtopics,
      getFilter: () => state.engFilter,
      setFilter: (v) => {
        state.engFilter = v;
      },
      getLayout: () => state.engLayout,
      setLayout: (v) => {
        state.engLayout = v;
      },
      getUrl: getEnglishLessonUrl,
    };
  }
  return {
    kind: "mern",
    lanes: MERN_LANES,
    blocks: ALL_MERN_BLOCKS,
    statusMap: state.mernStatus,
    subtopicsMap: state.mernSubtopics,
    getFilter: () => state.mernFilter,
    setFilter: (v) => {
      state.mernFilter = v;
    },
    getLayout: () => state.mernLayout,
    setLayout: (v) => {
      state.mernLayout = v;
    },
    getUrl: getLessonUrl,
  };
}

function getBlockStatus(kind, id) {
  return getRoadmapMeta(kind).statusMap[id] || "todo";
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Toast
let toastTimer = null;
const toastEl = document.getElementById("toast");
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.dataset.visible = "true";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.dataset.visible = "false";
  }, 2400);
}

// Theme
const iconSun = document.getElementById("iconSun");
const iconMoon = document.getElementById("iconMoon");
function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const isDark = state.theme === "dark";
  iconSun.hidden = !isDark;
  iconMoon.hidden = isDark;
}

document.getElementById("themeToggleBtn").addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  applyTheme();
  saveState(state);
});

// Core Elements
const selectedDateLabel = document.getElementById("selectedDateLabel");
const datePickerInput = document.getElementById("datePickerInput");
const jumpTodayBtn = document.getElementById("jumpTodayBtn");
const nextDayBtn = document.getElementById("nextDayBtn");
const activityStripEl = document.getElementById("activityStrip");
const mainContent = document.getElementById("mainContent");
const dailyNoteInput = document.getElementById("dailyNoteInput");
const noteStatus = document.getElementById("noteStatus");
const pillarFilterBar = document.getElementById("pillarFilterBar");

function renderActivityStrip() {
  const today = todayISO();
  const cells = [];
  for (let offset = -13; offset <= 0; offset += 1) {
    const iso = shiftISO(today, offset);
    const dayNum = Number(iso.split("-")[2]);
    const log = getDayLog(state, iso);
    const done = Object.values(log.tasks || {}).filter(Boolean).length;
    const level =
      done >= Math.ceil(ALL_TASKS.length * 0.6)
        ? "full"
        : done > 0
          ? "partial"
          : "none";
    const title = `${formatArabicDate(iso)}: ${done} / ${ALL_TASKS.length} مهام`;
    cells.push(
      `<button type="button" class="day-cell num" data-pick-date="${iso}" data-level="${level}" data-selected="${iso === selectedDate}" title="${escapeHtml(title)}" aria-label="${escapeHtml(title)}">${dayNum}</button>`,
    );
  }
  activityStripEl.innerHTML = cells.join("");
}

function updateHeaderStats() {
  const today = todayISO();
  selectedDateLabel.textContent = formatArabicDate(selectedDate);
  datePickerInput.value = selectedDate;
  datePickerInput.max = today;
  jumpTodayBtn.hidden = selectedDate === today;
  nextDayBtn.disabled = selectedDate >= today;

  const log = getDayLog(state, selectedDate);
  const dayTasks = log.tasks || {};
  const scopePillars =
    state.pillarFilter === "all"
      ? PILLARS
      : PILLARS.filter((p) => p.id === state.pillarFilter);
  const scopeTasks = scopePillars.flatMap((p) => p.tasks);
  const doneCount = scopeTasks.filter((t) => dayTasks[t.id]).length;
  const total = scopeTasks.length;
  const pct = total ? Math.round((doneCount / total) * 100) : 0;

  document.getElementById("dailyLabel").textContent =
    selectedDate === today
      ? "إنجاز اليوم"
      : `إنجاز ${formatArabicDate(selectedDate)}`;
  document.getElementById("dailyCount").textContent = `${doneCount} / ${total}`;
  document.getElementById("dailyPercent").textContent = `${pct}%`;
  document.getElementById("dailyProgressFill").style.transform =
    `scaleX(${pct / 100})`;
  document
    .getElementById("dailyProgressBar")
    .setAttribute("aria-valuenow", String(pct));

  document.getElementById("journeyPill").textContent =
    `${computeActiveDays(state)} / ${JOURNEY_DAYS} يوم`;
  const streak = computeStreak(state);
  document.getElementById("streakPill").textContent =
    `سلسلة: ${streak} ${streak === 1 ? "يوم" : "أيام"}`;
  document.getElementById("xpPill").textContent = `${computeTotalXp(state)} XP`;

  dailyNoteInput.value = log.note || "";

  PILLARS.forEach((p) => {
    const pDone = p.tasks.filter((t) => dayTasks[t.id]).length;
    const pPct = p.tasks.length
      ? Math.round((pDone / p.tasks.length) * 100)
      : 0;
    const fill = document.getElementById(`pillar-fill-${p.id}`);
    const count = document.getElementById(`pillar-count-${p.id}`);
    if (fill) fill.style.transform = `scaleX(${pPct / 100})`;
    if (count) count.textContent = `${pDone}/${p.tasks.length}`;
  });

  renderActivityStrip();
}

function syncBlockStatusFromSubtopics(kind, bid) {
  const rm = getRoadmapMeta(kind);
  const block = rm.blocks.find((x) => x.id === bid);
  if (!block) return;
  const subMap = rm.subtopicsMap[bid] || {};
  const done = block.subtopics.filter((_, i) => subMap[i]).length;
  if (done === block.subtopics.length) rm.statusMap[bid] = "known";
  else if (done > 0) rm.statusMap[bid] = "learning";
  else if (rm.statusMap[bid] === "known" || rm.statusMap[bid] === "learning")
    rm.statusMap[bid] = "todo";
}

function getMonthRangeLabel(b) {
  const endM = b.start + b.span - 1;
  return b.span === 1 ? `شهر ${b.start}` : `شهر ${b.start}-${endM}`;
}

function renderRoadmapView(kind) {
  const rm = getRoadmapMeta(kind);
  const curFilter = rm.getFilter();
  const curLayout = rm.getLayout();
  const totalB = rm.blocks.length;
  const knownB = rm.blocks.filter(
    (b) => getBlockStatus(kind, b.id) === "known",
  ).length;
  const learningB = rm.blocks.filter(
    (b) => getBlockStatus(kind, b.id) === "learning",
  ).length;
  const todoB = totalB - knownB - learningB;

  const totalLessons = rm.blocks.reduce(
    (acc, b) => acc + b.subtopics.length,
    0,
  );
  const doneLessons = rm.blocks.reduce((acc, b) => {
    const m = rm.subtopicsMap[b.id] || {};
    return acc + b.subtopics.filter((_, i) => m[i]).length;
  }, 0);
  const pct = totalLessons ? Math.round((doneLessons / totalLessons) * 100) : 0;

  let bodyHtml = "";
  if (curLayout === "syllabus") {
    bodyHtml = `<div class="syllabus-grid">${rm.lanes
      .map((lane) => {
        const laneTotalL = lane.blocks.reduce(
          (a, b) => a + b.subtopics.length,
          0,
        );
        const laneDoneL = lane.blocks.reduce((a, b) => {
          const m = rm.subtopicsMap[b.id] || {};
          return a + b.subtopics.filter((_, i) => m[i]).length;
        }, 0);

        const groupsHtml = lane.blocks
          .map((b, bIdx) => {
            const st = getBlockStatus(kind, b.id);
            if (curFilter !== "all" && st !== curFilter) return "";
            const subMap = rm.subtopicsMap[b.id] || {};
            const subDone = b.subtopics.filter((_, i) => subMap[i]).length;
            return `
          <div class="syllabus-group">
            <div class="syllabus-group-head">
              <button type="button" class="syllabus-group-title ltr" data-rm-kind="${kind}" data-mern-block="${b.id}" style="text-align:right;">${bIdx + 1}. ${escapeHtml(b.title)}</button>
              <div style="display:flex;align-items:center;gap:6px;">
                <span class="tip-badge">${escapeHtml(getMonthRangeLabel(b))}</span>
                <span class="tip-badge num ltr">${subDone}/${b.subtopics.length} درس</span>
              </div>
            </div>
            <ul class="syllabus-lessons">
              ${b.subtopics
                .map((topic, idx) => {
                  const isChecked = Boolean(subMap[idx]);
                  const lessonUrl = rm.getUrl(b, topic);
                  return `
                  <li class="syllabus-lesson" data-done="${isChecked}">
                    <input type="checkbox" id="syl-${kind}-${b.id}-${idx}" data-rm-kind="${kind}" data-syl-block="${b.id}" data-syl-idx="${idx}" ${isChecked ? "checked" : ""}>
                    <label for="syl-${kind}-${b.id}-${idx}" class="ltr">${escapeHtml(topic)}</label>
                    <a href="${escapeHtml(lessonUrl)}" target="_blank" rel="noopener noreferrer" class="lesson-link" title="افتح شرح الدرس">
                      <span>اقرأ</span>
                      ${ICONS.external}
                    </a>
                  </li>
                `;
                })
                .join("")}
            </ul>
          </div>
        `;
          })
          .join("");
        if (!groupsHtml.trim()) return "";
        return `
        <section class="syllabus-lane">
          <div class="syllabus-lane-head">
            <div class="pillar-title-wrap">
              <span class="lane-icon lane-icon--${lane.id}" style="width:28px;height:28px;" aria-hidden="true">${MERN_ICONS[lane.id]}</span>
              <div>
                <h2 class="pillar-title ltr">${escapeHtml(lane.title)}</h2>
                <p class="pillar-subtitle ltr">${escapeHtml(lane.sub)}</p>
              </div>
            </div>
            <span class="lane-stat num ltr">${laneDoneL} / ${laneTotalL} درس</span>
          </div>
          ${groupsHtml}
        </section>
      `;
      })
      .join("")}</div>`;
  } else {
    const lanesHtml = rm.lanes
      .map((lane) => {
        const laneTotalL = lane.blocks.reduce(
          (a, b) => a + b.subtopics.length,
          0,
        );
        const laneDoneL = lane.blocks.reduce((a, b) => {
          const m = rm.subtopicsMap[b.id] || {};
          return a + b.subtopics.filter((_, i) => m[i]).length;
        }, 0);

        const blocksHtml = lane.blocks
          .map((b, bIdx) => {
            const st = getBlockStatus(kind, b.id);
            const dimmed = curFilter !== "all" && st !== curFilter;
            const badge =
              st === "known"
                ? ICONS.check
                : st === "learning"
                  ? MERN_ICONS.play
                  : "";
            const subMap = rm.subtopicsMap[b.id] || {};
            const subDone = b.subtopics.filter((_, i) => subMap[i]).length;
            const ratio = b.subtopics.length ? subDone / b.subtopics.length : 0;
            const firstTwo = b.subtopics
              .slice(0, 2)
              .map((s) => s.split("(")[0].trim())
              .join(" · ");
            return `
          <button type="button"
            class="skill-block skill-block--${lane.id}-${b.grade}"
            style="grid-column:${b.start} / span ${b.span};grid-row:${b.row};"
            data-rm-kind="${kind}"
            data-mern-block="${b.id}"
            data-status="${st}"
            data-dimmed="${dimmed}"
            title="${escapeHtml(b.subtopics.join(" | "))}">
            ${badge ? `<span class="skill-status-badge" aria-hidden="true">${badge}</span>` : ""}
            <span class="skill-block-title ltr">${bIdx + 1}. ${escapeHtml(b.title)}</span>
            <span class="skill-block-sub ltr">${subDone}/${b.subtopics.length} درس — ${escapeHtml(firstTwo)}</span>
            <span class="skill-block-bar" aria-hidden="true"><span class="skill-block-bar-fill" style="transform:scaleX(${ratio})"></span></span>
          </button>
        `;
          })
          .join("");
        return `
        <section class="swimlane" aria-label="${escapeHtml(lane.title)}">
          <div class="lane-head">
            <span class="lane-icon lane-icon--${lane.id}" aria-hidden="true">${MERN_ICONS[lane.id]}</span>
            <h2 class="lane-title ltr">${escapeHtml(lane.title)}</h2>
            <p class="lane-sub ltr">${escapeHtml(lane.sub)}</p>
            <span class="lane-stat num ltr">${laneDoneL} / ${laneTotalL} درس</span>
          </div>
          <div class="lane-grid">${blocksHtml}</div>
        </section>
      `;
      })
      .join("");

    bodyHtml = `
      <div class="board-scroll">
        <div class="board-canvas">
          <div class="timeline-axis" aria-hidden="true">
            <div></div>
            <div class="month-node-wrap"><span class="month-node month-node--q1"><span>شهر 1</span><span class="ltr">M1</span></span></div>
            <div class="month-node-wrap"><span class="month-node month-node--q1"><span>شهر 2</span><span class="ltr">M2</span></span></div>
            <div class="month-node-wrap"><span class="month-node month-node--q1"><span>شهر 3</span><span class="ltr">M3</span></span></div>
            <div class="month-node-wrap"><span class="month-node month-node--q2"><span>شهر 4</span><span class="ltr">M4</span></span></div>
            <div class="month-node-wrap"><span class="month-node month-node--q2"><span>شهر 5</span><span class="ltr">M5</span></span></div>
            <div class="month-node-wrap"><span class="month-node month-node--q2"><span>شهر 6</span><span class="ltr">M6</span></span></div>
          </div>
          <div class="swimlanes-wrap">
            <div class="column-stripes" aria-hidden="true">
              <div class="stripe-col"></div><div class="stripe-col"></div><div class="stripe-col"></div>
              <div class="stripe-col"></div><div class="stripe-col"></div><div class="stripe-col"></div><div class="stripe-col"></div>
            </div>
            ${lanesHtml}
          </div>
        </div>
      </div>
    `;
  }

  mainContent.innerHTML = `
    <div class="mern-controls">
      <div class="tab-group" role="tablist" aria-label="تبديل شكل الخريطة">
        <button type="button" class="tab-btn" role="tab" aria-selected="${curLayout === "board"}" data-rm-kind="${kind}" data-mern-layout="board">خريطة المسارات</button>
        <button type="button" class="tab-btn" role="tab" aria-selected="${curLayout === "syllabus"}" data-rm-kind="${kind}" data-mern-layout="syllabus">الدروس التفصيلية (${doneLessons}/${totalLessons})</button>
      </div>
      <div class="tab-group" role="tablist" aria-label="تصفية الخريطة">
        <button type="button" class="tab-btn" role="tab" aria-selected="${curFilter === "all"}" data-rm-kind="${kind}" data-mern-filter="all">الكل (${totalB})</button>
        <button type="button" class="tab-btn" role="tab" aria-selected="${curFilter === "todo"}" data-rm-kind="${kind}" data-mern-filter="todo">اللي لسه هتعلمه (${todoB})</button>
        <button type="button" class="tab-btn" role="tab" aria-selected="${curFilter === "learning"}" data-rm-kind="${kind}" data-mern-filter="learning">قيد التعلم (${learningB})</button>
        <button type="button" class="tab-btn" role="tab" aria-selected="${curFilter === "known"}" data-rm-kind="${kind}" data-mern-filter="known">عارفها (${knownB})</button>
      </div>
      <div class="mern-progress-inline">
        <span>الجاهزية:</span>
        <div class="progress-track"><div class="progress-fill" style="transform:scaleX(${pct / 100})"></div></div>
        <span class="num ltr">${pct}%</span>
      </div>
    </div>
    ${bodyHtml}
  `;
}

function renderMain() {
  pillarFilterBar.hidden = state.view !== "daily";

  if (state.view === "mern" || state.view === "english") {
    renderRoadmapView(state.view);
    updateHeaderStats();
    return;
  }

  if (state.view === "weeks") {
    mainContent.innerHTML = `<div class="weeks-grid">${WEEKS.map(
      (w) => `
      <article class="week-panel">
        <div class="week-head">
          <h2 class="week-title">${escapeHtml(w.range)}</h2>
          <span class="pill pill-sky">${escapeHtml(w.phase)}</span>
        </div>
        <ul class="week-list">
          ${w.items.map(([k, v]) => `<li><strong>${escapeHtml(k)}</strong> ${escapeHtml(v)}</li>`).join("")}
        </ul>
      </article>
    `,
    ).join("")}</div>`;
    updateHeaderStats();
    return;
  }

  if (state.view === "resources") {
    mainContent.innerHTML = `<div class="resources-grid">${RESOURCES.map(
      (g) => `
      <section class="resource-group">
        <div class="resource-group-head">
          <span class="pillar-icon pillar-icon--${g.id}" aria-hidden="true">${ICONS[g.id]}</span>
          <h2 class="week-title">${escapeHtml(g.title)}</h2>
        </div>
        <ul class="resource-items">
          ${g.items
            .map(
              (item) => `
            <li class="resource-row">
              <div class="resource-info">
                <span class="resource-name ltr">${escapeHtml(item.name)}</span>
                <span class="resource-note">${escapeHtml(item.note)}</span>
              </div>
              <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="resource-link">
                <span>فتح</span>
                ${ICONS.external}
              </a>
            </li>
          `,
            )
            .join("")}
        </ul>
      </section>
    `,
    ).join("")}</div>`;
    updateHeaderStats();
    return;
  }

  const log = getDayLog(state, selectedDate);
  const dayTasks = log.tasks || {};
  const { bestEn, bestAr } = computeBestWpm(state);
  const visiblePillars =
    state.pillarFilter === "all"
      ? PILLARS
      : PILLARS.filter((p) => p.id === state.pillarFilter);

  mainContent.innerHTML = `<div class="pillars-stack">${visiblePillars
    .map((p) => {
      const pDone = p.tasks.filter((t) => dayTasks[t.id]).length;
      const pPct = p.tasks.length
        ? Math.round((pDone / p.tasks.length) * 100)
        : 0;

      const tasksHtml = p.tasks
        .map((t) => {
          const isDone = Boolean(dayTasks[t.id]);
          const days = countTaskDays(state, t.id);
          return `
        <li class="task-item" data-done="${isDone}">
          <div class="task-row">
            <span class="task-check-wrap">
              <input type="checkbox" class="task-checkbox" id="chk-${t.id}" data-task-id="${t.id}" ${isDone ? "checked" : ""} aria-label="${escapeHtml(t.title)}">
              <span class="task-check-icon" aria-hidden="true">${ICONS.check}</span>
            </span>
            <div class="task-content">
              <div class="task-title-line">
                <label class="task-label" for="chk-${t.id}">${escapeHtml(t.title)}</label>
                <span class="tip-badge">${escapeHtml(t.tip)}</span>
                <span class="days-badge num" id="days-${t.id}" ${days === 0 ? "hidden" : ""}>${days > 0 ? `${days} ${days === 1 ? "يوم" : "أيام"}` : ""}</span>
              </div>
              <p class="task-desc">${escapeHtml(t.desc)}</p>
            </div>
            ${t.url ? `<a href="${escapeHtml(t.url)}" target="_blank" rel="noopener noreferrer" class="resource-link"><span class="ltr">${escapeHtml(t.linkLabel)}</span>${ICONS.external}</a>` : ""}
          </div>
        </li>
      `;
        })
        .join("");

      const wpmHtml = p.hasWpmLogger
        ? `
      <div class="wpm-bar">
        <div class="wpm-field">
          <label class="wpm-label" for="wpmEnInput">سرعة الإنجليزي اليوم (WPM)</label>
          <input class="wpm-input num ltr" id="wpmEnInput" type="number" min="0" max="250" placeholder="e.g. 45" value="${escapeHtml(log.wpmEn || "")}">
        </div>
        <div class="wpm-field">
          <label class="wpm-label" for="wpmArInput">سرعة العربي اليوم (WPM)</label>
          <input class="wpm-input num ltr" id="wpmArInput" type="number" min="0" max="200" placeholder="e.g. 32" value="${escapeHtml(log.wpmAr || "")}">
        </div>
        <div class="wpm-best" id="wpmBestBox">
          <span class="pill pill-sky num ltr">أعلى إنجليزي: ${bestEn} WPM</span>
          <span class="pill pill-amber num ltr">أعلى عربي: ${bestAr} WPM</span>
        </div>
      </div>
    `
        : "";

      return `
      <section class="pillar-section">
        <div class="pillar-header">
          <div class="pillar-title-wrap">
            <span class="pillar-icon pillar-icon--${p.id}" aria-hidden="true">${ICONS[p.id]}</span>
            <div>
              <h2 class="pillar-title">${escapeHtml(p.title)}</h2>
              <p class="pillar-subtitle">${escapeHtml(p.subtitle)}</p>
            </div>
          </div>
          <div class="pillar-progress-mini">
            <span class="num ltr" id="pillar-count-${p.id}" style="font-size:0.8125rem;color:var(--text-secondary);font-weight:700;">${pDone}/${p.tasks.length}</span>
            <div class="progress-track">
              <div class="progress-fill" id="pillar-fill-${p.id}" style="transform:scaleX(${pPct / 100})"></div>
            </div>
          </div>
        </div>
        <ul class="task-list">${tasksHtml}</ul>
        ${wpmHtml}
      </section>
    `;
    })
    .join("")}</div>`;

  updateHeaderStats();
}

// Date Navigation
function setSelectedDate(iso) {
  const today = todayISO();
  selectedDate = iso > today ? today : iso;
  renderMain();
}

document
  .getElementById("prevDayBtn")
  .addEventListener("click", () => setSelectedDate(shiftISO(selectedDate, -1)));
nextDayBtn.addEventListener("click", () => {
  if (selectedDate < todayISO()) setSelectedDate(shiftISO(selectedDate, 1));
});
jumpTodayBtn.addEventListener("click", () => setSelectedDate(todayISO()));
datePickerInput.addEventListener("change", (e) => {
  if (e.target.value) setSelectedDate(e.target.value);
});
activityStripEl.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-pick-date]");
  if (btn) setSelectedDate(btn.dataset.pickDate);
});

// Tabs
document.querySelectorAll("[data-view]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.view = btn.dataset.view;
    document
      .querySelectorAll("[data-view]")
      .forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
    saveState(state);
    renderMain();
  });
});

document.querySelectorAll("[data-pillar]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.pillarFilter = btn.dataset.pillar;
    document
      .querySelectorAll("[data-pillar]")
      .forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
    saveState(state);
    renderMain();
  });
});

// Inspector Drawer
const inspectorDrawer = document.getElementById("inspectorDrawer");
const drawerTitle = document.getElementById("drawerTitle");
const drawerMeta = document.getElementById("drawerMeta");
const statusPicker = document.getElementById("statusPicker");
const subtopicList = document.getElementById("subtopicList");
const projectBox = document.getElementById("projectBox");
const inspectorResList = document.getElementById("inspectorResList");

function renderInspector(kind, blockId) {
  const rm = getRoadmapMeta(kind);
  const b = rm.blocks.find((x) => x.id === blockId);
  if (!b) return;
  activeRoadmapKind = kind;
  activeBlockId = blockId;
  const st = getBlockStatus(kind, blockId);
  drawerTitle.textContent = b.title;
  const endM = b.start + b.span - 1;
  const mRange =
    b.span === 1 ? `الشهر ${b.start}` : `الشهر ${b.start} إلى ${endM}`;
  drawerMeta.textContent = `${b.laneTitle} (${b.laneSub}) | ${mRange}${b.level ? ` | ${b.level}` : ""}`;

  statusPicker.querySelectorAll(".status-opt").forEach((btn) => {
    btn.dataset.selected = String(btn.dataset.val === st);
  });

  const subMap = rm.subtopicsMap[blockId] || {};
  subtopicList.innerHTML = b.subtopics
    .map(
      (t, idx) => `
    <li class="subtopic-item">
      <input type="checkbox" id="msub-${idx}" data-msub-idx="${idx}" ${subMap[idx] ? "checked" : ""}>
      <label for="msub-${idx}" class="ltr">${escapeHtml(t)}</label>
      <a href="${escapeHtml(rm.getUrl(b, t))}" target="_blank" rel="noopener noreferrer" class="lesson-link" title="افتح شرح الدرس">
        <span>اقرأ</span>
        ${ICONS.external}
      </a>
    </li>
  `,
    )
    .join("");

  projectBox.innerHTML = `<strong>تطبيق عملي يثبت إتقانك:</strong> ${escapeHtml(b.project)}`;

  inspectorResList.innerHTML = b.resources
    .map(
      (r) => `
    <li class="resource-row">
      <div class="resource-info">
        <span class="resource-name">${escapeHtml(r.name)}</span>
        <span class="resource-note">${escapeHtml(r.tag)}</span>
      </div>
      <a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer" class="resource-link">
        <span>فتح</span>
        ${ICONS.external}
      </a>
    </li>
  `,
    )
    .join("");
}

// Delegated Main Events
mainContent.addEventListener("click", (e) => {
  const layoutBtn = e.target.closest("[data-mern-layout]");
  if (layoutBtn) {
    const rm = getRoadmapMeta(layoutBtn.dataset.rmKind || "mern");
    rm.setLayout(layoutBtn.dataset.mernLayout);
    saveState(state);
    renderMain();
    return;
  }
  const mernFilterBtn = e.target.closest("[data-mern-filter]");
  if (mernFilterBtn) {
    const rm = getRoadmapMeta(mernFilterBtn.dataset.rmKind || "mern");
    rm.setFilter(mernFilterBtn.dataset.mernFilter);
    saveState(state);
    renderMain();
    return;
  }
  const blockBtn = e.target.closest("[data-mern-block]");
  if (blockBtn) {
    renderInspector(
      blockBtn.dataset.rmKind || "mern",
      blockBtn.dataset.mernBlock,
    );
    inspectorDrawer.showModal();
  }
});

mainContent.addEventListener("change", (e) => {
  const syl = e.target.closest("[data-syl-block]");
  if (syl) {
    const kind = syl.dataset.rmKind || "mern";
    const rm = getRoadmapMeta(kind);
    const bid = syl.dataset.sylBlock;
    const idx = syl.dataset.sylIdx;
    if (!rm.subtopicsMap[bid]) rm.subtopicsMap[bid] = {};
    rm.subtopicsMap[bid][idx] = syl.checked;
    syncBlockStatusFromSubtopics(kind, bid);
    saveState(state);
    renderMain();
    return;
  }

  const chk = e.target.closest(".task-checkbox");
  if (!chk) return;
  const tid = chk.dataset.taskId;
  const log = ensureDayLog(state, selectedDate);
  if (chk.checked) {
    log.tasks[tid] = true;
    showToast(`ممتاز! +${TASK_XP} XP`);
  } else {
    delete log.tasks[tid];
  }
  const item = chk.closest(".task-item");
  if (item) item.dataset.done = String(chk.checked);
  const daysEl = document.getElementById(`days-${tid}`);
  if (daysEl) {
    const d = countTaskDays(state, tid);
    daysEl.hidden = d === 0;
    daysEl.textContent = d > 0 ? `${d} ${d === 1 ? "يوم" : "أيام"}` : "";
  }
  saveState(state);
  updateHeaderStats();
});

mainContent.addEventListener("input", (e) => {
  if (e.target.id === "wpmEnInput" || e.target.id === "wpmArInput") {
    const log = ensureDayLog(state, selectedDate);
    if (e.target.id === "wpmEnInput") log.wpmEn = e.target.value;
    if (e.target.id === "wpmArInput") log.wpmAr = e.target.value;
    saveState(state);
    const { bestEn, bestAr } = computeBestWpm(state);
    const box = document.getElementById("wpmBestBox");
    if (box) {
      box.innerHTML = `<span class="pill pill-sky num ltr">أعلى إنجليزي: ${bestEn} WPM</span><span class="pill pill-amber num ltr">أعلى عربي: ${bestAr} WPM</span>`;
    }
  }
});

document
  .getElementById("closeDrawerBtn")
  .addEventListener("click", () => inspectorDrawer.close());
inspectorDrawer.addEventListener("click", (e) => {
  if (e.target === inspectorDrawer) inspectorDrawer.close();
});

statusPicker.addEventListener("click", (e) => {
  const btn = e.target.closest(".status-opt");
  if (!btn || !activeBlockId) return;
  const rm = getRoadmapMeta(activeRoadmapKind);
  const val = btn.dataset.val;
  rm.statusMap[activeBlockId] = val;
  const b = rm.blocks.find((x) => x.id === activeBlockId);
  if (b && val === "known") {
    rm.subtopicsMap[activeBlockId] = {};
    b.subtopics.forEach((_, i) => {
      rm.subtopicsMap[activeBlockId][i] = true;
    });
  } else if (b && val === "todo") {
    rm.subtopicsMap[activeBlockId] = {};
  }
  saveState(state);
  renderInspector(activeRoadmapKind, activeBlockId);
  renderMain();
});

subtopicList.addEventListener("change", (e) => {
  const chk = e.target.closest("[data-msub-idx]");
  if (!chk || !activeBlockId) return;
  const rm = getRoadmapMeta(activeRoadmapKind);
  if (!rm.subtopicsMap[activeBlockId]) rm.subtopicsMap[activeBlockId] = {};
  rm.subtopicsMap[activeBlockId][chk.dataset.msubIdx] = chk.checked;
  syncBlockStatusFromSubtopics(activeRoadmapKind, activeBlockId);
  saveState(state);
  renderInspector(activeRoadmapKind, activeBlockId);
  renderMain();
});

// Daily Notes
let noteTimer = null;
dailyNoteInput.addEventListener("input", () => {
  const log = ensureDayLog(state, selectedDate);
  log.note = dailyNoteInput.value;
  saveState(state);
  noteStatus.textContent = "تم الحفظ";
  clearTimeout(noteTimer);
  noteTimer = setTimeout(() => {
    noteStatus.textContent = "حفظ تلقائي";
  }, 1400);
});

// Cloud Sync & Export/Import Modal
const syncDialog = document.getElementById("syncDialog");
const syncTokenInput = document.getElementById("syncTokenInput");
const syncGistInput = document.getElementById("syncGistInput");
const syncStatusText = document.getElementById("syncStatusText");

document.getElementById("openSyncBtn").addEventListener("click", () => {
  const cfg = loadSyncConfig();
  syncTokenInput.value = cfg.token || "";
  syncGistInput.value = cfg.gistId || "";
  syncStatusText.textContent = cfg.gistId
    ? `متصل بـ Gist: ${cfg.gistId}`
    : "غير متصل بعد — يمكنك استخدام GitHub Gist أو التصدير/الاستيراد.";
  syncDialog.showModal();
});
document
  .getElementById("closeSyncBtn")
  .addEventListener("click", () => syncDialog.close());
syncDialog.addEventListener("click", (e) => {
  if (e.target === syncDialog) syncDialog.close();
});

document.getElementById("pushSyncBtn").addEventListener("click", async () => {
  const cfg = {
    token: syncTokenInput.value.trim(),
    gistId: syncGistInput.value.trim(),
  };
  try {
    syncStatusText.textContent = "جاري رفع تقدمك إلى GitHub Gist...";
    const gistId = await pushStateToGist(state, cfg);
    cfg.gistId = gistId;
    syncGistInput.value = gistId;
    saveSyncConfig(cfg);
    syncStatusText.textContent = `تم الرفع بنجاح! Gist ID: ${gistId}`;
    showToast("تم حفظ تقدمك على السحابة بنجاح");
  } catch (err) {
    syncStatusText.textContent = err.message;
  }
});

document.getElementById("pullSyncBtn").addEventListener("click", async () => {
  const cfg = {
    token: syncTokenInput.value.trim(),
    gistId: syncGistInput.value.trim(),
  };
  try {
    syncStatusText.textContent = "جاري جلب تقدمك من GitHub Gist...";
    saveSyncConfig(cfg);
    state = await pullStateFromGist(cfg);
    saveState(state);
    applyTheme();
    renderMain();
    syncStatusText.textContent = "تم جلب ومزامنة التقدم بنجاح!";
    showToast("تمت المزامنة من جهازك الآخر");
  } catch (err) {
    syncStatusText.textContent = err.message;
  }
});

document.getElementById("exportJsonBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], {
    type: "application/json",
  });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `growth-hub-backup-${todayISO()}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  showToast("تم تحميل نسخة احتياطية JSON");
});

document.getElementById("importJsonInput").addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      state = {
        ...defaultState(),
        ...parsed,
        dailyLogs: parsed.dailyLogs || {},
        mernStatus: parsed.mernStatus || {},
        mernSubtopics: parsed.mernSubtopics || {},
        engStatus: parsed.engStatus || {},
        engSubtopics: parsed.engSubtopics || {},
      };
      saveState(state);
      applyTheme();
      renderMain();
      showToast("تم استيراد التقدم بنجاح");
      syncDialog.close();
    } catch {
      syncStatusText.textContent = "ملف JSON غير صالح";
    }
  };
  reader.readAsText(file);
  e.target.value = "";
});

// Reset Dialog
const resetDialog = document.getElementById("resetDialog");
document
  .getElementById("resetBtn")
  .addEventListener("click", () => resetDialog.showModal());
document
  .getElementById("closeResetBtn")
  .addEventListener("click", () => resetDialog.close());
document
  .getElementById("cancelResetBtn")
  .addEventListener("click", () => resetDialog.close());
document.getElementById("confirmResetBtn").addEventListener("click", () => {
  const keepTheme = state.theme;
  state = defaultState();
  state.theme = keepTheme;
  selectedDate = todayISO();
  saveState(state);
  renderMain();
  resetDialog.close();
  showToast("تم مسح السجل وإعادة الضبط");
});

// Init
document
  .querySelectorAll("[data-view]")
  .forEach((b) =>
    b.setAttribute("aria-selected", String(b.dataset.view === state.view)),
  );
document
  .querySelectorAll("[data-pillar]")
  .forEach((b) =>
    b.setAttribute(
      "aria-selected",
      String(b.dataset.pillar === state.pillarFilter),
    ),
  );

applyTheme();
renderMain();
