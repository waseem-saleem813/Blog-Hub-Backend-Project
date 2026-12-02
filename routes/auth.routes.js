import express from "express";
const router = express.Router();

router.get("/register", (req, res) => {
    res.render("auth/register")
});

router.post("/register", (req, res) => {
    res.redirect("/auth/login")
});

router.get("/login", (req, res) => {
    res.render("auth/login")
});

router.post("/login", (req, res) => {
    res.redirect("/posts")

});

router.post("/logout", (req, res) => {
   res.redirect("/auth/login");
});


export default router