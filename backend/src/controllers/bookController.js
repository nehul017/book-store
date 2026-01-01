import Book from '../models/Book.js';
import { AppError } from '../utils/errorHandler.js';

export const getBooks = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const search = req.query.search || '';
    const category = req.query.category || '';
    const seller = req.query.seller || '';

    const query = {};

    if (search) {
      query.$text = { $search: search };
    }

    if (category) {
      query.category = category;
    }

    if (seller) {
      query.seller = seller;
    }

    const books = await Book.find(query)
      .populate('category', 'name')
      .populate('seller', 'name email')
      .sort(search ? { score: { $meta: 'textScore' } } : { createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Book.countDocuments(query);

    res.status(200).json({
      success: true,
      count: books.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: books,
    });
  } catch (error) {
    next(error);
  }
};

export const getBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id)
      .populate('category', 'name description')
      .populate('seller', 'name email');

    if (!book) {
      return next(new AppError('Book not found', 404));
    }

    res.status(200).json({
      success: true,
      data: book,
    });
  } catch (error) {
    next(error);
  }
};

export const createBook = async (req, res, next) => {
  try {
    const { title, author, price, stock, category, description } = req.body;

    const book = await Book.create({
      title,
      author,
      price,
      stock,
      category,
      seller: req.user.id,
      description,
      image: req.file ? `/uploads/${req.file.filename}` : '',
    });

    await book.populate('category', 'name');
    await book.populate('seller', 'name email');

    res.status(201).json({
      success: true,
      data: book,
    });
  } catch (error) {
    next(error);
  }
};

export const updateBook = async (req, res, next) => {
  try {
    let book = await Book.findById(req.params.id);

    if (!book) {
      return next(new AppError('Book not found', 404));
    }

    if (book.seller.toString() !== req.user.id && req.user.role !== 'admin') {
      return next(new AppError('Not authorized to update this book', 403));
    }

    const { title, author, price, stock, category, description } = req.body;

    book.title = title || book.title;
    book.author = author || book.author;
    book.price = price !== undefined ? price : book.price;
    book.stock = stock !== undefined ? stock : book.stock;
    book.category = category || book.category;
    book.description = description !== undefined ? description : book.description;

    if (req.file) {
      book.image = `/uploads/${req.file.filename}`;
    }

    await book.save();
    await book.populate('category', 'name');
    await book.populate('seller', 'name email');

    res.status(200).json({
      success: true,
      data: book,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return next(new AppError('Book not found', 404));
    }

    if (book.seller.toString() !== req.user.id && req.user.role !== 'admin') {
      return next(new AppError('Not authorized to delete this book', 403));
    }

    await Book.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Book deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

