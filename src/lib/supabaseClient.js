import { createClient } from "@supabase/supabase-js";
const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
if (!url || !anonKey) console.warn("Missing VITE_SUPABASE env vars");
export const supabaseClient = createClient(url, anonKey);
if (typeof window !== "undefined") window.supabaseClient = supabaseClient;
