import { Reward } from '../models/Reward';
import { User } from '../models/User';

// Add points to user's reward
export const addPoints = async (userId: string, points: number, reason: string): Promise<any> => {
  try {
    let reward = await Reward.findOne({ userId });

    if (!reward) {
      reward = new Reward({
        userId,
        points,
        level: Math.floor(points / 500) + 1,
        badges: [],
        totalInterviews: 0,
        totalSkillsLearned: 0,
        achievements: [],
      });
    } else {
      reward.points += points;
      // Update level (every 500 points = 1 level)
      reward.level = Math.floor(reward.points / 500) + 1;
    }

    // Log achievement if points were added (use schema fields)
    reward.achievements.push({
      name: `Earned ${points} points`,
      description: reason,
      achievedAt: new Date(),
      type: 'points',
    });

    await reward.save();
    return reward;
  } catch (error) {
    console.error('Error adding points:', error);
    throw error;
  }
};

// Unlock a badge for user
export const unlockBadge = async (userId: string, badge: any): Promise<any> => {
  try {
    let reward = await Reward.findOne({ userId });

    if (!reward) {
      reward = new Reward({
        userId,
        badges: [
          {
            ...badge,
            unlockedAt: new Date(),
          },
        ],
        points: 0,
        level: 1,
        totalInterviews: 0,
        totalSkillsLearned: 0,
        achievements: [],
      });
    } else {
      // Check if badge already exists
      const badgeExists = reward.badges.some((b) => b.id === badge.id);
      if (!badgeExists) {
        reward.badges.push({
          ...badge,
          unlockedAt: new Date(),
        });

        // Add to achievements (schema-aligned)
        reward.achievements.push({
          name: `Badge Unlocked: ${badge.name}`,
          description: badge.description,
          achievedAt: new Date(),
          type: 'badge',
        });
      }
    }

    await reward.save();
    return reward;
  } catch (error) {
    console.error('Error unlocking badge:', error);
    throw error;
  }
};

// Check interview completion and award badges/points
export const onInterviewCompletion = async (userId: string, score: number): Promise<any> => {
  try {
    let reward = await Reward.findOne({ userId });

    if (!reward) {
      reward = new Reward({
        userId,
        totalInterviews: 1,
        points: score * 10, // Base points on score
        level: 1,
        badges: [],
        totalSkillsLearned: 0,
        achievements: [],
      });
    } else {
      reward.totalInterviews += 1;
      reward.points += score * 10; // Award points based on performance
      reward.level = Math.floor(reward.points / 500) + 1;
    }

    // Check interview count milestones
    const interviewMilestones: { [key: number]: any } = {
      1: {
        id: 'first_interview',
        name: 'First Steps',
        description: 'Completed your first interview',
        icon: '🎯',
        category: 'interview',
        criteria: 'Complete 1 interview',
      },
      5: {
        id: 'interview_5',
        name: 'Interview Rookie',
        description: 'Completed 5 interviews',
        icon: '📝',
        category: 'interview',
        criteria: 'Complete 5 interviews',
      },
      10: {
        id: 'interview_10',
        name: 'Interview Enthusiast',
        description: 'Completed 10 interviews',
        icon: '🎓',
        category: 'interview',
        criteria: 'Complete 10 interviews',
      },
      25: {
        id: 'interview_25',
        name: 'Interview Expert',
        description: 'Completed 25 interviews',
        icon: '🏅',
        category: 'interview',
        criteria: 'Complete 25 interviews',
      },
      50: {
        id: 'interview_50',
        name: 'Interview Master',
        description: 'Completed 50 interviews',
        icon: '👑',
        category: 'interview',
        criteria: 'Complete 50 interviews',
      },
    };

    for (const [count, badge] of Object.entries(interviewMilestones)) {
      if (reward.totalInterviews === parseInt(count)) {
        const badgeExists = reward.badges.some((b) => b.id === badge.id);
        if (!badgeExists) {
          reward.badges.push({
            ...badge,
            unlockedAt: new Date(),
          });
        }
      }
    }

    // Award perfect score badge if score >= 90
    if (score >= 90) {
      const perfectScoreBadge = {
        id: 'perfect_score',
        name: 'Perfect Score',
        description: 'Scored 90+ on an interview',
        icon: '⭐',
        category: 'achievement',
        criteria: 'Score 90+ on an interview',
      };

      const perfectExists = reward.badges.some((b) => b.id === perfectScoreBadge.id);
      if (!perfectExists) {
        reward.badges.push({
          ...perfectScoreBadge,
          unlockedAt: new Date(),
        });
        reward.points += 100; // Bonus points
      }
    }

    // Record achievement (schema-aligned)
    reward.achievements.push({
      name: `Completed Interview - Score: ${score}%`,
      description: `Interview completed with ${score}% accuracy`,
      achievedAt: new Date(),
      type: 'interview',
    });

    await reward.save();
    return reward;
  } catch (error) {
    console.error('Error on interview completion:', error);
    throw error;
  }
};

