export default function DynamicList({ fields, records, onEdit, onDelete }) {
  return (
    <div className="table">
      <table>
        <thead>
          <tr>
            {fields.map((f) => <th key={f.name}>{f.label}</th>)}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r) => (
            <tr key={r.id}>
              {fields.map((f) => <td key={f.name}>{r.data[f.name] ?? "-"}</td>)}
              <td>
                <button onClick={() => onEdit(r)}>Edit</button>
                <button onClick={() => onDelete(r.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
