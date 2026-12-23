import { useState } from "react";

export default function DynamicForm({ fields, record, onSubmit }) {
  const [values, setValues] = useState(() =>
    Object.fromEntries(
      fields.map((f) => [f.name, record.data?.[f.name] ?? (f.field_type === "select" ? f.options[0] : "")])
    )
  );

  function submit(e) {
    e.preventDefault();
    onSubmit(values);
  }

  return (
    <form className="box" onSubmit={submit}>
      {fields.map((f) => {
        const props = {
          value: values[f.name],
          required: f.is_required,
          onChange: (e) => setValues({ ...values, [f.name]: e.target.value }),
        };
        return (
          <label key={f.name}>
            {f.label}
            {f.field_type === "select" ? (
              <select {...props}>
                {f.options.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <input type={f.field_type} placeholder={`Enter ${f.label.toLowerCase()}`} {...props} />
            )}
          </label>
        );
      })}
      <button className="primary">Save record</button>
    </form>
  );
}
