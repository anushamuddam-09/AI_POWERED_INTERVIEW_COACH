import mongoose, { Document, Schema } from 'mongoose';

export interface IDailyStreak extends Document {
  userId: mongoose.Types.ObjectId;
  currentStreak: number;
  longestStreak: number;
  totalDaysActive: number;
  lastActivityDate: Date;
  activityDates: Date[]; // Track all active days
  streakResetDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const dailyStreakSchema = new Schema<IDailyStreak>(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    currentStreak: {
      type: Number,
      default: 0,
      min: 0,
    },
    longestStreak: {
      type: Number,
      default: 0,
      min: 0,
    },
    totalDaysActive: {
      type: Number,
      default: 0,
      min: 0,
    },
    lastActivityDate: {
      type: Date,
      default: null,
    },
    activityDates: [
      {
        type: Date,
      },
    ],
    streakResetDate: Date,
  },
  { timestamps: true }
);

export const DailyStreak = mongoose.model<IDailyStreak>('DailyStreak', dailyStreakSchema);
