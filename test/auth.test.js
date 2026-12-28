import { describe, test, beforeEach, afterEach, after } from "node:test";
import { app } from "../src/app.js";
import { pool } from "../src/config/db.js";
import assert from "node:assert/strict";
import bcrypt from "bcrypt";
import request from "supertest";

const login_url = "/users/login";

const test_email = "test_user@example.com";
const valid_password = "Test1234!";

let userId;

const login = (body) => request(app).post(login_url).send(body);

beforeEach(async () => {
  await pool.query("DELETE FROM users WHERE email = ?", [test_email]);

  //DB에 직접 삽입
  const hash = await bcrypt.hash(valid_password, 4);
  const [result] = await pool.query(
    "INSERT INTO users(email, password_hash) VALUES (?, ?)",
    [test_email, hash],
  );
  userId = result.insertId;
});

afterEach(async () => {
  await pool.query("DELETE FROM users WHERE email = ?", [test_email]);
});

after(async () => {
  await pool.end();
});

describe("POST /user/login", () => {
  test("존재하는 유저로 로그인 시 200과 유저 정보를 돌려준다", async () => {
    const res = await login({ email: test_email, password: valid_password });

    assert.equal(res.status, 200);
    assert.equal(res.body.id, userId);
    assert.equal(res.body.email, test_email);
  });
});
