export const STORAGE_KEY = 'master_90day_plan_v1';
export const SYNC_CFG_KEY = 'master_90day_sync_cfg_v1';
export const JOURNEY_DAYS = 180;
export const TASK_XP = 20;

export function dateToISO(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function todayISO() {
  return dateToISO(new Date());
}

export function shiftISO(iso, delta) {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + delta);
  return dateToISO(dt);
}

export function formatArabicDate(iso) {
  const today = todayISO();
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  const formatted = dt.toLocaleDateString('ar-EG', { weekday: 'short', day: 'numeric', month: 'short' });
  if (iso === today) return `اليوم (${formatted})`;
  if (iso === shiftISO(today, -1)) return `أمس (${formatted})`;
  return formatted;
}

export function defaultState() {
  return {
    theme: 'dark',
    view: 'daily',
    pillarFilter: 'all',
    dailyLogs: {},
    mernFilter: 'all',
    mernLayout: 'board',
    mernStatus: {},
    mernSubtopics: {},
    engFilter: 'all',
    engLayout: 'board',
    engStatus: {},
    engSubtopics: {},
    updatedAt: 0
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return {
      ...defaultState(),
      ...parsed,
      dailyLogs: parsed.dailyLogs || {},
      mernStatus: parsed.mernStatus || {},
      mernSubtopics: parsed.mernSubtopics || {},
      engStatus: parsed.engStatus || {},
      engSubtopics: parsed.engSubtopics || {}
    };
  } catch {
    return defaultState();
  }
}

export function saveState(state) {
  state.updatedAt = Date.now();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage unavailable
  }
}

export function getDayLog(state, iso) {
  return state.dailyLogs[iso] || { tasks: {}, note: '', wpmEn: '', wpmAr: '' };
}

export function ensureDayLog(state, iso) {
  if (!state.dailyLogs[iso]) {
    state.dailyLogs[iso] = { tasks: {}, note: '', wpmEn: '', wpmAr: '' };
  }
  return state.dailyLogs[iso];
}

export function isDayActive(state, iso) {
  const log = state.dailyLogs[iso];
  if (!log || !log.tasks) return false;
  return Object.values(log.tasks).some(Boolean);
}

export function countTaskDays(state, taskId) {
  let n = 0;
  for (const iso of Object.keys(state.dailyLogs)) {
    if (state.dailyLogs[iso]?.tasks?.[taskId]) n += 1;
  }
  return n;
}

export function computeStreak(state) {
  const today = todayISO();
  let cursor = isDayActive(state, today) ? today : shiftISO(today, -1);
  let streak = 0;
  while (isDayActive(state, cursor)) {
    streak += 1;
    cursor = shiftISO(cursor, -1);
  }
  return streak;
}

export function computeActiveDays(state) {
  return Object.keys(state.dailyLogs).filter((iso) => isDayActive(state, iso)).length;
}

export function computeTotalXp(state) {
  let checks = 0;
  for (const iso of Object.keys(state.dailyLogs)) {
    const tasks = state.dailyLogs[iso]?.tasks || {};
    checks += Object.values(tasks).filter(Boolean).length;
  }
  return checks * TASK_XP;
}

export function computeBestWpm(state) {
  let bestEn = 0;
  let bestAr = 0;
  for (const iso of Object.keys(state.dailyLogs)) {
    const log = state.dailyLogs[iso];
    const en = Number(log?.wpmEn || 0);
    const ar = Number(log?.wpmAr || 0);
    if (en > bestEn) bestEn = en;
    if (ar > bestAr) bestAr = ar;
  }
  return { bestEn, bestAr };
}

/* Cross-device Cloud Sync via Private GitHub Gist */
export function loadSyncConfig() {
  try {
    const raw = localStorage.getItem(SYNC_CFG_KEY);
    return raw ? JSON.parse(raw) : { token: '', gistId: '' };
  } catch {
    return { token: '', gistId: '' };
  }
}

export function saveSyncConfig(cfg) {
  try {
    localStorage.setItem(SYNC_CFG_KEY, JSON.stringify(cfg));
  } catch {
    // Ignore
  }
}

const GIST_FILENAME = 'personal-growth-hub-state.json';

export async function pushStateToGist(state, cfg) {
  if (!cfg.token) throw new Error('أدخل GitHub Token أولاً');
  const headers = {
    Authorization: `Bearer ${cfg.token}`,
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json'
  };
  const body = JSON.stringify({
    description: 'Personal Growth Hub — Synced Progress',
    public: false,
    files: { [GIST_FILENAME]: { content: JSON.stringify(state, null, 2) } }
  });

  const url = cfg.gistId
    ? `https://api.github.com/gists/${encodeURIComponent(cfg.gistId)}`
    : 'https://api.github.com/gists';
  const method = cfg.gistId ? 'PATCH' : 'POST';

  const res = await fetch(url, { method, headers, body });
  if (!res.ok) throw new Error(`فشل الرفع (${res.status}) — تأكد من صلاحية gist في التوكن`);
  const data = await res.json();
  return data.id;
}

export async function pullStateFromGist(cfg) {
  if (!cfg.token || !cfg.gistId) throw new Error('أدخل Token وGist ID أولاً');
  const res = await fetch(`https://api.github.com/gists/${encodeURIComponent(cfg.gistId)}`, {
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      Accept: 'application/vnd.github+json'
    }
  });
  if (!res.ok) throw new Error(`فشل الجلب (${res.status}) — تأكد من Gist ID والتوكن`);
  const data = await res.json();
  const content = data.files?.[GIST_FILENAME]?.content;
  if (!content) throw new Error('الملف غير موجود داخل هذا الـ Gist');
  const parsed = JSON.parse(content);
  return {
    ...defaultState(),
    ...parsed,
    dailyLogs: parsed.dailyLogs || {},
    mernStatus: parsed.mernStatus || {},
    mernSubtopics: parsed.mernSubtopics || {}
  };
}
