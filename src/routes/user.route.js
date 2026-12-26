import express from "express";
import {
  checkEmailController,
  signupController,
  loginController,
  logoutController,
  meController
} from "../controllers/user.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/check-email", checkEmailController);
router.post("/signup", signupController);
router.post("/login", loginController);
router.post("/logout", logoutController);
router.get("/me", authenticate, meController);

export default router;
