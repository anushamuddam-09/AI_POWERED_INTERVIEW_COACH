import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  username: string;
  mobile: string;
  password: string;
  currentRole: string;
  targetRole: string;
  experience: number;
  skills: string[];
  education: string;
  achievements: string[];
  linkedin?: string;
  github?: string;
  codingLinks?: string[];
  socialLinks?: Array<{
    platform: string; // twitter, instagram, portfolio, etc.
    url: string;
    createdAt?: Date;
  }>;
  dailyStreak?: {
    current: number;
    longest: number;
    lastActivityDate?: Date;
  };
  resumeUrl?: string;
  resumeFile?: {
    filename: string;
    uploadedAt: Date;
  };
  parsedResume?: {
    text: string;
    skills: string[];
    experience: Array<{
      company: string;
      position: string;
      duration: string;
      description: string;
    }>;
    education: Array<{
      school: string;
      degree: string;
      field: string;
      year: string;
    }>;
    projects: Array<{
      name: string;
      description: string;
    }>;
  };
  profileCompletion: number;
  role: 'user' | 'admin';
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, 'Please provide a name'],
      trim: true,
      maxlength: [50, 'Name cannot be more than 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Please provide an email'],
      unique: true,
      lowercase: true,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email'],
    },
    username: {
      type: String,
      required: [true, 'Please provide a username'],
      unique: true,
      trim: true,
      minlength: [3, 'Username must be at least 3 characters'],
    },
    mobile: {
      type: String,
      required: [true, 'Please provide a mobile number'],
    },
    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false,
    },
    currentRole: {
      type: String,
      default: 'Fresher',
    },
    targetRole: {
      type: String,
      required: true,
    },
    experience: {
      type: Number,
      default: 0,
    },
    skills: [
      {
        type: String,
      },
    ],
    education: {
      type: String,
      default: '',
    },
    achievements: [
      {
        type: String,
      },
    ],
    linkedin: String,
    github: String,
    codingLinks: [String],
    socialLinks: [
      {
        platform: {
          type: String,
          lowercase: true,
        },
        url: {
          type: String,
          validate: {
            validator: function (v: string) {
              return /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/.test(v);
            },
            message: 'Invalid URL',
          },
        },
        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    dailyStreak: {
      current: {
        type: Number,
        default: 0,
      },
      longest: {
        type: Number,
        default: 0,
      },
      lastActivityDate: Date,
    },
    resumeUrl: String,
    resumeFile: {
      filename: String,
      uploadedAt: Date,
    },
    parsedResume: {
      text: String,
      skills: [String],
      experience: [
        {
          company: String,
          position: String,
          duration: String,
          description: String,
        },
      ],
      education: [
        {
          school: String,
          degree: String,
          field: String,
          year: String,
        },
      ],
      projects: [
        {
          name: String,
          description: String,
        },
      ],
    },
    profileCompletion: {
      type: Number,
      default: 0,
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
  },
  { timestamps: true }
);

export const User = mongoose.model<IUser>('User', userSchema);
