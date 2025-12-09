import React, { useState, useEffect } from "react";

function RequestTabs({ activeTab, setActiveTab }) {
  return (
    <div className="flex gap-2 mb-3">
      <button
        onClick={() => setActiveTab("body")}
        className={`px-3 py-1 rounded ${
          activeTab === "body" ? "bg-slate-800" : "bg-slate-900"
        }`}
      >
        Body
      </button>
      <button
        onClick={() => setActiveTab("headers")}
        className={`px-3 py-1 rounded ${
          activeTab === "headers" ? "bg-slate-800" : "bg-slate-900"
        }`}
      >
        Headers
      </button>
      <button
        onClick={() => setActiveTab("params")}
        className={`px-3 py-1 rounded ${
          activeTab === "params" ? "bg-slate-800" : "bg-slate-900"
        }`}
      >
        Params
      </button>
      <button
        onClick={() => setActiveTab("auth")}
        className={`px-3 py-1 rounded ${
          activeTab === "auth" ? "bg-slate-800" : "bg-slate-900"
        }`}
      >
        Auth
      </button>
    </div>
  );
}

function BodyEditor({ bodyText, setBodyText }) {
  return (
    <textarea
      className="w-full h-full bg-slate-900 border border-slate-700 rounded p-3 text-sm"
      value={bodyText}
      onChange={(e) => setBodyText(e.target.value)}
      placeholder="JSON body (for POST/PUT/PATCH)"
    ></textarea>
  );
}

