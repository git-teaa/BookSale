import Book from "../models/Book.js";
import {
  findDocumentById,
  isValidObjectId,
  checkValidationErrors,
} from "../utils/index.js";
//6814fb768fd14dac8b2a8db4
export const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();
    return res.status(200).json({
      message: "The books have listed successfully",
      books: books,
    });
  } catch (error) {
    //Handle mongoose validation error
    checkValidationErrors(error, "getAllBooks", res);
  }
};

export const getABook = async (req, res) => {
  const id = req.params.id;

  if (isValidObjectId(id, res)) {
    return;
  }

  const book = await findDocumentById(Book, id, res);

  return res.status(200).json({
    message: "The process is successfully",
    book: book,
  });
};

export const createBook = async (req, res) => {
  try {
    const { title, author, description, pageNumber } = req.body;

    const uploader = req.user._id;

    const existingBook = await Book.findOne({
      title,
      author,
    });

    if (existingBook) {
      return res.status(400).json({
        error: "A book with same title and author alreasdy exist",
      });
    }

    const newBook = await Book.create({
      title,
      author,
      description,
      pageNumber,
      uploader,
    });
    
    return res.status(201).json({
      message: "Book created successfully",
      book: newBook,
    });
  } catch (error) {
    //Handle mongoose validation error
    checkValidationErrors(error, "creatingBook", res);
  }
};

export const updateABook = async (req, res) => {
  const id = req.params.id;

  if (isValidObjectId(id, res)) {
    return;
  }

  const book = await findDocumentById(Book, id, res);
  if (!book) return;
  const bookKeys = Object.keys(book.toObject());

  bookKeys.forEach((key) => {
    if (req.body[key]) {
      book[key] = req.body[key] || book[key];
    }
  });

  await book.save();

  return res.status(200).json({
    message: "Güncelleme yapılmıştır.",
    book
  });
};

export const deleteABook = async (req, res) => {
  const id = req.params.id;

  if (isValidObjectId(id, res)) {
    return;
  }

  const book = await findDocumentById(Book, id, res);
  if (!book) return;

  await book.deleteOne();

  return res.status(200).json({
    message: `${book.title} was successfully deleted from database`,
  });
};

export const getBooksByUploader = async (req, res) => {
  try {
    const uploaderId = req.user._id;

    const books = await Book.find({uploader: uploaderId});

    res.status(200).json(books);

  } catch (error) {
    checkValidationErrors(error, "uploadedBooks", res);
  }
}