import express from "express";
import {
  forgotPasswordController,
  loginController,
  registerController,
  testcontroller,
} from "../controllers/authcontroller.js";
import { isAdmin, requireSignIn } from "../middlewares/authmiddleware.js";

const router = express.Router();

// create routes

// register route
router.post("/register", registerController);

// login routes
router.post("/login", loginController);

// forget password
router.post("/forgot-password", forgotPasswordController);

// test routes
router.get("/test", requireSignIn, isAdmin, testcontroller);

// protected user routes
router.get("/user-auth", requireSignIn, (req, res) => {
  res.status(200).send({ ok: true });
});
// protect admin routes
router.get("/admin-auth", requireSignIn, isAdmin, (req, res) => {
  res.status(200).send({ ok: true });
});

export default router;
