import express from "express";
import userRouter from "./routes/user.route.js";
import cors from "cors";

export const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }));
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