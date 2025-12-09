 import React, { useState } from "react";
import CollectionItem from "./CollectionItem";

function CollectionsList({ collections = [], isLoading = false, error = "", onSelectSavedRequest }) {
  const [expandedIds, setExpandedIds] = useState(new Set());

  const toggleExpand = (id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-3 mt-6">
      <h3 className="text-slate-400 uppercase text-sm tracking-wide">Collections</h3>

      {isLoading && <div className="text-xs text-slate-500">Loading collections...</div>}
      {error && <div className="text-xs text-rose-400">Error: {error}</div>}
      {!isLoading && !error && collections.length === 0 && <div className="text-xs text-slate-500">No collections yet. Save a request to create one.</div>}

      <div className="space-y-1 overflow-y-auto custom-scroll pr-1 max-h-[200px]">
        {collections.map((collection) => (
          <CollectionItem key={collection.id} collection={collection} expanded={expandedIds.has(collection.id)} onToggleExpand={() => toggleExpand(collection.id)} onSelectSavedRequest={onSelectSavedRequest} />
        ))}
      </div>
    </div>
  );
}

export default CollectionsList;
