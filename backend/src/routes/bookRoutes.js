import express from 'express';
import {
  getBooks,
  getBook,
  createBook,
  updateBook,
  deleteBook,
} from '../controllers/bookController.js';
import { authenticate, authorize } from '../middlewares/auth.js';
import { upload } from '../utils/upload.js';
import { body } from 'express-validator';
import { validate } from '../middlewares/validator.js';

const router = express.Router();

const bookValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('author').trim().notEmpty().withMessage('Author is required'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('stock').isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
  body('category').notEmpty().withMessage('Category is required'),
];

router.get('/', getBooks);
router.get('/:id', getBook);
router.post('/', authenticate, authorize('seller', 'admin'), bookValidation, validate, upload.single('image'), createBook);
router.put('/:id', authenticate, authorize('seller', 'admin'), upload.single('image'), updateBook);
router.delete('/:id', authenticate, authorize('seller', 'admin'), deleteBook);

export default router;

