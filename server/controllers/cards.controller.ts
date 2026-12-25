import type { Request, Response } from "express";
import { getCards, createCard, deleteCard, updateCardDone } from "../services/cards.service.ts";

const MAX_CARD_ID = 2_147_483_647; // Верхняя граница INTEGER в PostgreSQL.

function parseCardId(value: string): number | null {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0 || id > MAX_CARD_ID || String(id) !== value) {
    return null;
  }
  return id;
}

export async function listCards(req: Request, res: Response) {
  const { hideDone } = req.query;

  if (hideDone !== undefined && hideDone !== "true" && hideDone !== "false") {
    res.status(400).json({ error: "hideDone должен быть true или false" });
    return;
  }

  const cards = await getCards(hideDone === "true");
  res.json(cards);
}

export async function addCard(req: Request, res: Response) {
  const { title } = req.body;
  const card = await createCard(title);
  res.status(201).json(card);
}

export async function removeCard(req: Request<{ id: string }>, res: Response) {
  const id = parseCardId(req.params.id);
  if (id === null) {
    res.status(400).json({ error: "id карточки должен быть целым положительным числом" });
    return;
  }

  const deleted = await deleteCard(id);

  if (!deleted) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }

  res.status(204).end();
}

export async function updateCardDoneController(req: Request<{ id: string }>, res: Response) {
  const id = parseCardId(req.params.id);
  if (id === null) {
    res.status(400).json({ error: "id карточки должен быть целым положительным числом" });
    return;
  }

  const card = await updateCardDone(id, req.body.isDone);

  if (card === null) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }

  res.status(200).json(card);
}
