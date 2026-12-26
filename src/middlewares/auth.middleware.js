import jwt from "jsonwebtoken";
import { AUTH_COOKIE } from "../config/cookie.js";

export const authenticate = (req, res, next) => {
  const token = req.cookies?.[AUTH_COOKIE];

  if (!token) {
    return res.status(401).json({ message: "로그인이 필요합니다." });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });

    req.user = { id: Number(payload.sub) };
    next();
  } catch {
    return res
      .status(401)
      .json({ message: "유효하지 않거나 만료된 토큰입니다." });
  }
};