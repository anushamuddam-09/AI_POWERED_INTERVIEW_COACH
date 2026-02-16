import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { interviewAPI } from '../utils/api';
import {
  HiMicrophone,
  HiStop,
  HiArrowRight,
  HiArrowLeft,
  HiCheckCircle,
  HiClock,
  
} from 'react-icons/hi2';

interface Answer {
  questionId: string;
  answer: string;
  duration: number;
  confidence: number;
}

const InterviewConductingPage: React.FC = () => {
  const { interviewId } = useParams();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [interview, setInterview] = useState<any>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());
  const [loading, setLoading] = useState(true);
  const [showConfidence, setShowConfidence] = useState(false);
  const [confidence, setConfidence] = useState(5);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const fetchInterview = async () => {
      try {
        const response = await interviewAPI.getInterviewDetails(interviewId!);
        setInterview(response.data.interview);
        const remaining = (response.data.interview.timeLimit || 30) * 60;
        setTimeRemaining(remaining);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch interview:', error);
        setLoading(false);
      }
    };

    if (interviewId) {
      fetchInterview();
    }
  }, [interviewId]);

  // Timer effect
  useEffect(() => {
    if (timeRemaining <= 0 || !interview) return;

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          handleSubmitInterview();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timeRemaining, interview]);

  // Speech recognition setup
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            setCurrentAnswer((prev) => prev + ' ' + transcript);
          } else {
            interimTranscript += transcript;
          }
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
      };
    }
  }, []);

  const handleStartRecording = () => {
    if (recognitionRef.current) {
      setIsRecording(true);
      recognitionRef.current.start();
    }
  };

  const handleStopRecording = () => {
    if (recognitionRef.current) {
      setIsRecording(false);
      recognitionRef.current.stop();
    }
  };

  const handleSpeakQuestion = () => {
    if (!interview || !interview.questions) return;
    const question = interview.questions[currentQuestionIndex];
    const utterance = new SpeechSynthesisUtterance(question.question);
    window.speechSynthesis.speak(utterance);
  };

  const handleNextQuestion = () => {
    if (!interview) return;

    // Save current answer
    const duration = Math.floor((Date.now() - questionStartTime) / 1000);
    const newAnswer: Answer = {
      questionId: interview.questions[currentQuestionIndex].id,
      answer: currentAnswer,
      duration,
      confidence,
    };

    setAnswers([...answers, newAnswer]);
    setCurrentAnswer('');
    setConfidence(5);
    setShowConfidence(false);
    setQuestionStartTime(Date.now());

    if (currentQuestionIndex < interview.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      handleSubmitInterview();
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      const prevAnswer = answers.find(
        (a) => a.questionId === interview.questions[currentQuestionIndex - 1].id
      );
      setCurrentAnswer(prevAnswer?.answer || '');
      setConfidence(prevAnswer?.confidence || 5);
    }
  };

  const handleSubmitInterview = async () => {
    try {
      // Save final answer if exists
      if (currentAnswer.trim()) {
        const duration = Math.floor((Date.now() - questionStartTime) / 1000);
        const finalAnswer: Answer = {
          questionId: interview.questions[currentQuestionIndex].id,
          answer: currentAnswer,
          duration,
          confidence,
        };
        setAnswers([...answers, finalAnswer]);
      }

      // Submit interview
      await interviewAPI.completeInterview({
        interviewId,
        answers,
      });

      // Redirect to results
      window.location.href = `/interview-results/${interviewId}`;
    } catch (error) {
      console.error('Failed to submit interview:', error);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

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

  const question = interview.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / interview.questions.length) * 100;

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-4xl mx-auto">
            {/* Header with timer and progress */}
            <div className="card mb-6 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-2xl font-bold">Interview in Progress</h1>
                  <p className="text-blue-100">Question {currentQuestionIndex + 1} of {interview.questions.length}</p>
                </div>
                <div className="text-center">
                  <HiClock size={40} className="mx-auto mb-2" />
                  <div className="text-3xl font-bold">{formatTime(timeRemaining)}</div>
                  <p className="text-sm text-blue-100">Time Remaining</p>
                </div>
              </div>

              {/* Progress bar */}
              <div className="mt-4 bg-blue-900 rounded-full h-2">
                <div
                  className="bg-green-400 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            {/* Question Card */}
            <div className="card mb-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-bold text-gray-800 flex-1">{question.question}</h2>
                <button
                  onClick={handleSpeakQuestion}
                  className="ml-4 p-2 bg-blue-100 hover:bg-blue-200 rounded-full"
                  title="Hear the question"
                >
                  <span className="text-blue-600 text-lg">🔊</span>
                </button>
              </div>
              <p className="text-sm text-gray-600">Category: {question.category}</p>
            </div>

            {/* Answer Input */}
            <div className="card mb-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Your Response</h3>

              {/* Tabs for input method */}
              <div className="flex gap-2 mb-4 border-b border-gray-200">
                <button
                  onClick={() => setIsRecording(false)}
                  className={`px-4 py-2 font-medium ${
                    !isRecording
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Type
                </button>
                <button
                  onClick={() => setIsRecording(true)}
                  className={`px-4 py-2 font-medium ${
                    isRecording
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Speak
                </button>
              </div>

              {/* Input methods */}
              {!isRecording ? (
                <textarea
                  value={currentAnswer}
                  onChange={(e) => setCurrentAnswer(e.target.value)}
                  placeholder="Type your answer here..."
                  className="input-field resize-none h-32 mb-4"
                />
              ) : (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 text-center">
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <div className="w-4 h-4 bg-red-600 rounded-full animate-pulse"></div>
                    <p className="text-red-700 font-medium">Recording your response...</p>
                  </div>
                  <button
                    onClick={handleStopRecording}
                    className="btn-secondary inline-flex items-center gap-2"
                  >
                    <HiStop size={18} />
                    Stop Recording
                  </button>
                </div>
              )}

              {/* Confidence rating */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  How confident are you about this answer?
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={confidence}
                    onChange={(e) => setConfidence(parseInt(e.target.value))}
                    className="flex-1"
                  />
                  <span className="text-lg font-bold text-blue-600 min-w-12 text-right">{confidence}/10</span>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex gap-4">
              <button
                onClick={handlePrevQuestion}
                disabled={currentQuestionIndex === 0}
                className="btn-secondary flex items-center gap-2 disabled:opacity-50"
              >
                <HiArrowLeft /> Previous
              </button>

              {currentQuestionIndex < interview.questions.length - 1 ? (
                <button
                  onClick={handleNextQuestion}
                  disabled={!currentAnswer.trim()}
                  className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  Next <HiArrowRight />
                </button>
              ) : (
                <button
                  onClick={handleNextQuestion}
                  disabled={!currentAnswer.trim()}
                  className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <HiCheckCircle /> Submit Interview
                </button>
              )}
            </div>

            {/* Warning for auto-submit */}
            {timeRemaining < 60 && (
              <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-yellow-800">
                ⚠️ Time is running out! Your interview will be auto-submitted when time reaches zero.
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default InterviewConductingPage;
