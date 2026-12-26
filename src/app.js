import express from "express";
import userRouter from "./routes/user.route.js";
import cookieParser from "cookie-parser";
import cors from "cors";

export const app = express();
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN ?? "http://localhost:5173",
    credentials: true, // 쿠키 주고받기 허용
  })
);
app.use(cookieParser());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/users", userRouter);

app.use((err, req, res, next) => {
  const status = err.statusCode || 500;

  if (status === 500) console.error(err);

  res.status(status).json({
    message: status === 500 ? "서버 오류가 발생했습니다." : err.message,
  });
});
