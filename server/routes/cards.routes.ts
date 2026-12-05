import { Router } from "express";
import { listCards, addCard, removeCard } from "../controllers/cards.controller.ts";
import { validateNewCard } from "../middleware/validateNewCard.ts";

export const cardsRouter = Router();

cardsRouter.get("/", listCards);
cardsRouter.post("/", validateNewCard, addCard);
cardsRouter.delete("/:id", removeCard);