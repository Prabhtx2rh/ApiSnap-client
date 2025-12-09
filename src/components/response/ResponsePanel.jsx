 // client/src/components/response/ResponsePanel.jsx
import React from "react";

function HeaderRow({ label, value }) {
  return (
    <div className="flex items-center gap-2">
      <div className="text-xs text-slate-400 w-20">{label}</div>
      <div className="text-sm text-slate-200 break-all">{value ?? "-"}</div>
    </div>
  );
}

export default function ResponsePanel({ response, error, isLoading }) {
  // response expected shape: { status, statusText, time_ms, headers, body }
  if (isLoading) {
    return <div className="rounded-xl border p-4 h-full overflow-auto bg-slate-900/60">Sending request...</div>;
  }

  if (error) {
    return <div className="rounded-xl border p-4 h-full overflow-auto bg-slate-900/60 text-rose-400">Error: {error}</div>;
  }

  if (!response) {
    return <div className="rounded-xl border p-4 h-full overflow-auto bg-slate-900/60">No response yet</div>;
  }

  const { status, statusText, time_ms, headers, body } = response;

  return (
    <div className="rounded-xl border p-4 h-full overflow-auto bg-slate-900/60">
      <div className="mb-3 space-y-2">
        <div className="flex items-center gap-4">
          <div className="px-3 py-1 rounded text-sm font-semibold" style={{ background: status >= 200 && status < 300 ? "#10b981" : status >= 400 ? "#fb7185" : "#94a3b8" }}>
            {status ?? "-"} {statusText ?? ""}
          </div>
          <div className="text-sm text-slate-400">Time: {time_ms != null ? `${time_ms} ms` : "-"}</div>
        </div>

        <div className="text-xs text-slate-400">Headers</div>
        <div className="bg-slate-900 border border-slate-800 rounded p-2 text-xs mb-2">
          {headers && Object.keys(headers).length > 0 ? (
            Object.entries(headers).map(([k, v]) => (
              <div key={k} className="flex justify-between">
                <span className="text-slate-300">{k}</span>
                <span className="text-slate-400 break-all ml-4">{String(v)}</span>
              </div>
            ))
          ) : (
            <div className="text-slate-500">No headers</div>
          )}
        </div>
      </div>

      <div className="text-xs text-slate-400 mb-2">Body</div>
      <div className="bg-slate-900 border border-slate-800 rounded p-3 text-sm">
        {body == null ? (
          <div className="text-slate-500">Empty body</div>
        ) : typeof body === "string" ? (
          <pre className="whitespace-pre-wrap">{body}</pre>
        ) : (
          <pre className="whitespace-pre-wrap">{JSON.stringify(body, null, 2)}</pre>
        )}
      </div>
    </div>
  );
}
