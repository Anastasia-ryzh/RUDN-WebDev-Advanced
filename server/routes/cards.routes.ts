import { Router } from "express";
import { listCards, addCard, removeCard } from "../controllers/cards.controller.ts";

export const cardsRouter = Router();

cardsRouter.get("/", listCards);
cardsRouter.post("/", addCard);
cardsRouter.delete("/:id", removeCard);