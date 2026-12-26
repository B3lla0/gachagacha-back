import {
  signupSchema,
  checkEmailSchema,
  loginSchema,
} from "../schemas/user.schema.js";
import { checkEmail, signup, login, getMe } from "../services/user.service.js";
import {
  AUTH_COOKIE,
  authCookieOptions,
  AUTH_COOKIE_MAX_AGE,
} from "../config/cookie.js";

export const signupController = async (req, res, next) => {
  try {
    const validation = signupSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        message: validation.error.issues[0].message,
        errors: validation.error.issues,
      });
    }

    const { email, password } = validation.data;

    const user = await signup(email, password);

    return res.status(201).json(user); // { id, email }
  } catch (error) {
    next(error);
  }
};

// 이메일 중복 확인
export const checkEmailController = async (req, res, next) => {
  try {
    const validation = checkEmailSchema.safeParse(req.query);

    if (!validation.success) {
      return res.status(400).json({
        message: "이메일 형식이 올바르지 않습니다.",
        errors: validation.error.issues,
      });
    }

    const available = await checkEmail(validation.data.email);

    return res.status(200).json({
      available,
      message: available
        ? "사용 가능한 이메일입니다."
        : "이미 가입된 이메일입니다.",
    });
  } catch (error) {
    next(error);
  }
};

// 로그인
export const loginController = async (req, res, next) => {
  try {
    const validation = loginSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({
        message: "입력값이 올바르지 않습니다.",
      });
    }

    const { token, user } = await login(
      validation.data.email,
      validation.data.password
    );

    res.cookie(AUTH_COOKIE, token, {
      ...authCookieOptions,
      maxAge: AUTH_COOKIE_MAX_AGE,
    });

    return res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

// 로그아웃
export const logoutController = (req, res) => {
  res.clearCookie(AUTH_COOKIE, authCookieOptions);
  return res.status(204).end();
};

export const meController = async (req, res, next) => {
  try {
    const user = await getMe(req.user.id);
    return res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};
