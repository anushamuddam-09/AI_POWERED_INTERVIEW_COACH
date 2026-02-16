import { Request, Response } from 'express';
import { Interview } from '../models/Interview';
import { Performance } from '../models/Performance';
import {
  generateQuestions,
  evaluateAnswers,
  generateFeedback,
} from '../services/aiService';

export const startInterview = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req;
    const { difficulty, type, mode, numberOfQuestions, timeLimit } = req.body;

    // Generate questions using AI service
    const questions = await generateQuestions(difficulty, type, numberOfQuestions || 5);

    const interview = new Interview({
      userId,
      difficulty,
      type,
      mode,
      questions,
      status: 'ongoing',
      startedAt: new Date(),
    });

    await interview.save();

    res.status(201).json({
      success: true,
      message: 'Interview started',
      interview: {
        id: interview._id,
        questions,
        timeLimit,
      },
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Failed to start interview', error: error.message });
  }
};

export const submitAnswer = async (req: Request, res: Response): Promise<void> => {
  try {
    const { interviewId, questionId, answer, duration } = req.body;

    const interview = await Interview.findById(interviewId);

    if (!interview) {
      res.status(404).json({ message: 'Interview not found' });
      return;
    }

    interview.answers.push({
      questionId,
      answer,
      duration,
    });

    await interview.save();

    res.status(200).json({
      success: true,
      message: 'Answer submitted',
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Failed to submit answer', error: error.message });
  }
};

export const completeInterview = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req;
    const { interviewId } = req.body;

    const interview = await Interview.findById(interviewId);

    if (!interview) {
      res.status(404).json({ message: 'Interview not found' });
      return;
    }

    // Evaluate answers
    const scores = await evaluateAnswers(interview.questions, interview.answers);

    // Generate feedback
    const feedback = await generateFeedback(scores, interview.answers);

    // Update interview with scores
    interview.score = scores.overallScore;
    interview.technicalScore = scores.technicalScore;
    interview.communicationScore = scores.communicationScore;
    interview.confidenceScore = scores.confidenceScore;
    interview.feedback = feedback;
    interview.status = 'completed';
    interview.completedAt = new Date();

    await interview.save();

    // Create performance record
    const performance = new Performance({
      userId,
      interviewId: interview._id,
      overallScore: scores.overallScore,
      strengths: feedback.strengths,
      weaknesses: feedback.improvements,
      aiSummary: feedback.summary,
      skillsBreakdown: [
        { skill: 'Technical', score: scores.technicalScore },
        { skill: 'Communication', score: scores.communicationScore },
        { skill: 'Confidence', score: scores.confidenceScore },
      ],
    });

    await performance.save();

    res.status(200).json({
      success: true,
      message: 'Interview completed',
      performance: {
        score: scores.overallScore,
        feedback,
        technicalScore: scores.technicalScore,
        communicationScore: scores.communicationScore,
        confidenceScore: scores.confidenceScore,
      },
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Failed to complete interview', error: error.message });
  }
};

export const getInterviewDetails = async (req: Request, res: Response): Promise<void> => {
  try {
    const { interviewId } = req.params;

    const interview = await Interview.findById(interviewId);

    if (!interview) {
      res.status(404).json({ message: 'Interview not found' });
      return;
    }

    res.status(200).json({
      success: true,
      interview,
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Failed to fetch interview', error: error.message });
  }
};

export const getInterviewHistory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req;
    const { page = 1, limit = 10 } = req.query;

    const interviews = await Interview.find({ userId, status: 'completed' })
      .limit(Number(limit) * 1)
      .skip((Number(page) - 1) * Number(limit))
      .sort({ createdAt: -1 });

    const total = await Interview.countDocuments({ userId, status: 'completed' });

    res.status(200).json({
      success: true,
      interviews,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Failed to fetch history', error: error.message });
  }
};
