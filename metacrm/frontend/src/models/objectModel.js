async function request(path = "", method = "GET", body) {
  const res = await fetch(`/api/objects${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.message || "Cannot reach the backend");
  return json;
}

export const objectModel = {
  list: () => request(),
  metadata: (name) => request(`/${name}/metadata`),
  records: (name) => request(`/${name}/records`),
  create: (name, data) => request(`/${name}/records`, "POST", data),
  update: (name, id, data) => request(`/${name}/records/${id}`, "PUT", data),
  remove: (name, id) => request(`/${name}/records/${id}`, "DELETE"),
};
