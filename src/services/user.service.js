import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import {
  findUserByEmail,
  createUser,
  findUserForLogin,
  findUserById
} from "../repositories/user.repository.js";

// 이메일 중복 확인
export const checkEmail = async (email) => {
  const user = await findUserByEmail(email);

  return !user;
};

const createDuplicateEmailError = () => {
  const error = new Error("이미 가입된 이메일입니다.");
  error.statusCode = 409;
  return error;
};

// 회원가입
export const signup = async (email, password) => {
  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    throw createDuplicateEmailError();
  }

  const passwordHash = await bcrypt.hash(password, 10);

  try {
    const id = await createUser(email, passwordHash);
    return { id, email };
  } catch (error) {
    // 동시에 같은 이메일로 가입한 경우 UNIQUE 제약에 걸림
    if (error.code === "ER_DUP_ENTRY") {
      throw createDuplicateEmailError();
    }
    throw error;
  }
};

// 로그인
export const login = async (email, password) => {
  const user = await findUserForLogin(email);

  const isVaild =
    user &&
    !user.deleted_at &&
    (await bcrypt.compare(password, user.password_hash));

  if (!isVaild) {
    const error = new Error("이메일 또는 비밀번호가 올바르지 않습니다.");
    error.statusCode = 401;
    throw error;
  }

  const token = jwt.sign({ sub: String(user.id) }, process.env.JWT_SECRET, {
    algorithm: "HS256",
    expiresIn: process.env.JWT_EXPIRES_IN || "1h",
  });

  return { token, user: { id: user.id, email: user.email } };
};

export const getMe = async (id) => {
  const user = await findUserById(id);

  if (!user || user.deleted_at) {
    const error = new Error("로그인이 필요합니다.");
    error.statusCode = 401;
    throw error;
  }

  return { id: user.id, email: user.email };
};