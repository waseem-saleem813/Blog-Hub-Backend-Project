import express from "express";
import {
  registerValidator,
  loginValidator,
} from "../validators/auth.validator.js";
import { validationResult } from "express-validator";
import { isGuest, isLoggedIn } from "../middleware/auth.js";
import bcrypt from "bcryptjs";
import { user } from "../models/user.model.js";

const router = express.Router();

router.get("/register", isGuest, (req, res) => {
  res.render("auth/register", { errors: [], old: {} });
});

router.post("/register", isGuest, registerValidator, async (req, res, next) => {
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
    req.session.success = "Account successfuly";
    res.redirect("/auth/login");
  } catch (err) {
    if(err.code === 11000 && err.keyPattern.username === 1){
      res.status(400).render("auth/register", {
        errors: [{msg: "username already exists!"}],
        old: req.body
      })
    } else if (err.code === 11000 && err.keyPattern.email === 1) {
      res.status(400).render("auth/register", {
        errors: [{msg: "email already exists!"}],
        old: req.body
      })
    } else{
      next(err);
    }
  }
});

router.get("/login",isGuest, (req, res) => {
  res.render("auth/login");
});

router.post("/login", isGuest, loginValidator, async (req, res, next) => {
  try {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res.status(400).render("auth/login", {
        errors: error.array(),
        old: req.body,
      });
    }

    let { email, password } = req.body;
    let foundUser = await user.findOne({ email });
    let isMatch =
      foundUser && (await bcrypt.compare(password, foundUser.password));

    if (!isMatch) {
      return res.status(401).render("auth/login", {
        errors: [{ msg: "Email or Password anyone is wrong" }],
        old: { email },
      });
    }

    req.session.user = { id: foundUser._id, username: foundUser.username };
    req.session.success = "Login successfully"
    res.redirect("/posts");
  } catch (err) {
    next(err);
  }
});

router.post("/logout", isLoggedIn, (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie("connect.sid");
    res.redirect("/auth/login");
  });
});

export default router;