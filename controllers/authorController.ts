import { Request, Response, NextFunction } from "express";
import * as db from "./db";

export async function getAuthorById(req: Request, res: Response, next: NextFunction) {
  const { bookId } = req.params;
  console.log(bookId);
  const author = await db.getAuthorById(Number(bookId));

  if (!author) {
    res.status(404).send("Author not found");
    return;
  }

  res.send(`Author id is: ${author?.name}`);
}
