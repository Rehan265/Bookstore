import Book from "../models/book.js";

const getAllBooks = async (request, responce) => {
  try {
    const books = await Book.find();

    responce.status(200);
    responce.json({
      success: true,
      count: books.length,
      data: books,
    });
  } catch (error) {
    responce.status(404);
    throw new Error(error.message);
  }
};
const createBook = async (request, responce) => {
  try {
    const { bookName, bookPrice, bookAuthor, bookPublishDate } = request.body;

    if (!bookName || !bookPrice || !bookAuthor || !bookPublishDate) {
      responce.status(404);
      throw new Error("All Fields Are Required");
    }

    const bookCreated = await Book.create({
      bookName,
      bookPrice,
      bookAuthor,
      bookPublishDate,
    });

    responce.status(201);
    responce.json({
      success: true,
      msg: "Book created successfully",
      bookId: bookCreated?._id,
    });
  } catch (error) {
    responce.status(404);
    throw new Error(error.message);
  }
};
const getBookById = async (request, responce) => {
  try {
    const bookById = await Book.findById(request.params.id);

    if (bookById) {
      responce.status(200);
      responce.json({
        success: true,
        data: bookById,
      });
    } else {
      responce.status(404);
      throw new Error("Book Not Found");
    }
  } catch (error) {
    responce.status(404);
    throw new Error(error.message);
  }
  responce.status(200);
  responce.json({
    msg: `GET Book Of Id ${request.params.id}`,
  });
};
const deleteBookById = async (request, responce) => {
  try {
    const bookToBeDeleted = await Book.findById(request.params.id);

    if (bookToBeDeleted) {
      await Book.findByIdAndDelete(request.params.id);
      responce.status(200);
      responce.json({
        success: true,
        msg: "Book deleted successfully",
      });
    } else {
      responce.status(404);
      throw new Error("Book Not Found");
    }
  } catch (error) {
    responce.status(404);
    throw new Error(error.message);
  }
  responce.status(200);
  responce.json({
    msg: `Delete Book Of Id ${request.params.id}`,
  });
};
const updateBookById = async (request, responce) => {
  try {
    const bookToBeUpdated = await Book.findById(request.params.id);

    if (bookToBeUpdated) {
      await Book.findByIdAndUpdate(request.params.id, request.body);
      responce.status(200);
      responce.json({
        success: true,
        msg: "Book updated successfully",
      });
    } else {
      responce.status(404);
      throw new Error("Book Not Found");
    }
  } catch (error) {
    responce.status(404);
    throw new Error(error.message);
  }
  responce.status(200);
  responce.json({
    msg: `Update Book Of Id ${request.params.id}`,
  });
};

export { getAllBooks, createBook, deleteBookById, updateBookById, getBookById };
