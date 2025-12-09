 import React from "react";

function CollectionRequestItem({ request, onClick }) {
  const methodColor = {
    GET: "text-emerald-300",
    POST: "text-sky-300",
    PUT: "text-amber-300",
    DELETE: "text-rose-300",
    PATCH: "text-violet-300",
  }[request.method] || "text-slate-300";

  return (
    <button onClick={onClick} className="w-full flex flex-col items-start gap-0.5 px-3 py-1.5 hover:bg-slate-900/80 text-left">
      <div className="flex items-center gap-2 text-[12px]">
        <span className={`font-semibold ${methodColor}`}>{request.method}</span>
        <span className="text-slate-200 truncate max-w-[140px]">{request.name}</span>
      </div>
      <div className="text-[11px] text-slate-500 truncate max-w-[190px]">{request.url}</div>
    </button>
  );
}

export default CollectionRequestItem;
