import express from 'express';
import {
  uploadResume,
  getResume,
  deleteResume,
  getResumeDetails,
} from '../controllers/resumeController';
import { authenticateToken } from '../middleware/auth';
import multer from 'multer';

const router = express.Router();

// Configure multer for file uploads
const upload = multer({
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedMimes = ['application/pdf', 'text/plain'];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF and TXT files are allowed'));
    }
  },
});

router.post('/upload', authenticateToken, upload.single('resume'), uploadResume);
router.get('/details', authenticateToken, getResumeDetails);
router.get('/:filename', getResume);
router.delete('/', authenticateToken, deleteResume);

export default router;
