import { Router } from "express";
import { listCards, addCard, removeCard, updateCardDoneController } from "../controllers/cards.controller.ts";
import { validateNewCard } from "../middleware/validateNewCard.ts";
import { validateCardDone } from "../middleware/validateCardDone.ts";

export const cardsRouter = Router();

cardsRouter.get("/", listCards);
cardsRouter.post("/", validateNewCard, addCard);
cardsRouter.delete("/:id", removeCard);
cardsRouter.patch("/:id", validateCardDone, updateCardDoneController);