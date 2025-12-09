 import { supabaseClient } from "../../lib/supabaseClient";

export async function signUpWithEmail(email, password) {
  return supabaseClient.auth.signUp({ email, password });
}
export async function signInWithEmail(email, password) {
  return supabaseClient.auth.signInWithPassword({ email, password });
}
export async function signOut() {
  return supabaseClient.auth.signOut();
}
