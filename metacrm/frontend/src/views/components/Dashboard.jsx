export default function Dashboard({ objects, open }) {
  return (
    <>
      <h1>Dashboard</h1>
      <div className="stats">
        {objects.map((o) => (
          <button className="box" key={o.name} onClick={() => open(o.name)}>
            Total {o.label}s<strong>{o.total}</strong>
          </button>
        ))}
      </div>
    </>
  );
}
