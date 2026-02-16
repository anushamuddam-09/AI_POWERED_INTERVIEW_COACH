import express from 'express';
import {
  getStreak,
  recordActivity,
  getStreakStats,
} from '../controllers/streakController';
import { authenticate } from '../middleware/authMiddleware';

const router = express.Router();

// Get user's streak information
router.get('/', authenticate, getStreak);

// Get streak statistics
router.get('/stats', authenticate, getStreakStats);

// Record activity and update streak
router.post('/record-activity', authenticate, recordActivity);

export default router;
