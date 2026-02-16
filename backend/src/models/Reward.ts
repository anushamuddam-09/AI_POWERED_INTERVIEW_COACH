import mongoose, { Document, Schema } from 'mongoose';

export interface IReward extends Document {
  userId: mongoose.Types.ObjectId;
  badges: Array<{
    id: string;
    name: string;
    description: string;
    icon: string;
    category: string; // 'streak', 'interview', 'skill', 'achievement'
    unlockedAt: Date;
    criteria: string; // Description of how it was earned
  }>;
  points: number;
  level: number; // User level based on points
  totalInterviews: number;
  totalSkillsLearned: number;
  achievements: Array<{
    name: string;
    description: string;
    achievedAt: Date;
    type: string; // 'perfect_score', 'streak_milestone', 'volume', etc.
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const rewardSchema = new Schema<IReward>(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    badges: [
      {
        id: String,
        name: String,
        description: String,
        icon: String,
        category: {
          type: String,
          enum: ['streak', 'interview', 'skill', 'achievement'],
        },
        unlockedAt: {
          type: Date,
          default: Date.now,
        },
        criteria: String,
      },
    ],
    points: {
      type: Number,
      default: 0,
      min: 0,
    },
    level: {
      type: Number,
      default: 1,
      min: 1,
    },
    totalInterviews: {
      type: Number,
      default: 0,
      min: 0,
    },
    totalSkillsLearned: {
      type: Number,
      default: 0,
      min: 0,
    },
    achievements: [
      {
        name: String,
        description: String,
        achievedAt: {
          type: Date,
          default: Date.now,
        },
        type: String,
      },
    ],
  },
  { timestamps: true }
);

export const Reward = mongoose.model<IReward>('Reward', rewardSchema);
