export const AUTH_COOKIE = "token";

const isProd = process.env.NODE_ENV === "production";

export const authCookieOptions = {
  httpOnly: true,
  secure: isProd,
  sameSite: "lax",
  path: "/",
};

// JWT_EXPIRES_IN(1h)과 같은 값으로 맞출 것
export const AUTH_COOKIE_MAX_AGE = 60 * 60 * 1000;