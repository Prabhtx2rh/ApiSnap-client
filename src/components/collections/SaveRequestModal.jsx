 import React, { useState } from "react";

function SaveRequestModal({ open, onClose, collections, onCreateCollection, onSave }) {
  const [mode, setMode] = useState("existing");
  const [selectedCollectionId, setSelectedCollectionId] = useState("");
  const [newCollectionName, setNewCollectionName] = useState("");
  const [requestName, setRequestName] = useState("");

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!requestName.trim()) { alert("Please enter request name"); return; }

    let collectionId = selectedCollectionId;
    try {
      if (mode === "new") {
        if (!newCollectionName.trim()) { alert("Please enter collection name"); return; }
        const created = await onCreateCollection?.(newCollectionName.trim());
        collectionId = created.id;
      } else {
        if (!collectionId) { alert("Select a collection or create new"); return; }
      }

      await onSave?.(collectionId, requestName.trim());
      onClose?.();
      setRequestName("");
      setNewCollectionName("");
      setSelectedCollectionId("");
      setMode("existing");
    } catch (err) {
      console.error("SaveRequestModal error:", err);
      alert(err.message || "Failed to save request");
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60">
      <div className="w-full max-w-md rounded-2xl bg-slate-950 border border-slate-800 p-5 shadow-xl">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-slate-100">Save Request to Collection</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-300 text-xl leading-none">×</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm text-slate-300">Request Name</label>
            <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm" placeholder="e.g. Login, Get Users" value={requestName} onChange={(e)=>setRequestName(e.target.value)} />
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <button type="button" onClick={() => setMode("existing")} className={`px-3 py-1.5 rounded-full border text-xs ${mode === "existing" ? "border-emerald-400 bg-emerald-500/10 text-emerald-300" : "border-slate-700 bg-slate-900 text-slate-300"}`}>Existing collection</button>
              <button type="button" onClick={() => setMode("new")} className={`px-3 py-1.5 rounded-full border text-xs ${mode === "new" ? "border-emerald-400 bg-emerald-500/10 text-emerald-300" : "border-slate-700 bg-slate-900 text-slate-300"}`}>New collection</button>
            </div>

            {mode === "existing" && (
              <div className="space-y-1">
                <label className="text-sm text-slate-300">Choose a collection</label>
                <select className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm" value={selectedCollectionId} onChange={(e)=>setSelectedCollectionId(e.target.value)}>
                  <option value="">Select collection</option>
                  {collections.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
            )}

            {mode === "new" && (
              <div className="space-y-1">
                <label className="text-sm text-slate-300">New collection name</label>
                <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm" placeholder="e.g. Auth APIs" value={newCollectionName} onChange={(e)=>setNewCollectionName(e.target.value)} />
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-1.5 rounded-lg border border-slate-700 bg-slate-900 text-sm">Cancel</button>
            <button type="submit" className="px-4 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-semibold">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SaveRequestModal;
