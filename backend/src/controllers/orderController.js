import Order from '../models/Order.js';
import Book from '../models/Book.js';
import { AppError } from '../utils/errorHandler.js';

export const createOrder = async (req, res, next) => {
  try {
    const { items, shippingAddress } = req.body;

    if (!items || items.length === 0) {
      return next(new AppError('Order items are required', 400));
    }

    if (!shippingAddress) {
      return next(new AppError('Shipping address is required', 400));
    }

    let totalPrice = 0;
    const orderItems = [];

    for (const item of items) {
      const book = await Book.findById(item.book);

      if (!book) {
        return next(new AppError(`Book ${item.book} not found`, 404));
      }

      if (book.stock < item.quantity) {
        return next(new AppError(`Insufficient stock for ${book.title}`, 400));
      }

      const itemPrice = book.price * item.quantity;
      totalPrice += itemPrice;

      orderItems.push({
        book: book._id,
        quantity: item.quantity,
        price: book.price,
      });

      book.stock -= item.quantity;
      await book.save();
    }

    const order = await Order.create({
      user: req.user.id,
      items: orderItems,
      totalPrice,
      shippingAddress,
    });

    await order.populate({
      path: 'items.book',
      select: 'title author image',
    });
    await order.populate('user', 'name email');

    res.status(201).json({
      success: true,
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

export const getOrders = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    let query = {};

    if (req.user.role === 'customer') {
      query.user = req.user.id;
    } else if (req.user.role === 'seller') {
      const sellerBooks = await Book.find({ seller: req.user.id }).select('_id');
      const bookIds = sellerBooks.map((b) => b._id);
      query = { 'items.book': { $in: bookIds } };
    }

    const orders = await Order.find(query)
      .populate({
        path: 'items.book',
        select: 'title author image seller',
        populate: { path: 'seller', select: 'name email' },
      })
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Order.countDocuments(query);

    res.status(200).json({
      success: true,
      count: orders.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: orders,
    });
  } catch (error) {
    next(error);
  }
};

export const getOrder = async (req, res, next) => {
  try {
    let order = await Order.findById(req.params.id)
      .populate({
        path: 'items.book',
        select: 'title author image seller',
        populate: { path: 'seller', select: 'name email' },
      })
      .populate('user', 'name email');

    if (!order) {
      return next(new AppError('Order not found', 404));
    }

    if (req.user.role === 'customer' && order.user._id.toString() !== req.user.id) {
      return next(new AppError('Not authorized to view this order', 403));
    }

    if (req.user.role === 'seller') {
      const sellerBooks = await Book.find({ seller: req.user.id }).select('_id');
      const bookIds = sellerBooks.map((b) => b._id);
      const hasSellerBook = order.items.some((item) =>
        bookIds.includes(item.book._id.toString())
      );

      if (!hasSellerBook) {
        return next(new AppError('Not authorized to view this order', 403));
      }
    }

    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!['pending', 'processing', 'shipped', 'delivered', 'cancelled'].includes(status)) {
      return next(new AppError('Invalid status', 400));
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return next(new AppError('Order not found', 404));
    }

    if (req.user.role === 'customer' && status !== 'cancelled') {
      return next(new AppError('Customers can only cancel orders', 403));
    }

    if (req.user.role === 'seller') {
      const sellerBooks = await Book.find({ seller: req.user.id }).select('_id');
      const bookIds = sellerBooks.map((b) => b._id);
      const hasSellerBook = order.items.some((item) =>
        bookIds.includes(item.book._id.toString())
      );

      if (!hasSellerBook) {
        return next(new AppError('Not authorized to update this order', 403));
      }
    }

    order.status = status;
    await order.save();

    await order.populate({
      path: 'items.book',
      select: 'title author image',
    });
    await order.populate('user', 'name email');

    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

