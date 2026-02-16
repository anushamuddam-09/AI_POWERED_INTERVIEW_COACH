import { Request, Response } from 'express';
import { getUserRewards, getLeaderboard, getAllAvailableBadges } from '../services/rewardService';
import { AuthRequest } from '../middleware/authMiddleware';

// Get user's rewards and badges
export const getRewards = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.userId as string;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const rewards = await getUserRewards(userId);

    res.status(200).json({
      rewards,
    });
  } catch (error) {
    console.error('Error getting rewards:', error);
    res.status(500).json({ error: 'Failed to get rewards' });
  }
};

// Get leaderboard
export const getLeaderboardData = async (req: Request, res: Response): Promise<void> => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;

    const leaderboard = await getLeaderboard(Math.min(limit, 100)); // Max 100 results

    res.status(200).json({
      leaderboard: leaderboard.map((entry) => ({
        userId: entry.userId,
        points: entry.points,
        level: entry.level,
        badges: entry.badges.length,
        totalInterviews: entry.totalInterviews,
        totalSkillsLearned: entry.totalSkillsLearned,
      })),
    });
  } catch (error) {
    console.error('Error getting leaderboard:', error);
    res.status(500).json({ error: 'Failed to get leaderboard' });
  }
};

// Get all available badges
export const getAvailableBadges = async (req: Request, res: Response): Promise<void> => {
  try {
    const badges = await getAllAvailableBadges();

    res.status(200).json({
      badges,
      total: badges.length,
    });
  } catch (error) {
    console.error('Error getting available badges:', error);
    res.status(500).json({ error: 'Failed to get available badges' });
  }
};

// Get user's badge progress
export const getBadgeProgress = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.userId as string;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const userRewards = await getUserRewards(userId);
    const availableBadges = await getAllAvailableBadges();

    // Calculate progress for each badge
    const badgesWithProgress = availableBadges.map((badge: any) => {
      const unlockedBadge = userRewards.badges.find((b: any) => b.id === badge.id);
      return {
        ...badge,
        unlocked: !!unlockedBadge,
        unlockedAt: unlockedBadge?.unlockedAt || null,
      };
    });

    // Group by category
    const grouped = badgesWithProgress.reduce(
      (acc: { [key: string]: any[] }, badge: any) => {
        if (!acc[badge.category]) {
          acc[badge.category] = [];
        }
        acc[badge.category].push(badge);
        return acc;
      },
      {} as { [key: string]: any[] }
    );

    // Calculate progress percentage for each category
    const categoryProgress = Object.keys(grouped).reduce(
      (acc: { [key: string]: any }, category: string) => {
        const unlocked = grouped[category].filter((b: any) => b.unlocked).length;
        const total = grouped[category].length;
        acc[category] = {
          unlocked,
          total,
          percentage: Math.round((unlocked / total) * 100),
        };
        return acc;
      },
      {} as { [key: string]: any }
    );

    res.status(200).json({
      totalBadges: availableBadges.length,
      unlockedBadges: userRewards.badges.length,
      progress: categoryProgress,
      badges: badgesWithProgress,
    });
  } catch (error) {
    console.error('Error getting badge progress:', error);
    res.status(500).json({ error: 'Failed to get badge progress' });
  }
};

// Get user's achievements
export const getAchievements = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.userId as string;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const userRewards = await getUserRewards(userId);

    res.status(200).json({
      achievements: userRewards.achievements.sort(
        (a: any, b: any) =>
          new Date(b.achievedAt).getTime() - new Date(a.achievedAt).getTime()
      ),
      totalPoints: userRewards.points,
      level: userRewards.level,
      nextLevelPoints: (userRewards.level) * 500,
      currentLevelPoints: (userRewards.level - 1) * 500,
      progressToNextLevel: userRewards.points - ((userRewards.level - 1) * 500),
    });
  } catch (error) {
    console.error('Error getting achievements:', error);
    res.status(500).json({ error: 'Failed to get achievements' });
  }
};
