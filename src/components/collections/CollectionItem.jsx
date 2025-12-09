 import React from "react";
import CollectionRequestItem from "./CollectionRequestItem";

function CollectionItem({ collection, expanded, onToggleExpand, onSelectSavedRequest }) {
  const requests = collection.requests || [];

  return (
    <div className="rounded-lg bg-slate-900/70 border border-slate-800">
      <button onClick={onToggleExpand} className="w-full flex items-center justify-between px-2.5 py-1.5 hover:bg-slate-800/80 text-left">
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">{expanded ? "▾" : "▸"}</span>
          <span className="text-sm text-slate-100 truncate max-w-[140px]">{collection.name}</span>
        </div>
        <span className="text-[11px] text-slate-500">{requests.length} req</span>
      </button>

      {expanded && requests.length > 0 && (
        <div className="border-t border-slate-800">
          {requests.map((req) => <CollectionRequestItem key={req.id} request={req} onClick={() => onSelectSavedRequest?.(req)} />)}
        </div>
      )}

      {expanded && requests.length === 0 && <div className="border-t border-slate-800 px-3 py-2 text-[11px] text-slate-500">No requests yet.</div>}
    </div>
  );
}

export default CollectionItem;
