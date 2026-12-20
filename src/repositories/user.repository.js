import { pool } from "../config/db.js";

// 이메일 중복 확인
export const findUserByEmail = async (email) => {
  const [rows] = await pool.execute(
    "SELECT id, email FROM users WHERE email = ?",
    [email]
  );

  return rows[0] || null;
};

// 회원가입 정보 저장
export const createUser = async (email, passwordHash) => {
  const [result] = await pool.execute(
    "INSERT INTO users (email, password_hash) VALUES (?, ?)",
    [email, passwordHash]
  );

  return result.insertId;
};
