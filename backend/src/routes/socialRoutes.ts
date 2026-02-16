import express from 'express';
import {
  addSocialLink,
  getSocialLinks,
  updateSocialLink,
  deleteSocialLink,
  getPublicProfile,
} from '../controllers/socialController';
import { authenticate } from '../middleware/authMiddleware';

const router = express.Router();

// Protected routes (require authentication)
router.post('/add', authenticate, addSocialLink);
router.get('/my-links', authenticate, getSocialLinks);
router.put('/:platform', authenticate, updateSocialLink);
router.delete('/:platform', authenticate, deleteSocialLink);

// Public routes
router.get('/profile/:userId', getPublicProfile);

export default router;
