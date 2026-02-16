import mongoose, { Document, Schema } from 'mongoose';

export interface IPerformance extends Document {
  userId: mongoose.Types.ObjectId;
  interviewId: mongoose.Types.ObjectId;
  overallScore: number;
  strengths: string[];
  weaknesses: string[];
  aiSummary: string;
  skillsBreakdown: {
    skill: string;
    score: number;
  }[];
  createdAt: Date;
}

const performanceSchema = new Schema<IPerformance>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    interviewId: {
      type: Schema.Types.ObjectId,
      ref: 'Interview',
      required: true,
    },
    overallScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    strengths: [String],
    weaknesses: [String],
    aiSummary: String,
    skillsBreakdown: [
      {
        skill: String,
        score: Number,
      },
    ],
  },
  { timestamps: true }
);

export const Performance = mongoose.model<IPerformance>('Performance', performanceSchema);
