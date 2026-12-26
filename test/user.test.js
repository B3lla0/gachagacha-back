import { test, beforeEach, afterEach, after, describe } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { app } from "../src/app.js";
import { pool } from "../src/config/db.js";

const base = "/users";
const test_email = "test_user@example.com";

beforeEach(async () => {
  await pool.query("DELETE FROM users WHERE email = ?", [test_email]);
});

afterEach(async () => {
  await pool.query("DELETE FROM users WHERE email = ?", [test_email]);
});

after(async () => {
  await pool.end();
});

describe("POST /signup", () => {
  test("올바른 이메일일 시 201과 유저 정보를 돌려준다", async () => {
    const res = await request(app)
      .post(`${base}/signup`)
      .send({ email: test_email, password: "password123" });
    assert.equal(res.status, 201);
    assert.equal(res.body.email, test_email);
    assert.ok(res.body.id);
  });

  test("비밀번호가 8자 미만일 시 400", async () => {
    const res = await request(app).post(`${base}/signup`).send({
      email: test_email,
      password: "1234567",
    });
    assert.equal(res.status, 400);
  });

  test("비밀번호가 72자를 넘을 시 400", async () => {
    const res = await request(app)
      .post(`${base}/signup`)
      .send({
        email: test_email,
        password: "a".repeat(73),
      });
    assert.equal(res.status, 400);
  });
});
