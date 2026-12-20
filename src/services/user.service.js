import bcrypt from 'bcrypt';

import {
  findUserByEmail,
  createUser,
} from '../repositories/user.repository.js';

// 이메일 중복 확인
export const checkEmail = async (email) => {
  const user = await findUserByEmail(email);

  return !user;
};

const createDuplicateEmailError = () => {
  const error = new Error('이미 가입된 이메일입니다.');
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
    if (error.code === 'ER_DUP_ENTRY') {
      throw createDuplicateEmailError();
    }
    throw error;
  }
};