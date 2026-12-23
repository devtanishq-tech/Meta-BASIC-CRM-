import { useEffect, useState } from "react";
import { objectController } from "../../controllers/objectController.js";

// Read-only view of what is stored in the metadata tables
export default function MetadataManager({ objects }) {
  const [list, setList] = useState([]);

  useEffect(() => {
    Promise.all(objects.map((o) => objectController.metadata(o.name))).then(setList);
  }, [objects]);

  return (
    <>
      <h1>Metadata</h1>
      {list.map((o) => (
        <div className="box" key={o.name}>
          <h3>{o.label}</h3>
          {o.fields.map((f) => (
            <p key={f.name}>
              {f.label}: {f.field_type}{f.is_required ? ", required" : ""}
            </p>
          ))}
        </div>
      ))}
    </>
  );
}
