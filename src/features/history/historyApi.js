 import { apiFetch } from "../../lib/apiFetch";

export function fetchHistory() { return apiFetch("/history"); }
export function saveHistoryEntry(payload) { return apiFetch("/history", { method: "POST", body: payload }); }