// Record skill learned
export const recordSkillLearned = async (userId: string, skill: string): Promise<any> => {
  try {
    let reward = await Reward.findOne({ userId });

    if (!reward) {
      reward = new Reward({
        userId,
        totalSkillsLearned: 1,
        points: 25,
        level: 1,
        badges: [],
        totalInterviews: 0,
        achievements: [],
      });
    } else {
      reward.totalSkillsLearned += 1;
      reward.points += 25; // Award for skill learning
      reward.level = Math.floor(reward.points / 500) + 1;
    }

    // Check skill milestones
    const skillMilestones: { [key: number]: any } = {
      5: {
        id: 'skills_5',
        name: 'Skill Collector',
        description: 'Learned 5 skills',
        icon: '🎯',
        category: 'skill',
        criteria: 'Learn 5 different skills',
      },
      10: {
        id: 'skills_10',
        name: 'Skill Master',
        description: 'Learned 10 skills',
        icon: '🧠',
        category: 'skill',
        criteria: 'Learn 10 different skills',
      },
      20: {
        id: 'skills_20',
        name: 'Polyglot Scholar',
        description: 'Learned 20 skills',
        icon: '🌟',
        category: 'skill',
        criteria: 'Learn 20 different skills',
      },
    };

    for (const [count, badge] of Object.entries(skillMilestones)) {
      if (reward.totalSkillsLearned === parseInt(count)) {
        const badgeExists = reward.badges.some((b) => b.id === badge.id);
        if (!badgeExists) {
          reward.badges.push({
            ...badge,
            unlockedAt: new Date(),
          });
        }
      }
    }

    reward.achievements.push({
      name: `Learned Skill: ${skill}`,
      description: `Successfully learned the skill: ${skill}`,
      achievedAt: new Date(),
      type: 'skill',
    });

    await reward.save();
    return reward;
  } catch (error) {
    console.error('Error recording skill learned:', error);
    throw error;
  }
};

// Get user's reward information
export const getUserRewards = async (userId: string): Promise<any> => {
  try {
    const reward = await Reward.findOne({ userId });
    if (!reward) {
      return {
        points: 0,
        level: 1,
        badges: [],
        totalInterviews: 0,
        totalSkillsLearned: 0,
        achievements: [],
      };
    }
    return reward;
  } catch (error) {
    console.error('Error getting user rewards:', error);
    throw error;
  }
};

// Get leaderboard (top 10 users by points)
export const getLeaderboard = async (limit: number = 10): Promise<any[]> => {
  try {
    const leaderboard = await Reward.find({})
      .sort({ points: -1 })
      .limit(limit)
      .populate('userId', 'name email avatar');

    return leaderboard;
  } catch (error) {
    console.error('Error getting leaderboard:', error);
    throw error;
  }
};

// Get all badges available in the system
export const getAllAvailableBadges = async (): Promise<any[]> => {
  const allBadges = [
    // Streak badges
    {
      id: 'streak_7days',
      name: 'Week Warrior',
      description: 'Completed 7 day streak',
      icon: '🔥',
      category: 'streak',
      criteria: 'Maintain a 7-day interview streak',
    },
    {
      id: 'streak_14days',
      name: 'Fortnight Fighter',
      description: 'Completed 14 day streak',
      icon: '🚀',
      category: 'streak',
      criteria: 'Maintain a 14-day interview streak',
    },
    {
      id: 'streak_30days',
      name: 'Monthly Master',
      description: 'Completed 30 day streak',
      icon: '👑',
      category: 'streak',
      criteria: 'Maintain a 30-day interview streak',
    },
    {
      id: 'streak_60days',
      name: 'Iron Warrior',
      description: 'Completed 60 day streak',
      icon: '⚒️',
      category: 'streak',
      criteria: 'Maintain a 60-day interview streak',
    },
    {
      id: 'streak_100days',
      name: 'Century Champion',
      description: 'Completed 100 day streak',
      icon: '💯',
      category: 'streak',
      criteria: 'Maintain a 100-day interview streak',
    },
    {
      id: 'streak_year',
      name: 'Year of Dedication',
      description: 'Completed 365 day streak',
      icon: '🏆',
      category: 'streak',
      criteria: 'Maintain a full year interview streak',
    },
    // Interview badges
    {
      id: 'first_interview',
      name: 'First Steps',
      description: 'Completed your first interview',
      icon: '🎯',
      category: 'interview',
      criteria: 'Complete 1 interview',
    },
    {
      id: 'interview_5',
      name: 'Interview Rookie',
      description: 'Completed 5 interviews',
      icon: '📝',
      category: 'interview',
      criteria: 'Complete 5 interviews',
    },
    {
      id: 'interview_10',
      name: 'Interview Enthusiast',
      description: 'Completed 10 interviews',
      icon: '🎓',
      category: 'interview',
      criteria: 'Complete 10 interviews',
    },
    {
      id: 'interview_25',
      name: 'Interview Expert',
      description: 'Completed 25 interviews',
      icon: '🏅',
      category: 'interview',
      criteria: 'Complete 25 interviews',
    },
    {
      id: 'interview_50',
      name: 'Interview Master',
      description: 'Completed 50 interviews',
      icon: '👑',
      category: 'interview',
      criteria: 'Complete 50 interviews',
    },
    // Skill badges
    {
      id: 'skills_5',
      name: 'Skill Collector',
      description: 'Learned 5 skills',
      icon: '🎯',
      category: 'skill',
      criteria: 'Learn 5 different skills',
    },
    {
      id: 'skills_10',
      name: 'Skill Master',
      description: 'Learned 10 skills',
      icon: '🧠',
      category: 'skill',
      criteria: 'Learn 10 different skills',
    },
    {
      id: 'skills_20',
      name: 'Polyglot Scholar',
      description: 'Learned 20 skills',
      icon: '🌟',
      category: 'skill',
      criteria: 'Learn 20 different skills',
    },
    // Achievement badges
    {
      id: 'perfect_score',
      name: 'Perfect Score',
      description: 'Scored 90+ on an interview',
      icon: '⭐',
      category: 'achievement',
      criteria: 'Score 90+ on an interview',
    },
  ];

  return allBadges;
};
