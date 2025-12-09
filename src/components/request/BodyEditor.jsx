import React from "react";

function BodyEditor({ bodyText, setBodyText }) {
  return (
    <div className="flex flex-col h-full gap-3">
      <div className="flex items-center justify-between text-base text-slate-300">
        <span>JSON Body</span>
        <span className="text-xs text-slate-500">
          Used for POST / PUT / PATCH
        </span>
      </div>

      <textarea
        className="w-full resize-none text-base bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 font-mono text-slate-100 h-[260px] focus:outline-none focus:ring-1 focus:ring-emerald-500"
         
        value={bodyText}
        onChange={(e) => setBodyText(e.target.value)}
      />
    </div>
  );
}

export default BodyEditor;
