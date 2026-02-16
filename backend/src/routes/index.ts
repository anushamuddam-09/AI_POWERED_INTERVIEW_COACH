import express from 'express';
import authRoutes from './authRoutes';
import interviewRoutes from './interviewRoutes';
import performanceRoutes from './performanceRoutes';
import resumeRoutes from './resumeRoutes';
import socialRoutes from './socialRoutes';
import streakRoutes from './streakRoutes';
import rewardRoutes from './rewardRoutes';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/interview', interviewRoutes);
router.use('/performance', performanceRoutes);
router.use('/resume', resumeRoutes);
router.use('/social', socialRoutes);
router.use('/streak', streakRoutes);
router.use('/rewards', rewardRoutes);

export default router;
