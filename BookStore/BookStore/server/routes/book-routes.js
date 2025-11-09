import express from "express";
import {
  createBook,
  deleteBookById,
  getAllBooks,
  getBookById,
  updateBookById,
} from "../controllers/book-controller.js";

const bookRouter = express.Router();

bookRouter.route("/").get(getAllBooks).post(createBook);
bookRouter
  .route("/:id")
  .get(getBookById)
  .put(updateBookById)
  .delete(deleteBookById);

export default bookRouter;
