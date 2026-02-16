import { Request, Response } from 'express';
import { Performance } from '../models/Performance';
import { Interview } from '../models/Interview';

export const getPerformanceOverview = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req;

    const performances = await Performance.find({ userId }).sort({ createdAt: -1 }).limit(1);
    const interviews = await Interview.find({ userId, status: 'completed' }).sort({
      createdAt: -1,
    });

    const stats = {
      totalInterviews: interviews.length,
      averageScore:
        interviews.length > 0
          ? Math.round(
              interviews.reduce((sum, i) => sum + i.score, 0) / interviews.length
            )
          : 0,
      highestScore:
        interviews.length > 0 ? Math.max(...interviews.map((i) => i.score)) : 0,
      practicePoints: interviews.length * 10,
    };

    res.status(200).json({
      success: true,
      stats,
      latestPerformance: performances[0] || null,
    });
  } catch (error: any) {
    res
      .status(500)
      .json({ message: 'Failed to fetch performance overview', error: error.message });
  }
};

export const getDetailedPerformance = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req;
    const { performanceId } = req.params;

    const performance = await Performance.findById(performanceId);

    if (!performance || performance.userId.toString() !== userId) {
      res.status(404).json({ message: 'Performance record not found' });
      return;
    }

    const interview = await Interview.findById(performance.interviewId);

    res.status(200).json({
      success: true,
      performance,
      interview: {
        difficulty: interview?.difficulty,
        type: interview?.type,
        mode: interview?.mode,
      },
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Failed to fetch performance details', error: error.message });
  }
};

export const getProgressAnalytics = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req;

    const interviews = await Interview.find({ userId, status: 'completed' }).sort({
      createdAt: 1,
    });

    // Score trend
    const scoreTrend = interviews.map((i) => ({
      date: i.completedAt || i.createdAt,
      score: i.score,
    }));

    // Skills breakdown
    const skillsData = {
      technical: Math.round(
        interviews.reduce((sum, i) => sum + i.technicalScore, 0) / (interviews.length || 1)
      ),
      communication: Math.round(
        interviews.reduce((sum, i) => sum + i.communicationScore, 0) / (interviews.length || 1)
      ),
      confidence: Math.round(
        interviews.reduce((sum, i) => sum + i.confidenceScore, 0) / (interviews.length || 1)
      ),
    };

    res.status(200).json({
      success: true,
      scoreTrend,
      skillsData,
      totalInterviews: interviews.length,
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Failed to fetch analytics', error: error.message });
  }
};
