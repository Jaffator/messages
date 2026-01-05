import { Router } from "express";
export const author = Router();

author.get("/", (req, res) => {
  res.send("author");
});
author.get("/:authorID", (req, res) => {
  const { authorID } = req.params;
  res.send(`Book ID: ${authorID}`);
});
