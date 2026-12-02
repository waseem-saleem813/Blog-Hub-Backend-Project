import mongodbConnect from "./config/db.js";
import app from "./app.js"
import dotenv from "dotenv";
dotenv.config();
const PORT = process.env.PORT || 4000;


mongodbConnect().then(() => {
  app.listen(PORT, () => {
    console.log(`App listen on this port http://localhost:${PORT}:`);
  });
});