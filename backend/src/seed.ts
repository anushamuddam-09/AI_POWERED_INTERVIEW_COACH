import mongoose from 'mongoose';
import { User } from './models/User';
import { Interview } from './models/Interview';
import { hashPassword } from './services/passwordService';
import dotenv from 'dotenv';
import connectDB from './config/database';

dotenv.config();

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Interview.deleteMany({});

    // Create sample users
    const hashedPassword = await hashPassword('Test@123456');

    const users = await User.create([
      {
        name: 'John Doe',
        email: 'john@example.com',
        username: 'johndoe',
        mobile: '+1234567890',
        password: hashedPassword,
        currentRole: 'Junior Developer',
        targetRole: 'Senior Developer',
        experience: 2,
        skills: ['JavaScript', 'React', 'Node.js'],
        education: 'B.Tech in Computer Science',
        profileCompletion: 80,
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        username: 'janesmith',
        mobile: '+0987654321',
        password: hashedPassword,
        currentRole: 'Fresher',
        targetRole: 'Full Stack Developer',
        experience: 0,
        skills: ['HTML', 'CSS', 'JavaScript'],
        education: 'B.Tech in Information Technology',
        profileCompletion: 60,
      },
    ]);

    // Create sample interviews
    await Interview.create([
      {
        userId: users[0]._id,
        difficulty: 'Medium',
        type: 'Technical',
        mode: 'Resume-Based',
        questions: [
          { id: '1', question: 'Explain closure in JavaScript', category: 'Technical' },
          { id: '2', question: 'What is hoisting?', category: 'Technical' },
        ],
        answers: [
          {
            questionId: '1',
            answer: 'A closure is a function that has access to variables in its outer function scope.',
            duration: 45,
          },
        ],
        score: 75,
        technicalScore: 78,
        communicationScore: 72,
        confidenceScore: 75,
        feedback: {
          summary: 'Good technical knowledge with room for improvement in communication',
          strengths: ['Technical understanding', 'Clear explanations'],
          improvements: ['Confidence', 'Speaking pace'],
        },
        status: 'completed',
        completedAt: new Date(),
      },
    ]);

    console.log('✅ Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seedDatabase();
