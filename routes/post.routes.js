import express from "express";
let router = express.Router();

router.get("/", (req, res) => {
  res.redirect("/posts");
});

router.get("/posts", (req, res) => {
  res.render("posts/index");
});


router.get("/posts/new", (req, res) => {
  res.render("posts/new");
});

router.post("/posts", (req, res) => {
  res.redirect("/posts/:id");
});

router.get("/posts/mine", (req, res) => {
  res.render("posts/my-posts");
});

router.get("/posts/:id", (req, res) => {
  res.render("posts/show");
});

router.get("/posts/:id/edit ", (req, res) => {
  res.render("posts/edit");
});

router.post("/posts/:id/update", (req, res) => {
  res.redirect("/posts/:id");
});

router.post("/posts/:id/delete", (req, res) => {
  res.render("/posts/mine");
});

export default router