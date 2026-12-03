import express from "express";
import {
  registerValidator,
  validationResult,
} from "../validators/auth.validator.js";
import bcrypt from "bcryptjs";
import { user } from "../models/user.model.js";

const router = express.Router();

router.get("/register", (req, res) => {
  res.render("auth/register", { errors: [], old: {} });
});

router.post("/register", registerValidator, async (req, res) => {
  try {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res.status(400).render("auth/register", {
        errors: error.array(),
        old: req.body,
      });
    }
    let { username, email, password } = req.body;
    const hashPassword = await bcrypt.hash(password, 10);
    await user.create({ username, email, password: hashPassword });
    req.session.success = "Account successfuly created";
    res.redirect("/auth/login");
  } catch (err) {
    next(err);
  }
});

router.get("/login", (req, res) => {
  res.render("auth/login");
});

router.post("/login", (req, res) => {
  res.redirect("/posts");
});

router.post("/logout", (req, res) => {
  res.redirect("/auth/login");
});

export default router;
