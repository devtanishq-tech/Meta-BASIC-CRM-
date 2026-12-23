import pg from "pg";

const db = new pg.Pool({
  connectionString:
    process.env.DATABASE_URL || "postgres://crm:crm123@localhost:5433/metacrm",
});

async function seed() {
  const client = await db.connect();

  try {
    await client.query("BEGIN");

    const objects = await client.query(
      `INSERT INTO object_definitions (name, label)
       VALUES ('lead', 'Lead'), ('contact', 'Contact')
       ON CONFLICT (name) DO UPDATE SET label = EXCLUDED.label
       RETURNING id, name`
    );
    const objectIds = Object.fromEntries(objects.rows.map(({ id, name }) => [name, id]));

    const fields = [
      ["lead", "name", "Full Name", "text", true, [], 1],
      ["lead", "email", "Email", "email", true, [], 2],
      ["lead", "company", "Company", "text", false, [], 3],
      ["lead", "status", "Status", "select", false, ["New", "Contacted", "Qualified"], 4],
      ["lead", "city", "City", "text", false, [], 5],
      ["contact", "name", "Full Name", "text", true, [], 1],
      ["contact", "email", "Email", "email", true, [], 2],
      ["contact", "company", "Company", "text", false, [], 3],
    ];

    for (const [objectName, name, label, fieldType, required, options, sortOrder] of fields) {
      await client.query(
        `INSERT INTO field_definitions (object_id, name, label, field_type, is_required, options, sort_order)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         ON CONFLICT (object_id, name) DO UPDATE SET
           label = EXCLUDED.label,
           field_type = EXCLUDED.field_type,
           is_required = EXCLUDED.is_required,
           options = EXCLUDED.options,
           sort_order = EXCLUDED.sort_order`,
        [objectIds[objectName], name, label, fieldType, required, JSON.stringify(options), sortOrder]
      );
    }

    const records = [
      ["lead", { name: "Rahul Sharma", email: "rahul@gmail.com", company: "ABC Technologies", status: "New", city: "Delhi" }],
      ["lead", { name: "Aman Verma", email: "aman@gmail.com", company: "XYZ Solutions", status: "Qualified", city: "Noida" }],
      ["lead", { name: "Priya Singh", email: "priya@gmail.com", company: "PQR Systems", status: "Contacted", city: "Gurugram" }],
      ["lead", { name: "Karan Mehta", email: "karan@gmail.com", company: "TechNova", status: "New", city: "Bangalore" }],
      ["contact", { name: "Ankit Kumar", email: "ankit@gmail.com", company: "ABC Technologies" }],
      ["contact", { name: "Neha Gupta", email: "neha@gmail.com", company: "XYZ Solutions" }],
    ];

    for (const [objectName, data] of records) {
      await client.query(
        "INSERT INTO records (object_id, data) VALUES ($1, $2)",
        [objectIds[objectName], JSON.stringify(data)]
      );
    }

    await client.query("COMMIT");
    console.log("Demo data seeded successfully.");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
    await db.end();
  }
}

seed().catch((error) => {
  console.error("Failed to seed demo data:", error);
  process.exitCode = 1;
});
