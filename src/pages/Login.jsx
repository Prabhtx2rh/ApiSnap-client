
import React, { useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { user } = useAuth();
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  if (user) return <Navigate to="/" replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    try {
      if (!email || !password) {
        setMsg("Enter email & password");
        setBusy(false);
        return;
      }

      if (mode === "login") {
        const res = await window.supabaseClient.auth.signInWithPassword({ email, password });
        
        if (res.error) {
          setMsg(res.error.message || "Login failed");
        } else if (res.data?.session) {
          setMsg("Login OK");
          
        } else {
          setMsg("Login succeeded but no session returned (maybe confirm email required)");
        }
      } else {
        const res = await window.supabaseClient.auth.signUp({ email, password });
        console.log("signUp result:", res);
        if (res.error) setMsg(res.error.message || "Signup failed");
        else setMsg("Signup ok — check email for confirmation if required");
      }
    } catch (err) {
      console.error("auth err:", err);
      setMsg(err?.message || "Unexpected error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="max-w-md mx-auto p-6">
      <h2 className="text-2xl mb-4">{mode === "login" ? "Login" : "Sign up"}</h2>
      <form onSubmit={handleSubmit}>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full mb-2 p-2" />
        <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" className="w-full mb-2 p-2" />
        <div className="flex gap-2">
          <button type="submit" disabled={busy} className="px-3 py-2 rounded bg-emerald-500">
            {busy ? "Please wait..." : mode === "login" ? "Login" : "Sign up"}
          </button>
          <button type="button" onClick={() => setMode((m) => (m === "login" ? "signup" : "login"))} className="px-3 py-2 rounded border">
            Sign Up
          </button>
        </div>
      </form>
      {msg && <div className="mt-3 p-2 bg-slate-800 rounded text-sm">{msg}</div>}
    </div>
  );
}
