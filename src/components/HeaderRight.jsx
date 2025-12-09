
import React from "react";
import { useAuth } from "../context/AuthContext";
import { signOut } from "../features/auth/authApi";


 

export default function HeaderRight() {
  const { user } = useAuth();

  const handleLogout = async () => {
    await signOut();
  };
  

  return (
    <div className="flex items-center gap-3">
      {user ? (
        <>
          <span className="text-sm text-slate-300">{user.email}</span>
          <button
            onClick={handleLogout}
            className="px-3 py-1 rounded bg-slate-800"
          >
            Logout
          </button>
        </>
      ) : (
        <a
          href="/login"
          className="px-3 py-1 rounded bg-emerald-500 text-slate-950"
        >
          Login
        </a>
      )}
    </div>
  );
}
