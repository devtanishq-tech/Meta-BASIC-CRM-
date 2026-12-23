import { useEffect, useState } from "react";
import { objectController } from "../../controllers/objectController.js";
import DynamicForm from "./DynamicForm.jsx";
import DynamicList from "./DynamicList.jsx";

// One page for Leads, Contacts and any future object
export default function ObjectPage({ object, onChange }) {
  const [metadata, setMetadata] = useState(null);
  const [records, setRecords] = useState([]);
  const [editing, setEditing] = useState(null); // null = form closed
  const [error, setError] = useState("");
  async function load() {
    setMetadata(await objectController.metadata(object.name));
    setRecords(await objectController.records(object.name));
  }
  useEffect(() => { load().catch((e) => setError(e.message)); }, []);

  async function run(action) {
    try {
      setError("");
      await action();
      setEditing(null);
      await load();
      onChange();
    } catch (e) {
      setError(e.message);
    }
  }

  const save = (data) =>
    run(() =>
      editing.id
        ? objectController.update(object.name, editing.id, data)
        : objectController.create(object.name, data)
    );

  const remove = (id) => {
    if (window.confirm(`Delete this ${object.label}?`))
      run(() => objectController.remove(object.name, id));
  };

  if (!metadata) return <p>{error || "Loading..."}</p>;

  return (
    <>
      <h1>{object.label}s</h1>
      <p>{records.length} records, {metadata.fields.length} metadata fields</p>
      <button className="primary" onClick={() => setEditing(editing ? null : {})}>
        {editing ? "Close" : `Add ${object.label}`}
      </button>
      {error && <p className="error">{error}</p>}
      {editing && (
        <DynamicForm key={editing.id || "new"} fields={metadata.fields} record={editing} onSubmit={save} />
      )}
      <DynamicList fields={metadata.fields} records={records} onEdit={setEditing} onDelete={remove} />
    </>
  );
}
