import mongoose, { Document, Schema } from 'mongoose';

export interface IInterview extends Document {
  userId: mongoose.Types.ObjectId;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  type: 'Technical' | 'HR' | 'Behavioral' | 'System Design' | 'Mixed';
  mode: 'Resume-Based' | 'Role-Based' | 'Combined';
  questions: {
    id: string;
    question: string;
    category: string;
  }[];
  answers: {
    questionId: string;
    answer: string;
    duration: number;
  }[];
  score: number;
  technicalScore: number;
  communicationScore: number;
  confidenceScore: number;
  feedback: {
    summary: string;
    strengths: string[];
    improvements: string[];
  };
  status: 'ongoing' | 'completed' | 'abandoned';
  startedAt: Date;
  completedAt?: Date;
  createdAt: Date;
}

const interviewSchema = new Schema<IInterview>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
      required: true,
    },
    type: {
      type: String,
      enum: ['Technical', 'HR', 'Behavioral', 'System Design', 'Mixed'],
      required: true,
    },
    mode: {
      type: String,
      enum: ['Resume-Based', 'Role-Based', 'Combined'],
      required: true,
    },
    questions: [
      {
        id: String,
        question: String,
        category: String,
      },
    ],
    answers: [
      {
        questionId: String,
        answer: String,
        duration: Number,
      },
    ],
    score: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    technicalScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    communicationScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    confidenceScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    feedback: {
      summary: String,
      strengths: [String],
      improvements: [String],
    },
    status: {
      type: String,
      enum: ['ongoing', 'completed', 'abandoned'],
      default: 'ongoing',
    },
    startedAt: {
      type: Date,
      default: Date.now,
    },
    completedAt: Date,
  },
  { timestamps: true }
);

export const Interview = mongoose.model<IInterview>('Interview', interviewSchema);
