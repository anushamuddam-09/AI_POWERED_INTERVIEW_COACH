import { DailyStreak } from '../models/DailyStreak';
import { User } from '../models/User';
import { Reward } from '../models/Reward';

// Check and update streak on user activity
export const updateStreak = async (userId: string): Promise<any> => {
  try {
    let streak = await DailyStreak.findOne({ userId });
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!streak) {
      // Create new streak record
      streak = new DailyStreak({
        userId,
        currentStreak: 1,
        longestStreak: 1,
        totalDaysActive: 1,
        lastActivityDate: new Date(),
        activityDates: [today],
      });
      await streak.save();
      return streak;
    }

    const lastActivity = new Date(streak.lastActivityDate || new Date());
    lastActivity.setHours(0, 0, 0, 0);

    // Check if already logged in today
    const alreadyToday = lastActivity.getTime() === today.getTime();
    if (alreadyToday) {
      return streak; // Already updated today
    }

    // Check if streak should continue (activity within last 24 hours)
    const daysSinceLastActivity = Math.floor(
      (today.getTime() - lastActivity.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (daysSinceLastActivity === 1) {
      // Continue the streak
      streak.currentStreak += 1;
      streak.totalDaysActive += 1;

      if (streak.currentStreak > streak.longestStreak) {
        streak.longestStreak = streak.currentStreak;
      }
    } else {
      // Streak broken, reset it
      streak.currentStreak = 1;
      streak.totalDaysActive += 1;
      streak.streakResetDate = lastActivity;
    }

    streak.lastActivityDate = new Date();
    streak.activityDates.push(today);

    // Keep only last 365 days of activity
    if (streak.activityDates.length > 365) {
      streak.activityDates = streak.activityDates.slice(-365);
    }

    await streak.save();

    // Update user's daily streak in profile
    await User.findByIdAndUpdate(userId, {
      'dailyStreak.current': streak.currentStreak,
      'dailyStreak.longest': streak.longestStreak,
      'dailyStreak.lastActivityDate': new Date(),
    });

    // Check for streak milestones and award badges
    await checkStreakMilestones(userId, streak.currentStreak);

    return streak;
  } catch (error) {
    console.error('Error updating streak:', error);
    throw error;
  }
};

// Check for streak milestone achievements
export const checkStreakMilestones = async (userId: string, currentStreak: number): Promise<void> => {
  try {
    const milestones = [7, 14, 30, 60, 100, 365]; // Day milestones
const rewards = await Reward.findOne({ userId });

    if (!rewards) return;

    const milestoneBadgeMap: { [key: number]: any } = {
      7: {
        id: 'streak_7days',
        name: 'Week Warrior',
        description: 'Completed 7 day streak',
        icon: '🔥',
        category: 'streak',
        criteria: 'Maintain a 7-day interview streak',
      },
      14: {
        id: 'streak_14days',
        name: 'Fortnight Fighter',
        description: 'Completed 14 day streak',
        icon: '🚀',
        category: 'streak',
        criteria: 'Maintain a 14-day interview streak',
      },
      30: {
        id: 'streak_30days',
        name: 'Monthly Master',
        description: 'Completed 30 day streak',
        icon: '👑',
        category: 'streak',
        criteria: 'Maintain a 30-day interview streak',
      },
      60: {
        id: 'streak_60days',
        name: 'Iron Warrior',
        description: 'Completed 60 day streak',
        icon: '⚒️',
        category: 'streak',
        criteria: 'Maintain a 60-day interview streak',
      },
      100: {
        id: 'streak_100days',
        name: 'Century Champion',
        description: 'Completed 100 day streak',
        icon: '💯',
        category: 'streak',
        criteria: 'Maintain a 100-day interview streak',
      },
      365: {
        id: 'streak_year',
        name: 'Year of Dedication',
        description: 'Completed 365 day streak',
        icon: '🏆',
        category: 'streak',
        criteria: 'Maintain a full year interview streak',
      },
    };

    for (const milestone of milestones) {
      if (currentStreak === milestone) {
        const badge = milestoneBadgeMap[milestone];
        const badgeExists = rewards.badges.some((b) => b.id === badge.id);

        if (!badgeExists) {
          rewards.badges.push({
            ...badge,
            unlockedAt: new Date(),
          });
          // Award points
          rewards.points += 100;

          // Check if level up (every 500 points = 1 level)
          const newLevel = Math.floor(rewards.points / 500) + 1;
          if (newLevel > rewards.level) {
            rewards.level = newLevel;
          }

          await rewards.save();
        }
      }
    }
  } catch (error) {
    console.error('Error checking streak milestones:', error);
  }
};

// Get user's streak information
export const getUserStreak = async (userId: string): Promise<any> => {
  try {
    const streak = await DailyStreak.findOne({ userId });
    if (!streak) {
      return {
        currentStreak: 0,
        longestStreak: 0,
        totalDaysActive: 0,
        lastActivityDate: null,
      };
    }
    return {
      currentStreak: streak.currentStreak,
      longestStreak: streak.longestStreak,
      totalDaysActive: streak.totalDaysActive,
      lastActivityDate: streak.lastActivityDate,
    };
  } catch (error) {
    console.error('Error getting user streak:', error);
    throw error;
  }
};

// Reset streak if inactive for 2+ days
export const checkAndResetExpiredStreaks = async (userId: string): Promise<void> => {
  try {
    const streak = await DailyStreak.findOne({ userId });
    if (!streak) return;

    const lastActivity = new Date(streak.lastActivityDate || new Date());
    lastActivity.setHours(0, 0, 0, 0);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const daysSinceLastActivity = Math.floor(
      (today.getTime() - lastActivity.getTime()) / (1000 * 60 * 60 * 24)
    );

    // If more than 1 day inactive, reset streak
    if (daysSinceLastActivity > 1 && streak.currentStreak > 0) {
      streak.streakResetDate = lastActivity;
      streak.currentStreak = 0;
      await streak.save();

      // Update user profile
      await User.findByIdAndUpdate(userId, {
        'dailyStreak.current': 0,
      });
    }
  } catch (error) {
    console.error('Error checking expired streaks:', error);
  }
};
