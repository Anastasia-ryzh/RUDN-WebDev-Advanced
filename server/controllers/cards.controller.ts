import type { Request, Response } from "express";
import { getCards, createCard, deleteCard } from "../services/cards.service.ts";

const MAX_CARD_ID = 2_147_483_647; // Верхняя граница INTEGER в PostgreSQL.

export async function listCards(req: Request, res: Response) {
  const cards = await getCards();
  res.json(cards);
}

export async function addCard(req: Request, res: Response) {
  const { title } = req.body;
  const card = await createCard(title);
  res.status(201).json(card);
}

export async function removeCard(req: Request<{ id: string }>, res: Response) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0 || id > MAX_CARD_ID || String(id) !== req.params.id) {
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
