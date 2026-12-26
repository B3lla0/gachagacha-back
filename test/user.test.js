import { test, beforeEach, afterEach, after, describe } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { app } from "../src/app.js";
import { pool } from "../src/config/db.js";

const base = "/users";
const test_email = "test_user@example.com";
const valid_password = "Test1234!";

beforeEach(async () => {
  await pool.query("DELETE FROM users WHERE email = ?", [test_email]);
});

afterEach(async () => {
  await pool.query("DELETE FROM users WHERE email = ?", [test_email]);
});

after(async () => {
  await pool.end();
});

const signup = (body) => request(app).post(`${base}/signup`).send(body);

describe("POST /signup", () => {
  test("올바른 정보일 시 201과 유저 정보를 돌려준다", async () => {
    const res = await signup({ email: test_email, password: valid_password });

    assert.equal(res.status, 201);
    assert.equal(res.body.email, test_email);
    assert.ok(res.body.id);
    assert.equal(res.body.password, undefined);
    assert.equal(res.body.password_hash, undefined);
  });

  test("비밀번호는 평문이 아닌 해시로 저장된다", async () => {
    await signup({ email: test_email, password: valid_password });

    const [rows] = await pool.query(
      "SELECT password_hash FROM users WHERE email = ?",
      [test_email]
    );

    assert.equal(rows.length, 1);
    assert.notEqual(rows[0].password_hash, valid_password);
    assert.match(rows[0].password_hash, /^\$2[aby]\$/);
  });

  test("대문자 이메일은 소문자로 저장된다", async () => {
    const res = await signup({
      email: test_email.toUpperCase(),
      password: valid_password,
    });

    assert.equal(res.status, 201);
    assert.equal(res.body.email, test_email);
  });

  test("이미 가입된 이메일일 시 409", async () => {
    await signup({ email: test_email, password: valid_password });
    const res = await signup({ email: test_email, password: valid_password });

    assert.equal(res.status, 409);
  });

  describe("비밀번호 규칙", () => {
    const invalidPasswords = [
      { name: "8자 미만", password: "Te1!abc", message: "8자 이상" },
      {
        name: "72자 초과",
        password: "Aa1!" + "a".repeat(69),
        message: "72자 이하",
      },
      { name: "대문자 없음", password: "test1234!", message: "대문자" },
      { name: "소문자 없음", password: "TEST1234!", message: "소문자" },
      { name: "숫자 없음", password: "Testtest!", message: "숫자" },
      { name: "특수문자 없음", password: "Test12345", message: "특수문자" },
    ];

    for (const { name, password, message } of invalidPasswords) {
      test(`${name}이면 400`, async () => {
        const res = await signup({ email: test_email, password });

        assert.equal(res.status, 400);
        assert.ok(res.body.message.includes(message));
      });
    }

    const validPasswords = [
      { name: "정확히 8자", password: "Aa1!aaaa" },
      { name: "정확히 72자", password: "Aa1!" + "a".repeat(68) },
    ];

    for (const { name, password } of validPasswords) {
      test(`${name}이면 201`, async () => {
        const res = await signup({ email: test_email, password });

        assert.equal(res.status, 201);
      });
    }
  });

  describe("이메일 규칙", () => {
    const invalidEmails = [
      { name: "빈 문자열", email: "" },
      { name: "공백만", email: "   " },
      { name: "@ 없음", email: "testexample.com" },
      { name: "도메인 없음", email: "test@" },
      { name: "100자 초과", email: "a".repeat(95) + "@a.com" },
    ];

    for (const { name, email } of invalidEmails) {
      test(`${name}이면 400`, async () => {
        const res = await signup({ email, password: valid_password });

        assert.equal(res.status, 400);
      });
    }
  });

  describe("필수값", () => {
    test("이메일 누락 시 400", async () => {
      const res = await signup({ password: valid_password });

      assert.equal(res.status, 400);
    });

    test("비밀번호 누락 시 400", async () => {
      const res = await signup({ email: test_email });

      assert.equal(res.status, 400);
    });

    test("빈 body면 400", async () => {
      const res = await signup({});

      assert.equal(res.status, 400);
    });
  });
});
