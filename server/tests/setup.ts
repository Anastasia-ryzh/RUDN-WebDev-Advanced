import { existsSync } from "node:fs";

// Загружаем настройки до импорта app и создания пула.
if (existsSync(".env.test")) {
  process.loadEnvFile(".env.test");
}

const address = process.env.DATABASE_URL;
const url = address && URL.canParse(address) ? new URL(address) : null;

if (
  !url ||
  !["postgres:", "postgresql:"].includes(url.protocol) ||
  !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname) ||
  url.pathname !== "/kanban_test" ||
  url.search
) {
  throw new Error("Для тестов укажите в .env.test адрес локальной базы kanban_test без параметров");
}