function KeyValueEditor({
  label,
  rows,
  setRows,
  keyPlaceholder,
  valuePlaceholder,
}) {
  const updateRow = (index, field, value) => {
    const next = [...rows];
    next[index] = { ...next[index], [field]: value };
    setRows(next);
  };
  const addRow = () => setRows([...rows, { key: "", value: "" }]);
  const removeRow = (i) => setRows(rows.filter((_, idx) => idx !== i));

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div className="text-sm text-slate-300">{label}</div>
        <button onClick={addRow} className="text-xs px-2 py-1 border rounded">
          + add
        </button>
      </div>

      <div className="space-y-2">
        {rows.map((r, i) => (
          <div key={i} className="flex gap-2">
            <input
              value={r.key}
              onChange={(e) => updateRow(i, "key", e.target.value)}
              className="flex-1 p-2"
              placeholder={keyPlaceholder}
            />
            <input
              value={r.value}
              onChange={(e) => updateRow(i, "value", e.target.value)}
              className="flex-1 p-2"
              placeholder={valuePlaceholder}
            />
            <button onClick={() => removeRow(i)} className="px-2">
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function AuthTab({ authToken, setAuthToken }) {
  return (
    <div>
      <div className="text-sm text-slate-300 mb-2">Auth Token</div>
      <input
        value={authToken}
        onChange={(e) => setAuthToken(e.target.value)}
        className="w-full p-2"
        placeholder="Bearer token (will be used as Authorization header)"
      />
    </div>
  );
}

export default function RequestPanel({
  onSend,
  isLoading,
  onSaveClick,
  loadedRequest,
}) {
  const [activeTab, setActiveTab] = useState("body");
  const [method, setMethod] = useState("GET");
  const [url, setUrl] = useState("");
  const [bodyText, setBodyText] = useState("");
  const [headers, setHeaders] = useState([{ key: "", value: "" }]);
  const [params, setParams] = useState([{ key: "", value: "" }]);
  const [authToken, setAuthToken] = useState("");

  useEffect(() => {
    if (!loadedRequest) return;
    setMethod(loadedRequest.method || "GET");
    setUrl(loadedRequest.url || "");
    const hdrs = loadedRequest.headers || {};
    setHeaders(
      Object.keys(hdrs).length > 0
        ? Object.entries(hdrs).map(([k, v]) => ({ key: k, value: String(v) }))
        : [{ key: "", value: "" }]
    );
    const prm = loadedRequest.params || {};
    setParams(
      Object.keys(prm).length > 0
        ? Object.entries(prm).map(([k, v]) => ({ key: k, value: String(v) }))
        : [{ key: "", value: "" }]
    );
    setBodyText(
      loadedRequest.body ? JSON.stringify(loadedRequest.body, null, 2) : ""
    );
  }, [loadedRequest]);

  const buildFinalUrl = () => {
    const base = url.trim();
    if (!base) return "";
    const queryPairs = params
      .filter((p) => p.key.trim() !== "")
      .map(
        (p) =>
          `${encodeURIComponent(p.key)}=${encodeURIComponent(p.value ?? "")}`
      );
    if (!queryPairs.length) return base;
    const separator = base.includes("?") ? "&" : "?";
    return base + separator + queryPairs.join("&");
  };

  const getCurrentRequestConfig = () => {
    let parsedBody = null;
    if (method !== "GET" && method !== "HEAD" && bodyText.trim()) {
      try {
        parsedBody = JSON.parse(bodyText);
      } catch {
        parsedBody = bodyText;
      }
    }
    const headersObj = {};
    headers
      .filter((h) => h.key.trim() !== "")
      .forEach((h) => (headersObj[h.key] = h.value));
    if (authToken.trim()) headersObj["Authorization"] = authToken.trim();
    return {
      url: buildFinalUrl(),
      method,
      headers: headersObj,
      params: params
        .filter((p) => p.key.trim() !== "")
        .reduce((acc, p) => ({ ...acc, [p.key]: p.value }), {}),
      body: parsedBody,
    };
  };

  const handleSendClick = () => {
    if (!url.trim()) {
      alert("Please enter a URL");
      return;
    }
    if (method !== "GET" && method !== "HEAD" && bodyText.trim()) {
      try {
        JSON.parse(bodyText);
      } catch {
        if (!confirm("Body is not valid JSON. Send as raw text?")) return;
      }
    }
    const requestConfig = getCurrentRequestConfig();
    onSend?.(requestConfig);
  };

  const handleSaveClick = () => {
    if (!url.trim()) {
      alert("Please enter a URL before saving");
      return;
    }
    const requestConfig = getCurrentRequestConfig();
    onSaveClick?.(requestConfig);
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 flex flex-col gap-4 h-full">
      <div className="flex items-center gap-3">
        <select
          className="text-base bg-slate-900 border border-slate-700 rounded-xl px-3 py-2"
          value={method}
          onChange={(e) => setMethod(e.target.value)}
        >
          <option>GET</option>
          <option>POST</option>
          <option>PUT</option>
          <option>DELETE</option>
          <option>PATCH</option>
        </select>

        <input
          type="text"
          placeholder="https://api.example.com"
          className="flex-1 text-base bg-slate-900 border border-slate-700 rounded-xl px-4 py-2"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />

        <button
          onClick={handleSaveClick}
          className="px-4 py-2 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 text-sm"
        >
          Save
        </button>

        <button
          onClick={handleSendClick}
          disabled={isLoading}
          className={`px-6 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 text-base font-semibold ${
            isLoading
              ? "opacity-60 cursor-not-allowed"
              : "hover:from-emerald-400 hover:to-cyan-400"
          }`}
        >
          {isLoading ? "Sending..." : "Send"}
        </button>
      </div>

      <RequestTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-4 min-h-[320px] flex-1">
        {activeTab === "body" && (
          <BodyEditor bodyText={bodyText} setBodyText={setBodyText} />
        )}
        {activeTab === "headers" && (
          <KeyValueEditor
            label="Headers"
            rows={headers}
            setRows={setHeaders}
            keyPlaceholder="Header name"
            valuePlaceholder="Header value"
          />
        )}
        {activeTab === "params" && (
          <KeyValueEditor
            label="Query Params"
            rows={params}
            setRows={setParams}
            keyPlaceholder="Param name"
            valuePlaceholder="Param value"
          />
        )}
        {activeTab === "auth" && (
          <AuthTab authToken={authToken} setAuthToken={setAuthToken} />
        )}
      </div>
    </div>
  );
}
