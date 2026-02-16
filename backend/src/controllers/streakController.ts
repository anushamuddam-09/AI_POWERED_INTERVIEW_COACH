import { Request, Response } from 'express';
import { updateStreak, getUserStreak, checkAndResetExpiredStreaks } from '../services/streakService';
import { AuthRequest } from '../middleware/authMiddleware';

// Get user's streak information
export const getStreak = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.userId as string;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const streak = await getUserStreak(userId);

    res.status(200).json({
      streak,
    });
  } catch (error) {
    console.error('Error getting streak:', error);
    res.status(500).json({ error: 'Failed to get streak information' });
  }
};

// Update streak on user activity
export const recordActivity = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.userId as string;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { activityType } = req.body; // optional: 'interview', 'practice', etc.

    // First check if streak needs to be reset due to inactivity
    await checkAndResetExpiredStreaks(userId);

    // Then update the streak
    const updatedStreak = await updateStreak(userId);

    res.status(200).json({
      message: 'Activity recorded and streak updated',
      streak: {
        currentStreak: updatedStreak.currentStreak,
        longestStreak: updatedStreak.longestStreak,
        totalDaysActive: updatedStreak.totalDaysActive,
        lastActivityDate: updatedStreak.lastActivityDate,
      },
    });
  } catch (error) {
    console.error('Error recording activity:', error);
    res.status(500).json({ error: 'Failed to record activity' });
  }
};

// Get streak statistics
export const getStreakStats = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.userId as string;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const streak = await getUserStreak(userId);

    // Calculate additional stats
    const streakPercentage = streak.longestStreak > 0 
      ? Math.round((streak.currentStreak / streak.longestStreak) * 100) 
      : 0;

    res.status(200).json({
      stats: {
        current: streak.currentStreak,
        longest: streak.longestStreak,
        totalDaysActive: streak.totalDaysActive,
        lastActivityDate: streak.lastActivityDate,
        streakPercentage: streakPercentage,
        isActive: streak.currentStreak > 0,
      },
    });
  } catch (error) {
    console.error('Error getting streak stats:', error);
    res.status(500).json({ error: 'Failed to get streak statistics' });
  }
};
