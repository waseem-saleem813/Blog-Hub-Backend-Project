import express from "express";
import {
  registerValidator,
  validationResult,
} from "../validators/auth.validator.js";

const router = express.Router();

router.get("/register", (req, res) => {
  res.render("auth/register");
});

router.post("/register", registerValidator, (req, res) => {
  console.log("Request Body:", req.body);
  const error = validationResult(req);
  if (!error.isEmpty()) {
    return res.status(400).json({
      errors: error.array(),
    });
  }
  res.send("Registration successful");

  //   res.redirect("/auth/login");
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
