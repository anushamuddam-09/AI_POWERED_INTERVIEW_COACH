import express from 'express';
import {
  register,
  login,
  getProfile,
  updateProfile,
  createDemoUser,
} from '../controllers/authController';
import { authenticateToken } from '../middleware/auth';
import { loginLimiter } from '../middleware/rateLimiter';

const router = express.Router();

router.post('/register', register);
router.post('/login', loginLimiter, login);
router.post('/demo-user', createDemoUser);
router.get('/profile', authenticateToken, getProfile);
router.put('/profile', authenticateToken, updateProfile);

export default router;
