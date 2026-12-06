# Отчёт о работе с агентом: mark-card-done (KAN-4)

**Ветка:** feature/mark-card-done · **Коммитов:** 6 · **Период:** 5–6 декабря 2026 года

| Шаг | Что сделал агент | Что я исправила и проверила вручную |
| --- | --- | --- |
| [proposal](openspec/changes/mark-card-done/proposal.md) | Создал `proposal.md` с описанием проблемы, изменений, новой спецификации `card-status-toggle` и Impact. Поправил адреса эндпоинтов (Express, cardsRouter, клиентский fetch), добавил middleware в Impact, уточнил форму `invalidateQueries`. | — |
| [specs](openspec/changes/mark-card-done/specs/card-status-toggle/spec.md) | Создал `spec.md` с двумя требованиями: API-эндпоинт и UI-переключение. 10 сценариев с WHEN/THEN. | — |
| [design](openspec/changes/mark-card-done/design.md) | Создал `design.md` с 5 решениями: PATCH-метод, явное значение `isDone`, путь от чекбокса до доски, middleware-валидация, паттерн обновления. Поправил: убрал утверждение про race-condition, добавил пример с двойным `true`, заменил `null` на `undefined` в результате сервиса, добавил поведение клиента при ошибке. | — |
| [8e45455](https://github.com/Anastasia-ryzh/RUDN-WebDev-Advanced/commit/8e45455) 1.1–1.2 | Добавил `updateCardDone(id, isDone)` в `server/services/cards.service.ts`: `find` по `id`, запись `isDone`, возврат карточки или `undefined`. Проверка через `tsx` — все 5 сценариев прошли. | — |
| [b91748f](https://github.com/Anastasia-ryzh/RUDN-WebDev-Advanced/commit/b91748f) 2.1–2.2 | Создал `server/middleware/validateCardDone.ts`: `typeof isDone !== "boolean"` → 400, иначе `next()`. Проверка через `tsx` — `true`/`false` вызывают `next()`, `"true"`, `1`, `null`, `{}` — 400. | — |
| [7f33077](https://github.com/Anastasia-ryzh/RUDN-WebDev-Advanced/commit/7f33077) 3.1–3.2 | Добавил `updateCardDoneController` в контроллер: `await updateCardDone(...)`, 404 при `undefined`, 200 с карточкой при успехе. Зарегистрировал `cardsRouter.patch("/:id", validateCardDone, updateCardDoneController)`. | — |
| [76efbe5](https://github.com/Anastasia-ryzh/RUDN-WebDev-Advanced/commit/76efbe5) 4.1 | Добавил `toggleCardDone(id, isDone)` в `client/src/api/cards.ts`: `PATCH /api/cards/${id}`, `Content-Type: application/json`, `JSON.stringify({ isDone })`. | — |
| [76efbe5](https://github.com/Anastasia-ryzh/RUDN-WebDev-Advanced/commit/76efbe5) 4.2 | Добавил чекбокс в `BoardCard.tsx`: `mutationFn: (isDone) => toggleCardDone(id, isDone)`, `checked={isDone}`, `event.currentTarget.checked`. Поправил: убрал `useRef`/`confirmedRef`, сделал `checked={isDone}`, зачёркивается только `.title`, название и чекбокс на отдельных строках, подпись «Выполнено». Сборка прошла. | Добавила `return` перед `queryClient.invalidateQueries` в `onSuccess` мутации, чтобы чекбокс оставался заблокированным (`disabled`) до обновления списка. |
| [7f33077](https://github.com/Anastasia-ryzh/RUDN-WebDev-Advanced/commit/7f33077) 5.1–5.5 | Проверила API на временной карточке через `curl`: установка `{"isDone":true}` → 200, `isDone`=`true`, `isUrgent` сохранён; двукратное снятие `{"isDone":false}` → 200 оба раза; пустой объект `{}` и неверные значения `"true"`, `1`, `null` → 400, состояние карточки не изменилось; запрос после удаления → 404. | — |
| 6.1–6.2 | Проверила установку и снятие отметки после обновления страницы. | Поставила галочку → обновила страницу → карточка выполнена. Сняла галочку → обновила страницу → карточка не выполнена. |
| 4.3 | Не проверяла — оставлена открытой. | Заблокировала запрос к карточке в Chrome DevTools → появилось сообщение об ошибке, галочка осталась в прежнем состоянии. Проверка была уже после полуночи 6 декабря. |

## Коммиты постановки и реализации

1. [582b7c1](https://github.com/Anastasia-ryzh/RUDN-WebDev-Advanced/commit/582b7c1) — KAN-4 постановка и спецификация
2. [f575b60](https://github.com/Anastasia-ryzh/RUDN-WebDev-Advanced/commit/f575b60) — KAN-4 решение и план
3. [8e45455](https://github.com/Anastasia-ryzh/RUDN-WebDev-Advanced/commit/8e45455) — KAN-4 обновление отметки в сервисе
4. [b91748f](https://github.com/Anastasia-ryzh/RUDN-WebDev-Advanced/commit/b91748f) — KAN-4 проверка значения isDone в middleware
5. [7f33077](https://github.com/Anastasia-ryzh/RUDN-WebDev-Advanced/commit/7f33077) — KAN-4 маршрут и контроллер изменения отметки
6. [76efbe5](https://github.com/Anastasia-ryzh/RUDN-WebDev-Advanced/commit/76efbe5) — KAN-4 отметка выполнения на карточке

Это коммиты до отчёта и архивации.

## Что осталось незакрытым

- **Пункт 7.2** — архивация изменения: не выполнена, будет после коммита отчёта.
