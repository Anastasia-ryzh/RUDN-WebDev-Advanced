import { readFileSync } from "node:fs";
import { afterAll, beforeEach } from "vitest";
import { pool } from "../db/pool.ts";

const schema = readFileSync(new URL("../db/schema.sql", import.meta.url), "utf8");
const seed = readFileSync(new URL("../db/seed.sql", import.meta.url), "utf8");

export function setupTestDatabase() {
  beforeEach(async () => {
    const client = await pool.connect();
    try {
      // Проверяем именно то соединение, на котором будем восстанавливать таблицы.
      const { rows } = await client.query("SELECT current_database() AS name");
      if (rows[0].name !== "kanban_test") {
        throw new Error("Сброс разрешён только в kanban_test");
      }

      await client.query(schema);
      await client.query(seed);
    } finally {
      client.release();
    }
  });

  afterAll(async () => {
    await pool.end();
  });
}
