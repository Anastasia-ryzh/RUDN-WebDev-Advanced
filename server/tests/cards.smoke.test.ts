import { expect, it } from "vitest";
import request from "supertest";
import { app } from "../app.ts";
import { setupTestDatabase } from "./testDb.ts";

setupTestDatabase();

it("GET /cards возвращает список карточек в формате JSON", async () => {
  const res = await request(app).get("/cards").expect(200).expect("Content-Type", /json/);
  expect(Array.isArray(res.body)).toBe(true);
});

it("GET /cards?hideDone=true возвращает список при включённом фильтре", async () => {
  const res = await request(app)
    .get("/cards?hideDone=true")
    .expect(200)
    .expect("Content-Type", /json/);
  expect(Array.isArray(res.body)).toBe(true);
});
