import {validationResult } from "express-validator";
import { post } from "../models/post.model.js";

export const loadOwnedPost = async (req, res, next) => {
  try {
    const errors = validationResult(req).array();
    const idError = errors.find((err) => err.path === "id");

    if (idError) {
      return res.status(404).render("404");
    }

    const foundPost = await post.findById(req.params.id);

    if (!foundPost) {
      return res.status(404).render("404");
    }

    const isAuthor = foundPost.author.equals(req.session.user.id);

    if (!isAuthor) {
      return res.status(404).render("404");
    }
    
    req.foundPost = foundPost
    next();
  } catch (error) {
    next(error);
  }
};
