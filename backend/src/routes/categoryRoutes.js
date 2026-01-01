import express from 'express';
import {
    getCategories,
    getCategory,
    createCategory,
    updateCategory,
    deleteCategory,
} from '../controllers/categoryController.js';
import {
    authenticate,
    authorize
} from '../middlewares/auth.js';
import {
    body
} from 'express-validator';
import {
    validate
} from '../middlewares/validator.js';

const router = express.Router();

const categoryValidation = [
    body('name').trim().notEmpty().withMessage('Category name is required'),
];

router.get('/', getCategories);
router.get('/:id', getCategory);
router.post('/', authenticate, authorize('admin'), categoryValidation, validate, createCategory);
router.put('/:id', authenticate, authorize('admin'), updateCategory);
router.delete('/:id', authenticate, authorize('admin'), deleteCategory);

export default router;