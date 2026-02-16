import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { interviewAPI } from '../utils/api';
import {
  HiArrowRight,
  HiCheckCircle,
  HiExclamationTriangle,
  HiSparkles,
  HiBars3,
} from 'react-icons/hi2';

const InterviewResultsPage: React.FC = () => {
  const { interviewId } = useParams();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [interview, setInterview] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'feedback' | 'details'>('overview');

  useEffect(() => {
    const fetchInterview = async () => {
      try {
        const response = await interviewAPI.getInterviewDetails(interviewId!);
        setInterview(response.data.interview);
      } catch (error) {
        console.error('Failed to fetch interview results:', error);
      } finally {
        setLoading(false);
      }
    };

    if (interviewId) {
      fetchInterview();
    }
  }, [interviewId]);

  useEffect(() => {
    // After interview loads, record streak activity and refresh rewards
    const postProcess = async () => {
      try {
        if (interview) {
          // record activity (interview)
          await fetch('/api/streak/record-activity', { method: 'POST', headers: { 'Content-Type': 'application/json' } });
          // optionally, fetch rewards to show updated data
        }
      } catch (err) {
        console.error('Failed to post-process interview:', err);
      }
    };
    postProcess();
  }, [interview]);

  if (loading || !interview) {
    return (
      <div className="flex h-screen bg-gray-50">
        <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
        <div className="flex-1 flex flex-col">
          <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
          <div className="flex items-center justify-center flex-1">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </div>
    );
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-green-50 border-green-200';
    if (score >= 60) return 'bg-yellow-50 border-yellow-200';
    return 'bg-red-50 border-red-200';
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-5xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Interview Complete!</h1>
              <p className="text-gray-600">Here's your detailed performance analysis</p>
            </div>

            {/* Overall Score Card */}
            <div className={`card mb-6 border-2 ${getScoreBg(interview.score)}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-700 text-lg mb-2">Overall Performance</p>
                  <p className={`text-5xl font-bold ${getScoreColor(interview.score)}`}>
                    {Math.round(interview.score || 0)}%
                  </p>
                </div>
                <div className="text-right">
                  {interview.score >= 80 && (
                    <>
                      <HiCheckCircle className="text-green-600 mb-2" size={60} />
                      <p className="font-bold text-green-600">Excellent Performance!</p>
                    </>
                  )}
                  {interview.score >= 60 && interview.score < 80 && (
                    <>
                      <HiSparkles className="text-yellow-600 mb-2" size={60} />
                      <p className="font-bold text-yellow-600">Good Performance!</p>
                    </>
                  )}
                  {interview.score < 60 && (
                    <>
                      <HiExclamationTriangle className="text-red-600 mb-2" size={60} />
                      <p className="font-bold text-red-600">Needs Improvement</p>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Score Breakdown */}
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="card">
                <p className="text-sm text-gray-600 mb-2">Technical Score</p>
                <p className={`text-3xl font-bold ${getScoreColor(interview.technicalScore || 0)}`}>
                  {Math.round(interview.technicalScore || 0)}%
                </p>
              </div>
              <div className="card">
                <p className="text-sm text-gray-600 mb-2">Communication Score</p>
                <p className={`text-3xl font-bold ${getScoreColor(interview.communicationScore || 0)}`}>
                  {Math.round(interview.communicationScore || 0)}%
                </p>
              </div>
              <div className="card">
                <p className="text-sm text-gray-600 mb-2">Confidence Score</p>
                <p className={`text-3xl font-bold ${getScoreColor(interview.confidenceScore || 0)}`}>
                  {Math.round(interview.confidenceScore || 0)}%
                </p>
              </div>
            </div>

            {/* Tabs */}
            <div className="mb-6 border-b border-gray-200">
              <div className="flex gap-4">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`px-4 py-3 font-medium ${
                    activeTab === 'overview'
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('feedback')}
                  className={`px-4 py-3 font-medium ${
                    activeTab === 'feedback'
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Feedback
                </button>
                <button
                  onClick={() => setActiveTab('details')}
                  className={`px-4 py-3 font-medium ${
                    activeTab === 'details'
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Details
                </button>
              </div>
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div className="space-y-4 mb-6">
                <div className="card">
                  <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <HiBars3 size={20} />
                    Interview Summary
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Interview Type</p>
                      <p className="font-semibold text-gray-900">{interview.type}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Difficulty</p>
                      <p className="font-semibold text-gray-900">{interview.difficulty}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Total Questions</p>
                      <p className="font-semibold text-gray-900">{interview.questions?.length || 0}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Duration</p>
                      <p className="font-semibold text-gray-900">
                        {interview.completedAt && interview.startedAt
                          ? Math.round(
                              (new Date(interview.completedAt).getTime() -
                                new Date(interview.startedAt).getTime()) /
                                60000
                            )
                          : 'N/A'}{' '}
                        minutes
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'feedback' && (
              <div className="space-y-4 mb-6">
                {interview.feedback && (
                  <>
                    <div className="card bg-blue-50 border border-blue-200">
                      <h3 className="font-bold text-gray-800 mb-2">Summary</h3>
                      <p className="text-gray-700">{interview.feedback.summary}</p>
                    </div>

                    {interview.feedback.strengths && interview.feedback.strengths.length > 0 && (
                      <div className="card bg-green-50 border border-green-200">
                        <h3 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                          <HiCheckCircle /> Your Strengths
                        </h3>
                        <ul className="space-y-2">
                          {interview.feedback.strengths.map((strength: string, idx: number) => (
                            <li key={idx} className="text-green-700 flex items-start gap-2">
                              <span className="text-green-600 mt-1">✓</span>
                              <span>{strength}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {interview.feedback.improvements && interview.feedback.improvements.length > 0 && (
                      <div className="card bg-yellow-50 border border-yellow-200">
                        <h3 className="font-bold text-yellow-800 mb-3 flex items-center gap-2">
                          <HiExclamationTriangle /> Areas for Improvement
                        </h3>
                        <ul className="space-y-2">
                          {interview.feedback.improvements.map((improvement: string, idx: number) => (
                            <li key={idx} className="text-yellow-700 flex items-start gap-2">
                              <span className="text-yellow-600 mt-1">→</span>
                              <span>{improvement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {activeTab === 'details' && (
              <div className="space-y-4 mb-6">
                {interview.questions && interview.questions.length > 0 ? (
                  interview.questions.map((question: any, idx: number) => (
                    <div key={idx} className="card">
                      <h4 className="font-bold text-gray-800 mb-3">
                        Question {idx + 1}: {question.question}
                      </h4>
                      {interview.answers && interview.answers[idx] && (
                        <>
                          <p className="text-sm text-gray-600 mb-2">Your Answer:</p>
                          <p className="text-gray-700 bg-gray-50 p-3 rounded-lg mb-3">
                            {interview.answers[idx].answer}
                          </p>
                          <div className="flex gap-4 text-sm">
                            <div>
                              <p className="text-gray-600">Response Time</p>
                              <p className="font-semibold text-gray-900">
                                {interview.answers[idx].duration} seconds
                              </p>
                            </div>
                            <div>
                              <p className="text-gray-600">Your Confidence</p>
                              <p className="font-semibold text-gray-900">
                                {interview.answers[idx].confidence || 'N/A'}/10
                              </p>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="card text-center py-8">
                    <p className="text-gray-600">No interview details available</p>
                  </div>
                )}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4 mb-6">
              <button
                onClick={() => navigate('/interview')}
                className="btn-primary flex-1 flex items-center justify-center gap-2"
              >
                <HiArrowRight />
                Take Another Interview
              </button>
              <button
                onClick={() => navigate('/dashboard')}
                className="btn-secondary flex-1"
              >
                Back to Dashboard
              </button>
            </div>

            {/* Tips for Improvement */}
            {interview.score < 80 && (
              <div className="card bg-blue-50 border border-blue-200">
                <h3 className="font-bold text-blue-900 mb-4 flex items-center gap-2">
                  <HiSparkles /> Tips for Improvement
                </h3>
                <ul className="space-y-2 text-blue-800 text-sm">
                  <li>✓ Practice more questions in your weak areas</li>
                  <li>✓ Work on communication clarity and pacing</li>
                  <li>✓ Prepare concrete examples from your experience</li>
                  <li>✓ Take mock interviews and review feedback</li>
                  <li>✓ Build confidence by practicing regularly</li>
                </ul>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default InterviewResultsPage;
