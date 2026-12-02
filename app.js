import "dotenv/config";          
import express from "express";
import session from "express-session";
import  MongoStore from "connect-mongo";        
import authRouter from "./routes/auth.routes.js";
import postRouter from "./routes/post.routes.js";
const app = express();

app.set("view engine", "ejs");
express.urlencoded({ extended: true });
app.use(express.static("public"));

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
    cookie: { httpOnly: true, maxAge: 1000 * 60 * 60 * 24 },
  })
);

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