import type { Request, Response } from "express";
import { getCards, createCard, deleteCard, updateCardDone } from "../services/cards.service.ts";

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
  const deleted = await deleteCard(req.params.id);

  if (!deleted) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }

  res.status(204).end();
}

export async function updateCardDoneController(req: Request<{ id: string }>, res: Response) {
  const card = await updateCardDone(req.params.id, req.body.isDone);

  if (!card) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }

  res.status(200).json(card);
}