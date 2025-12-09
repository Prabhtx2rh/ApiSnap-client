import React, { useEffect, useState } from "react";
import { useAuth } from "./context/AuthContext";
import Sidebar from "./components/layout/Sidebar";
import RequestPanel from "./components/request/RequestPanel";
import ResponsePanel from "./components/response/ResponsePanel";
import SaveRequestModal from "./components/collections/SaveRequestModal";
import { apiFetch } from "./lib/apiFetch";

export default function App() {
  const { user, loading: authLoading } = useAuth();
  const [localSessionChecked, setLocalSessionChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [responseData, setResponseData] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const [history, setHistory] = useState([]);
  const [isHistoryLoading, setIsHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState("");

  const [collections, setCollections] = useState([]);
  const [isCollectionsLoading, setIsCollectionsLoading] = useState(false);
  const [collectionsError, setCollectionsError] = useState("");

  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [requestToSave, setRequestToSave] = useState(null);

  const [loadedRequestForPanel, setLoadedRequestForPanel] = useState(null);

  useEffect(() => {
  // quick check once to see if session exists even if AuthContext hasn't updated
  (async () => {
    try {
      const s = await window.supabaseClient?.auth.getSession();
      if (s?.data?.session && !user) {
        // auth provider hasn't updated yet — force a small reload to sync contexts
        console.warn("[Header] session exists but AuthContext has no user — reloading to sync");
        
      }
    } catch (e) {
      console.warn("[Header] getSession failed", e);
    } finally {
      setLocalSessionChecked(true);
    }
  })();
}, []);


  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setHistory([]);
      setHistoryError("Please login to view history");
      return;
    }

    const loadHistory = async () => {
      try {
        setIsHistoryLoading(true);
        setHistoryError("");
        const data = await apiFetch("/history");
        setHistory(
          (data || []).map((item) => ({
            id: item.id,
            method: item.method,
            url: item.url,
            status: item.status,
            time_ms: item.time_ms,
            createdAt: item.created_at,
          }))
        );
      } catch (err) {
        console.error("History load error:", err);
        setHistoryError(err.message || "Failed to load history");
      } finally {
        setIsHistoryLoading(false);
      }
    };
    loadHistory();
  }, [authLoading, user]);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setCollections([]);
      setCollectionsError("Please login to view collections");
      return;
    }

    const loadCollections = async () => {
      try {
        setIsCollectionsLoading(true);
        setCollectionsError("");
        const data = await apiFetch("/collections");
        setCollections(data || []);
      } catch (err) {
        console.error("Collections load error:", err);
        setCollectionsError(err.message || "Failed to load collections");
      } finally {
        setIsCollectionsLoading(false);
      }
    };
    loadCollections();
  }, [authLoading, user]);

  // replace existing handleSendRequest in client/src/App.jsx
  const handleSendRequest = async (requestConfig) => {
    try {
      setIsLoading(true);
      setErrorMessage("");
      setResponseData(null);

      const proxyRes = await fetch(
        `${import.meta.env.VITE_API_BASE || "https://apisnap-server.onrender.com"}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(requestConfig),
        }
      );

      // parse proxied response
      const proxied = await proxyRes.json().catch(() => null);

      // structure response object
      const structured = {
        status: proxied?.status ?? proxyRes.status ?? null,
        statusText: proxied?.statusText ?? proxyRes.statusText ?? "",
        time_ms: proxied?.time_ms ?? 0,
        headers: proxied?.headers ?? {},
        body: proxied?.body ?? null,
        rawProxyOk: proxyRes.ok,
      };

      setResponseData(structured);

      // save to history (use apiFetch only if user logged in)
      try {
        const historyPayload = {
          method: requestConfig.method,
          url: requestConfig.url,
          status: structured.status,
          time_ms: structured.time_ms,
        };

        if (user) {
          const saved = await apiFetch("/history", {
            method: "POST",
            body: historyPayload,
          });

          setHistory((prev) => [
            {
              id: saved.id,
              method: saved.method,
              url: saved.url,
              status: saved.status,
              time_ms: saved.time_ms,
              createdAt: saved.created_at,
            },
            ...prev,
          ]);
        } else {
          console.info("User not logged in — history not saved to backend");
        }
      } catch (err) {
        console.error("Failed to save history:", err);
      }
    } catch (err) {
      console.error("Request error:", err);
      setErrorMessage(err.message || "Request failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenSaveModal = (requestConfig) => {
    setRequestToSave(requestConfig);
    setIsSaveModalOpen(true);
  };
  const handleCloseSaveModal = () => {
    setIsSaveModalOpen(false);
    setRequestToSave(null);
  };

  const handleCreateCollection = async (name) => {
    const created = await apiFetch("/collections", {
      method: "POST",
      body: { name },
    });
    setCollections((prev) => [...prev, { ...created, requests: [] }]);
    return created;
  };

  const handleSaveRequestToCollection = async (collectionId, requestName) => {
    if (!requestToSave) return;
    const payload = {
      name: requestName,
      method: requestToSave.method,
      url: requestToSave.url,
      headers: requestToSave.headers || {},
      params: requestToSave.params || {},
      body: requestToSave.body || null,
    };

    const saved = await apiFetch(`/collections/${collectionId}/requests`, {
      method: "POST",
      body: payload,
    });

    setCollections((prev) =>
      prev.map((coll) =>
        coll.id === collectionId
          ? { ...coll, requests: [...(coll.requests || []), saved] }
          : coll
      )
    );

    handleCloseSaveModal();
  };

  const handleSelectSavedRequest = (savedRequest) => {
    setLoadedRequestForPanel({
      method: savedRequest.method,
      url: savedRequest.url,
      headers: savedRequest.headers || {},
      params: savedRequest.params || {},
      body: savedRequest.body || null,
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 text-base flex flex-col">
      <header className="border-b border-slate-800 bg-slate-950/90 sticky top-0 z-20">
        <div className="h-16 max-w-6xl mx-auto px-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-slate-900 font-extrabold text-2xl">
              A
            </div>
            <div>
              <h1 className="text-xl font-semibold">APISnap</h1>
              <p className="text-sm text-slate-400">
                Modern, short, and powerful
              </p>
            </div>
          </div>

           <div className="flex items-center gap-3">
  {user ? (
    <>
      <span className="text-sm text-slate-300">Signed in: {user.email}</span>
      <button
        onClick={async () => {
          try {
            await window.supabaseClient.auth.signOut();
            // SPA navigate to home safely:
            if (window.history && window.history.pushState) {
              window.history.pushState({}, "", "/");
              window.dispatchEvent(new PopStateEvent("popstate"));
            } else {
              window.location.href = "/";
            }
          } catch (err) {
            console.error("signOut error:", err);
            window.location.href = "/";
          }
        }}
        className="px-3 py-1 rounded bg-rose-500 text-white ml-2"
      >
        Sign out
      </button>
    </>
  ) : (
    <button
      data-testid="header-login"
      type="button"
      onClick={() => {
        // SPA navigation to /login (safe)
        if (window.history && window.history.pushState) {
          window.history.pushState({}, "", "/login");
          window.dispatchEvent(new PopStateEvent("popstate"));
        } else {
          window.location.href = "/login";
        }
      }}
      className="px-3 py-1 rounded bg-emerald-500 text-slate-900 hover:bg-emerald-400"
      style={{ zIndex: 60 }}
    >
      Login
    </button>
  )}
</div>
        </div>
      </header>

      <div className="flex flex-1">
        <Sidebar
          history={history}
          isHistoryLoading={isHistoryLoading}
          historyError={historyError}
          collections={collections}
          isCollectionsLoading={isCollectionsLoading}
          collectionsError={collectionsError}
          onSelectSavedRequest={(r) => handleSelectSavedRequest(r)}
        />

        <div className="flex-1 flex flex-col">
          <div className="h-auto border-b border-slate-800 p-5 overflow-auto">
            <RequestPanel
              onSend={handleSendRequest}
              isLoading={isLoading}
              onSaveClick={handleOpenSaveModal}
              loadedRequest={loadedRequestForPanel}
            />
          </div>

          <div className="h-auto p-5 overflow-auto">
            <ResponsePanel
              response={responseData}
              error={errorMessage}
              isLoading={isLoading}
            />
          </div>
        </div>
      </div>

      <SaveRequestModal
        open={isSaveModalOpen}
        onClose={handleCloseSaveModal}
        collections={collections}
        onCreateCollection={handleCreateCollection}
        onSave={handleSaveRequestToCollection}
      />
    </div>
  );
}
