import React from "react";

function RequestTabs({ activeTab, setActiveTab }) {
  const tabs = ["headers", "params", "body", "auth"];

  return (
    <div className="flex items-center gap-5 border-b border-slate-800 text-base">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`pb-2 px-1 capitalize border-b-2 transition ${
            activeTab === tab
              ? "border-emerald-400 text-emerald-300"
              : "border-transparent text-slate-400 hover:text-slate-200"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

export default RequestTabs;
