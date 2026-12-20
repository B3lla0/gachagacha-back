import express from "express";

import {
  checkEmailController,
  signupController,
} from "../controllers/user.controller.js";

const router = express.Router();

router.get("/check-email", checkEmailController);
router.post("/signup", signupController);

export default router;
