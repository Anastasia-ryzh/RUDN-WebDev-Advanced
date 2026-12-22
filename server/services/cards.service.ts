import * as cardsRepository from "../repositories/cards.repository.ts";
import type { Card } from "../types/card.ts";

// Временно, до темы 6: пока входа нет, все карточки создаёт один и тот же пользователь.
// Это id пользователя из seed.sql — после npm run db:reset он всегда равен 1.
const CURRENT_USER_ID = 1;

export async function getCards(): Promise<Card[]> {
  return cardsRepository.findAll();
}

export async function createCard(title: string): Promise<Card> {
  return cardsRepository.insert(title.trim(), CURRENT_USER_ID);
}

export async function deleteCard(id: string): Promise<boolean> {
  // Пока контроллер передаёт строку, проверяем формат и диапазон INTEGER здесь.
  const cardId = Number(id);

  if (!/^[1-9]\d*$/.test(id) || cardId > 2_147_483_647) {
    return false;
  }

  return cardsRepository.deleteById(cardId);
}
