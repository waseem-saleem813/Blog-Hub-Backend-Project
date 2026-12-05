import { body, validationResult } from "express-validator";

const postValidator = [
  body("title").trim().notEmpty().withMessage("Title must be required").isLength({max: 120 })
  .withMessage("Title should not exceed 120 characters."),
  body("category").isIn(["Tech", "Life", "Education", "Other"]).default("Other")
  .withMessage("The category is not correct."),
  body("content").trim().notEmpty().withMessage("Content must be required").bail().isLength({ min: 20 })
  .withMessage("The content should be 20 characters long."),
];

export {postValidator, validationResult};
