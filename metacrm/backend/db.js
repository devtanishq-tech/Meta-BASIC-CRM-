import pg from "pg";

export const db = new pg.Pool({
  connectionString:
    process.env.DATABASE_URL || "postgres://crm:crm123@localhost:5433/metacrm",
});
