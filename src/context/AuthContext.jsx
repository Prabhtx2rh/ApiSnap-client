
import React, { createContext, useContext, useEffect, useState } from "react";
import { supabaseClient } from "../lib/supabaseClient";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    
    (async () => {
      try {
        const { data } = await supabaseClient.auth.getSession();
        if (!mounted) return;
        // set session/user directly from existing supabase session (if any)
        setSession(data?.session ?? null);
        setUser(data?.session?.user ?? null);
      } catch (err) {
        console.error("[AuthProvider] getSession failed:", err);
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    // 2) listen to auth changes and update state (no side-effects like reload)
    const { data: listener } = supabaseClient.auth.onAuthStateChange((event, payload) => {
      console.log("[AuthProvider] onAuthStateChange:", event);
      if (!mounted) return;
      setSession(payload?.session ?? null);
      setUser(payload?.session?.user ?? null);
      setLoading(false);
    });

    return () => {
      mounted = false;
      if (listener?.subscription) listener.subscription.unsubscribe();
    };
  }, []);

  return (
    <AuthContext.Provider value={{ user, session, loading, accessToken: session?.access_token ?? null }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
