import { Request, Response } from 'express';
import { User } from '../models/User';
import { parseResumeText, readResumeFile } from '../services/resumeService';
import * as fs from 'fs';
import * as path from 'path';

const UPLOAD_DIR = path.join(process.cwd(), 'uploads', 'resumes');

// Ensure upload directory exists
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

export const uploadResume = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req;
    
    if (!req.file) {
      res.status(400).json({ message: 'No file uploaded' });
      return;
    }

    // Validate file type
    const allowedMimes = ['application/pdf', 'text/plain'];
    if (!allowedMimes.includes(req.file.mimetype)) {
      res.status(400).json({ message: 'Only PDF and TXT files are allowed' });
      return;
    }

    // Save file to uploads directory
    const filename = `${userId}_${Date.now()}_${req.file.originalname}`;
    const filePath = path.join(UPLOAD_DIR, filename);
    
    fs.writeFileSync(filePath, req.file.buffer);

    // Read and parse resume
    let resumeText = '';
    if (req.file.mimetype === 'text/plain') {
      resumeText = req.file.buffer.toString('utf-8');
    } else {
      // For PDF, you might want to install pdf-parse library
      // For now, store the file and parse on backend
      resumeText = `Resume file: ${filename}`;
    }

    // Parse resume to extract details
    const parsedResume = await parseResumeText(resumeText);

    // Update user with resume information
    const user = await User.findById(userId);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    user.resumeFile = {
      filename: filename,
      uploadedAt: new Date(),
    };
    user.resumeUrl = `/api/resumes/${filename}`;
    user.parsedResume = parsedResume;

    // Update profile with extracted data
    if (parsedResume.skills && parsedResume.skills.length > 0) {
      user.skills = [...new Set([...user.skills, ...parsedResume.skills])];
    }
    if (parsedResume.experience && parsedResume.experience.length > 0) {
      user.experience = Math.max(user.experience, parsedResume.experience.length);
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Resume uploaded and parsed successfully',
      resume: {
        filename: user.resumeFile.filename,
        uploadedAt: user.resumeFile.uploadedAt,
        parsed: parsedResume,
      },
    });
  } catch (error: any) {
    console.error('Resume upload error:', error);
    res.status(500).json({ message: 'Failed to upload resume', error: error.message });
  }
};

export const getResume = async (req: Request, res: Response): Promise<void> => {
  try {
    const { filename } = req.params;
    
    // Validate filename to prevent directory traversal
    if (filename.includes('..') || filename.includes('/')) {
      res.status(400).json({ message: 'Invalid filename' });
      return;
    }

    const filePath = path.join(UPLOAD_DIR, filename);

    if (!fs.existsSync(filePath)) {
      res.status(404).json({ message: 'Resume not found' });
      return;
    }

    res.download(filePath);
  } catch (error: any) {
    res.status(500).json({ message: 'Failed to download resume', error: error.message });
  }
};

export const deleteResume = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req;

    const user = await User.findById(userId);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    if (!user.resumeFile) {
      res.status(400).json({ message: 'No resume found' });
      return;
    }

    // Delete file from filesystem
    const filePath = path.join(UPLOAD_DIR, user.resumeFile.filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // Remove from user document
    user.resumeFile = undefined;
    user.resumeUrl = undefined;
    user.parsedResume = undefined;

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Resume deleted successfully',
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Failed to delete resume', error: error.message });
  }
};

export const getResumeDetails = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req;

    const user = await User.findById(userId);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    if (!user.parsedResume) {
      res.status(404).json({ message: 'No resume found' });
      return;
    }

    res.status(200).json({
      success: true,
      resume: user.parsedResume,
      uploaded: user.resumeFile?.uploadedAt,
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Failed to get resume details', error: error.message });
  }
};
