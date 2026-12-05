import express from "express";
import { getCards, createCard, deleteCard } from "./services/cards.service.ts";

const app = express();

app.use(express.json());

app.get("/cards", async (req, res) => {
  const cards = await getCards();
  res.json(cards);
});

app.post("/cards", async (req, res) => {
  const { title } = req.body;

  if (!title || typeof title !== "string" || !title.trim()) {
    res.status(400).json({ error: "title обязателен и не может быть пустым" });
    return;
  }

  const card = await createCard(title);
  res.status(201).json(card);
});

app.delete("/cards/:id", async (req, res) => {
  const deleted = await deleteCard(req.params.id);

  if (!deleted) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }

  res.status(204).end();
});

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: "Внутренняя ошибка сервера" });
});

app.listen(3001, () => {
  console.log("Сервер запущен: http://localhost:3001");
});