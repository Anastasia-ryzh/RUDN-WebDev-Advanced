import express from "express";
import { cardsRouter } from "./routes/cards.routes.ts";

export const app = express();

app.use(express.json());
app.use("/cards", cardsRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (err instanceof SyntaxError && "type" in err && err.type === "entity.parse.failed") {
    res.status(400).json({ error: "Некорректный JSON" });
    return;
  }

  console.error(err);
  res.status(500).json({ error: "Внутренняя ошибка сервера" });
});
