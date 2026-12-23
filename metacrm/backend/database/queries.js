export const queries = {
  getObjects: `SELECT o.name, o.label, COUNT(r.id)::int AS total
    FROM object_definitions o LEFT JOIN records r ON r.object_id = o.id
    GROUP BY o.id ORDER BY o.id`,
  getObjectByName: "SELECT * FROM object_definitions WHERE name = $1",
  getFieldsByObjectId: "SELECT * FROM field_definitions WHERE object_id = $1 ORDER BY sort_order, id",
  getRecordsByObjectId: "SELECT id, data FROM records WHERE object_id = $1 ORDER BY id",
  createRecord: "INSERT INTO records (object_id, data) VALUES ($1, $2) RETURNING id, data",
  updateRecord: `UPDATE records SET data = $1, updated_at = NOW()
    WHERE id = $2 AND object_id = $3 RETURNING id, data`,
  deleteRecord: "DELETE FROM records WHERE id = $1 AND object_id = $2",
};
