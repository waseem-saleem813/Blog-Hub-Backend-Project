import express from "express";
import { param, validationResult } from "express-validator";
import { isLoggedIn } from "../middleware/auth.js";
import { postValidator } from "../validators/post.validator.js";
import { post } from "../models/post.model.js";

const router = express.Router();
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

router.get("/", async (req, res, next) => {
  try {
    const q = typeof req.query.q === "string"
  ? req.query.q.trim()
  : "";
    const filter = q
      ? { title: { $regex: escapeRegex(q), $options: "i" } }
      : {};

    const page = Math.max(1, parseInt(req.query.page) || 1);
    const result = await post.paginate(
      filter,
      {
        page,
        limit: 5,
        sort: { createdAt: -1 },
        populate: { path: "author", select: "username" },
      },
    );

    res.render("posts/index", {
      posts: result.docs,
      pagination: {
        page: result.page,
        totalPages: result.totalPages,
        total: result.totalDocs,
      },
      q
    });
  } catch (err) {
    next(err);
  }
});

// GET /posts/new
router.get("/new", isLoggedIn, (req, res) => {
  res.render("posts/new", { errors: [], old: {} });
});

// POST /posts
router.post("/", isLoggedIn, postValidator, async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("posts/new", {
        errors: errors.array(),
        old: req.body,
      });
    }

    const { title, category, content } = req.body;
    const newPost = await post.create({
      title,
      category,
      content,
      author: req.session.user.id,
    });

    req.session.success = "Post successfully created!";
    res.redirect(`/posts/${newPost._id}`);
  } catch (err) {
    next(err);
  }
});

// GET /posts/mine  (Phase 7 mein asli banega)
router.get("/mine", isLoggedIn, (req, res) => {
  res.render("posts/my-posts")
});

// GET /posts/:id
router.get("/:id", param("id").isMongoId(), async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(404).render("404");
    }

    const foundPost = await post
      .findById(req.params.id)
      .populate("author", "username");

    if (!foundPost) {
      return res.status(404).render("404");
    }

    res.render("posts/show", { post: foundPost });
  } catch (err) {
    next(err);
  }
});

// Phase 8 mein asli banen ge (abhi placeholder)
router.get("/:id/edit", isLoggedIn, (req, res) => {
  res.send("edit form");
});

router.post("/:id/update", isLoggedIn, (req, res) => {
  res.redirect(`/posts/${req.params.id}`);
});

router.post("/:id/delete", isLoggedIn, (req, res) => {
  res.redirect("/posts/mine");
});

export default router;
