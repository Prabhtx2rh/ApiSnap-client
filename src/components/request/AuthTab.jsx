import React from "react";

function AuthTab({ authToken, setAuthToken }) {
  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="text-base text-slate-300 font-semibold">Bearer Token</div>

      <p className="text-sm text-slate-400">
        This will send an{" "}
        <span className="text-emerald-300">
          Authorization: Bearer &lt;token&gt;
        </span>{" "}
        header with your request.
      </p>

      <input
        type="text"
        className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm"
        placeholder="Paste your JWT / API token here"
        value={authToken}
        onChange={(e) => setAuthToken(e.target.value)}
      />
    </div>
  );
}

export default AuthTab;
