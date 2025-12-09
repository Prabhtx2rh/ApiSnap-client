import React from "react";

function KeyValueEditor({
  label,
  rows,
  setRows,
  keyPlaceholder,
  valuePlaceholder,
}) {
  const updateRow = (index, field, value) => {
    const updated = [...rows];
    updated[index] = { ...updated[index], [field]: value };
    setRows(updated);
  };

  const addRow = () => {
    setRows([...rows, { key: "", value: "" }]);
  };

  const removeRow = (index) => {
    const filtered = rows.filter((_, i) => i !== index);
    setRows(filtered.length ? filtered : [{ key: "", value: "" }]);
  };

  return (
    <div className="flex flex-col h-full gap-3">
      <div className="flex items-center justify-between text-base text-slate-300">
        <span>{label}</span>
        <button
          type="button"
          onClick={addRow}
          className="text-sm px-3 py-1 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800"
        >
          + Add
        </button>
      </div>

      <div className="space-y-2 max-h-[230px] overflow-auto custom-scroll">
        {rows.map((row, index) => (
          <div
            key={index}
            className="flex items-center gap-2 bg-slate-950/70 border border-slate-800 rounded-lg px-3 py-2"
          >
            <input
              type="text"
              className="flex-1 bg-transparent text-sm outline-none"
              placeholder={keyPlaceholder}
              value={row.key}
              onChange={(e) => updateRow(index, "key", e.target.value)}
            />
            <span className="text-slate-600 text-xs">:</span>
            <input
              type="text"
              className="flex-1 bg-transparent text-sm outline-none"
              placeholder={valuePlaceholder}
              value={row.value}
              onChange={(e) => updateRow(index, "value", e.target.value)}
            />
            <button
              type="button"
              onClick={() => removeRow(index)}
              className="text-xs text-slate-500 hover:text-rose-400"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default KeyValueEditor;
