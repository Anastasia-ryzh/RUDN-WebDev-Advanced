import type { Request, Response } from "express";
import { getCards, createCard, deleteCard } from "../services/cards.service.ts";

export async function listCards(req: Request, res: Response) {
  const cards = await getCards();
  res.json(cards);
}

export async function addCard(req: Request, res: Response) {
  const { title } = req.body;

  if (!title || typeof title !== "string" || !title.trim()) {
    res.status(400).json({ error: "title обязателен и не может быть пустым" });
    return;
  }

  const card = await createCard(title);
  res.status(201).json(card);
}

export async function removeCard(req: Request<{ id: string }>, res: Response) {
  const deleted = await deleteCard(req.params.id);

  if (!deleted) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }

  res.status(204).end();
}