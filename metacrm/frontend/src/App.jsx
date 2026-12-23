import { useEffect, useState } from "react";
import { objectController } from "./controllers/objectController.js";
import Dashboard from "./views/components/Dashboard.jsx";
import ObjectPage from "./views/components/ObjectPage.jsx";
import MetadataManager from "./views/components/MetadataManager.jsx";

export default function App() {
  const [objects, setObjects] = useState([]);
  const [page, setPage] = useState("dashboard");// responsible to show
  const [error, setError] = useState("");

  const loadObjects = () =>
    objectController.list().then(setObjects).catch((e) => setError(e.message));

  useEffect(() => { loadObjects(); }, [page]);

  const nav = (key, text) => (
    <button key={key} className={page === key ? "active" : ""} onClick={() => setPage(key)}>
      {text}
    </button>
  );
  const current = objects.find((o) => o.name === page);

  return (
    <div className="layout">
      <aside>
        <h2>MetaCRM</h2>
        {nav("dashboard", "Dashboard")}
        {/* Sidebar also comes from the database */}
        {objects.map((o) => nav(o.name, `${o.label}s`))}
        {nav("metadata", "Metadata")}
      </aside>
      <main>
        {error && <p className="error">{error}</p>}
        {page === "dashboard" && <Dashboard objects={objects} open={setPage} />}
        {page === "metadata" && <MetadataManager objects={objects} />}
        {current && <ObjectPage key={page} object={current} onChange={loadObjects} />}
      </main>
    </div>
  );
}
