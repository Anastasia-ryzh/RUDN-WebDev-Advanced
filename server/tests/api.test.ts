import { describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "../app.ts";
import { setupTestDatabase } from "./testDb.ts";

setupTestDatabase();

describe("/cards", () => {
  it("GET /cards", async () => {
    const res = await request(app).get("/cards");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body).toHaveLength(3);

    for (const card of res.body) {
      expect(card.id).toMatch(/^[1-9]\d*$/);
      expect(card.title).toMatch(/\S/);
      expect(card.isDone).toBeTypeOf("boolean");
      expect(card.isUrgent).toBeTypeOf("boolean");
    }
  });

  it("GET /cards?hideDone=true возвращает только невыполненные карточки", async () => {
    const all = await request(app).get("/cards").expect(200);
    const res = await request(app).get("/cards?hideDone=true").expect(200);

    expect(res.body).toHaveLength(2);
    for (const card of res.body) {
      expect(card.isDone).toBe(false);
      expect(all.body).toContainEqual(card);
    }
    expect(res.body[0].id).not.toBe(res.body[1].id);
  });

  it("GET /cards?hideDone=false возвращает все карточки", async () => {
    const all = await request(app).get("/cards").expect(200);
    const res = await request(app).get("/cards?hideDone=false").expect(200);

    expect(res.body).toHaveLength(all.body.length);
    expect(res.body).toEqual(expect.arrayContaining(all.body));
  });

  it.each(["", "1", "TRUE", "abc", "true&hideDone=false"])(
    "GET /cards?hideDone=%s отклоняет неверный фильтр",
    async (value) => {
      const res = await request(app).get(`/cards?hideDone=${value}`).expect(400);
      expect(res.body).toEqual({ error: "hideDone должен быть true или false" });
    },
  );

  it("POST /cards", async () => {
    const before = await request(app).get("/cards").expect(200);
    const res = await request(app).post("/cards").send({ title: "card" });

    expect(res.statusCode).toBe(201);
    expect(res.body).toEqual({
      id: expect.stringMatching(/^[1-9]\d*$/),
      title: "card",
      isDone: false,
      isUrgent: false,
    });
    expect(before.body).not.toContainEqual(expect.objectContaining({ id: res.body.id }));

    await request(app).delete(`/cards/${res.body.id}`).expect(204);
  });
});
