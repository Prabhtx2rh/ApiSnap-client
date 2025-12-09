import React from "react";

export default function HistoryItem({ id, method, url, status, time_ms, createdAt }) {
  const color = method === "GET" ? "text-emerald-300" : "text-sky-300";
  return (
    <div className="py-1">
      <div className="flex items-center gap-2 text-xs">
        <span className={`font-semibold ${color}`}>{method}</span>
        <span className="truncate text-slate-200">{url}</span>
      </div>
      <div className="text-[11px] text-slate-500">{status ? `Status: ${status}` : ""} {time_ms ? ` • ${time_ms}ms` : ""}</div>
    </div>
  );
}
