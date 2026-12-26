import express from "express";

import {
  checkEmailController,
  signupController,
  loginController,
  logoutController
} from "../controllers/user.controller.js";

const router = express.Router();

router.get("/check-email", checkEmailController);
router.post("/signup", signupController);
router.post("/login", loginController);
router.post("/logout", logoutController);

export default router;
