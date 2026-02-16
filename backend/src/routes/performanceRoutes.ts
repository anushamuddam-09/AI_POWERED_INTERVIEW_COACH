import express from 'express';
import {
  getPerformanceOverview,
  getDetailedPerformance,
  getProgressAnalytics,
} from '../controllers/performanceController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

router.get('/overview', authenticateToken, getPerformanceOverview);
router.get('/analytics', authenticateToken, getProgressAnalytics);
router.get('/:performanceId', authenticateToken, getDetailedPerformance);

export default router;
