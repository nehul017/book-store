import express from 'express';
import {
  createOrder,
  getOrders,
  getOrder,
  updateOrderStatus,
} from '../controllers/orderController.js';
import { authenticate } from '../middlewares/auth.js';
import { body } from 'express-validator';
import { validate } from '../middlewares/validator.js';

const router = express.Router();

const orderValidation = [
  body('items').isArray({ min: 1 }).withMessage('At least one item is required'),
  body('items.*.book').notEmpty().withMessage('Book ID is required'),
  body('items.*.quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  body('shippingAddress').trim().notEmpty().withMessage('Shipping address is required'),
];

router.post('/', authenticate, orderValidation, validate, createOrder);
router.get('/', authenticate, getOrders);
router.get('/:id', authenticate, getOrder);
router.put('/:id/status', authenticate, updateOrderStatus);

export default router;

