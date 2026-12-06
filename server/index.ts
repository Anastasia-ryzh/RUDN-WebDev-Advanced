import express from "express";
import { cardsRouter } from "./routes/cards.routes.ts";
import { pool } from "./db/pool.ts";

const app = express();

app.use(express.json());

app.use("/cards", cardsRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: "Внутренняя ошибка сервера" });
});

const check = await pool.query("SELECT count(*) FROM cards");
console.log("Карточек в базе:", check.rows[0].count);

app.listen(3001, () => {
  console.log("Сервер запущен: http://localhost:3001");
});