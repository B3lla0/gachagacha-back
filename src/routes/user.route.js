import express from "express";

import {
  checkEmailController,
  signupController,
  loginController,
} from "../controllers/user.controller.js";

const router = express.Router();

router.get("/check-email", checkEmailController);
router.post("/signup", signupController);
router.post("/login", loginController);

export default router;
