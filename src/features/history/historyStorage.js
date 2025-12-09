

const STORAGE_KEY = "apiTestingTool_history_v1";

export function loadHistory() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

export function saveHistory(history) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch {
    // ignore
  }
}

export function createHistoryEntry({ request, response }) {
  const now = new Date();
  return {
    id: now.getTime(),
    method: request.method,
    url: request.url,
    status: response?.status ?? null,
    time: response?.time ?? null,
    createdAt: now.toISOString(),
  };
}

export function addToHistory(prevHistory, entry) {
  const merged = [entry, ...prevHistory];
  // Optional: max 50 entries
  return merged.slice(0, 50);
}
