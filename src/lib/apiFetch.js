 import { supabaseClient } from "./supabaseClient";
const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

export async function apiFetch(path, opts = {}) {
  const final = path.startsWith("http") ? path : `${API_BASE}${path}`;
  let token = null;
  try {
    const resp = await supabaseClient.auth.getSession();
    token = resp?.data?.session?.access_token ?? null;
  } catch (err) {
    console.warn("apiFetch.getSession failed", err);
  }

  if (!token) {
    const e = new Error("Auth token missing");
    e.code = "NO_TOKEN";
    throw e;
  }

  const headers = { "Content-Type": "application/json", ...(opts.headers || {}), Authorization: `Bearer ${token}` };
  const res = await fetch(final, { ...opts, headers, body: opts.body ? JSON.stringify(opts.body) : undefined });
  const txt = await res.text();
  let data;
  try { data = txt ? JSON.parse(txt) : null; } catch { data = txt; }

  if (!res.ok) {
    const err = new Error(data?.error || res.statusText || "API error");
    err.status = res.status; err.body = data;
    throw err;
  }
  return data;
}
