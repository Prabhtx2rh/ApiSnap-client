 import React from "react";
import HistoryItem from "../history/HistoryItem";
import CollectionsList from "../collections/CollectionsList";

export default function Sidebar({ history = [], isHistoryLoading, historyError, collections = [], isCollectionsLoading, collectionsError, onSelectSavedRequest }) {
  return (
    <aside className="w-72 border-r border-slate-800 p-4 flex flex-col gap-4">
      <div>
        <h3 className="text-sm text-slate-400">History</h3>
        {isHistoryLoading ? <div>Loading...</div> : history.length === 0 ? <div className="text-xs">No history</div> : history.map(h => <HistoryItem key={h.id} {...h} />)}
        {historyError && <div className="text-rose-400 text-xs">{historyError}</div>}
      </div>
      <CollectionsList collections={collections} isLoading={isCollectionsLoading} error={collectionsError} onSelectSavedRequest={onSelectSavedRequest} />
    </aside>
  );
}
