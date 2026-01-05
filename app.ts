import express from "express";
import path from "path";
import { author } from "./routes/author";
import { book } from "./routes/book";
import { Request as req, Response as res, NextFunction as next } from "express";

const dirname = "d:\\Projects\\Node\\express_test";
const app = express();
app.use(express.static("public"));
app.set("view engine", "ejs");
app.set("views", "views"); // složka se šablonami
app.use(express.urlencoded({ extended: true }));

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
  },
];

app.get("/", (req, res) => {
  res.render("index", { title: "Mini MessageBoard", messages: messages });
});

app.get("/new", (req, res) => {
  res.render("form");
});

app.post("/new", (req, res) => {
  try {
    const msgText = req.body.message;
    const user = req.body.username;
    messages.push({ text: msgText, user: user, added: new Date() });
  } catch {
    throw new Error("something went wrong");
  } finally {
    res.redirect("/");
  }
});

app.get("/messages/:user", (req, res) => {
  const msg = messages.find((message) => message.user === req.params.user);
  // res.redirect("/message");
  console.log(msg);
  res.render("message", { message: msg });
});

const PORT = 3000;
app.listen(PORT, (error) => {
  // This is important!
  // Without this, any startup errors will silently fail
  // instead of giving you a helpful error message.
  if (error) {
    throw error;
  }
  console.log(`My first Express app - listening on port ${PORT}!`);
});
