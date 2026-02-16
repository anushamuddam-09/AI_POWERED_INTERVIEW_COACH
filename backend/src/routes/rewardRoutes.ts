import express from 'express';
import {
  getRewards,
  getLeaderboardData,
  getAvailableBadges,
  getBadgeProgress,
  getAchievements,
} from '../controllers/rewardController';
import { authenticate } from '../middleware/authMiddleware';

const router = express.Router();

// Get user's rewards and badges
router.get('/', authenticate, getRewards);

// Get user's achievements
router.get('/achievements', authenticate, getAchievements);

// Get badge progress
router.get('/progress', authenticate, getBadgeProgress);

// Get all available badges in the system
router.get('/available-badges', getAvailableBadges);

// Get leaderboard
router.get('/leaderboard', getLeaderboardData);

export default router;
