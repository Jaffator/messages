import { Router, NextFunction } from "express";
export const book = Router();
import { getAuthorById } from "../controllers/authorController";

book.get("/", (req, res) => {
  res.send("books verca ma pekny kozy");
});

function log2(req, res, next) {
  console.log(req.params);
  req.params.bookId = 1;
  console.log(req.params);

  // if (bookId != 3) throw new Error("muj error");

  console.log("middleware2");
  next();
}

book.get("/:bookId", log2, getAuthorById);
