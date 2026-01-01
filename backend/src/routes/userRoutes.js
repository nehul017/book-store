import express from 'express';
import {
  getUsers,
  getUser,
  updateUserStatus,
  deleteUser,
} from '../controllers/userController.js';
import { authenticate, authorize } from '../middlewares/auth.js';

const router = express.Router();

router.get('/', authenticate, authorize('admin'), getUsers);
router.get('/:id', authenticate, authorize('admin'), getUser);
router.put('/:id/status', authenticate, authorize('admin'), updateUserStatus);
router.delete('/:id', authenticate, authorize('admin'), deleteUser);

export default router;

