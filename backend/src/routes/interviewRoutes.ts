import express from 'express';
import {
  startInterview,
  submitAnswer,
  completeInterview,
  getInterviewDetails,
  getInterviewHistory,
} from '../controllers/interviewController';
import { authenticateToken } from '../middleware/auth';
import { interviewLimiter } from '../middleware/rateLimiter';

const router = express.Router();

router.post('/start', authenticateToken, interviewLimiter, startInterview);
router.post('/submit-answer', authenticateToken, submitAnswer);
router.post('/complete', authenticateToken, completeInterview);
router.get('/:interviewId', authenticateToken, getInterviewDetails);
router.get('/', authenticateToken, getInterviewHistory);

export default router;
