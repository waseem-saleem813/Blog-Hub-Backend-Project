import express from "express";
import session from "express-session";
import authRouter from "./routes/auth.routes.js";
import postRouter from "./routes/post.routes.js";
const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));

app.use(session({
    secret: "secret123",
    resave: false,
    saveUninitialized: false
}))
app.use((req, res, next) => {
  res.locals.currentUser = req.session.user || null;
  res.locals.success = req.session.success || null;
  res.locals.error = req.session.error || null;
  delete req.session.success;
  delete req.session.error;
  next();
});

app.use("/auth", authRouter);
app.use("/", postRouter);


export default app