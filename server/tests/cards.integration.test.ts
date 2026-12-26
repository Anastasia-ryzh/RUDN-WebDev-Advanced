import { expect, it } from "vitest";
import request from "supertest";
import { app } from "../app.ts";
import type { Card } from "../types/card.ts";
import { setupTestDatabase } from "./testDb.ts";

setupTestDatabase();

it("создаёт карточку, отмечает её выполненной, скрывает фильтром и удаляет", async () => {
  const api = request(app);
  const headers = await api.head("/cards").expect(200).expect("Content-Type", /json/);
  expect(headers.text).toBeUndefined();

  const before = await api.get("/cards").expect(200);
  const original: Card[] = before.body;
  const title = "Подготовить отчёт по тестированию";
  const created = await api.post("/cards").send({ title }).expect(201);
  const { id } = created.body;
  expect(created.body).toEqual({
    id: expect.stringMatching(/^[1-9]\d*$/),
    title,
    isDone: false,
    isUrgent: false,
  });

  const visible = await api.get("/cards?hideDone=true").expect(200);
  expect(visible.body).toContainEqual(created.body);

  const done = { ...created.body, isDone: true };
  const updated = await api.patch(`/cards/${id}`).send({ isDone: true }).expect(200);
  expect(updated.body).toEqual(done);

  const all = await api.get("/cards").expect(200);
  expect(all.body).toHaveLength(original.length + 1);
  expect(all.body).toContainEqual(done);

  const filtered = await api.get("/cards?hideDone=true").expect(200);
  const pending = original.filter((card) => !card.isDone);
  expect(filtered.body).toHaveLength(pending.length);
  expect(filtered.body).toEqual(expect.arrayContaining(pending));

  const deleted = await api.delete(`/cards/${id}`).expect(204);
  expect(deleted.text).toBe("");

  const after = await api.get("/cards").expect(200);
  expect(after.body).toHaveLength(original.length);
  expect(after.body).toEqual(expect.arrayContaining(original));
});
