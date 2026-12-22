import { describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "../app.ts";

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
