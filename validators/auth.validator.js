import { body, validationResult } from "express-validator";
import { user } from "../models/user.model.js";

const registerValidator = [
  body("username")
    .trim()
    .notEmpty()
    .withMessage("Enter a Username")
    .bail()
    .isAlphanumeric()
    .withMessage("Username must contain only letters and numbers")
    .bail()
    .isLength({ min: 3, max: 20 })
    .withMessage("Username must be 3 to 20 characters")
    .bail()
    .escape(),

  body("email")
    .trim()
    .isEmail()
    .withMessage("Please provide a valied email Id")
    .bail()
    .normalizeEmail()
    .custom(async (value) => {
      const User = await user.findOne({ email: value });
      if (User) {
        throw new Error("Email already exists");
      }
      return true;
    }),

  body("password")
    .isStrongPassword()
    .withMessage(
      "Please must be a capital letter, special character symbol and 8 character",
    )
    .bail(),

  body("confirmPassword")
    .notEmpty()
    .withMessage("Confirm password is required")
    .bail()
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error("Password and Confirm Password does not match");
      }
      return true;
    }),
];



export const loginValidator = [
  body("email")
    .trim()
    .notEmpty().withMessage("Email zaroori hai")
    .isEmail().withMessage("Email sahi nahi hai"),

  body("password")
    .notEmpty().withMessage("Password zaroori hai"),
];

export { registerValidator, validationResult };
