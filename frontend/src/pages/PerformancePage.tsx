import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { performanceAPI } from '../utils/api';
import { formatScoreBgColor, formatScoreTextColor } from '../utils/helpers';

const PerformancePage: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [performance, setPerformance] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPerformance = async () => {
      try {
        const response = await performanceAPI.getOverview();
        setPerformance(response.data.latestPerformance);
      } catch (error) {
        console.error('Failed to fetch performance:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPerformance();
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen bg-gray-50">
        <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
        <div className="flex-1 flex flex-col">
          <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
          <div className="flex items-center justify-center flex-1">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading performance data...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-800">Performance Analytics</h1>
              <p className="text-gray-600">Detailed analysis of your latest interview</p>
            </div>

            {performance ? (
              <div className="space-y-6">
                {/* Score Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    {
                      label: 'Overall Score',
                      value: performance.overallScore,
                    },
                    {
                      label: 'Technical',
                      value: performance.skillsBreakdown[0]?.score || 0,
                    },
                    {
                      label: 'Communication',
                      value: performance.skillsBreakdown[1]?.score || 0,
                    },
                    {
                      label: 'Confidence',
                      value: performance.skillsBreakdown[2]?.score || 0,
                    },
                  ].map((score, idx) => (
                    <div
                      key={idx}
                      className={`card ${formatScoreBgColor(score.value)}`}
                    >
                      <p className="text-sm text-gray-600 mb-1">{score.label}</p>
                      <p className={`text-3xl font-bold ${formatScoreTextColor(score.value)}`}>
                        {score.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* AI Summary */}
                <div className="card">
                  <h2 className="text-xl font-bold text-gray-800 mb-4">AI Feedback Summary</h2>
                  <p className="text-gray-700">{performance.aiSummary}</p>
                </div>

                {/* Strengths & Improvements */}
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Strengths */}
                  <div className="card bg-green-50">
                    <h3 className="text-lg font-bold text-green-900 mb-4">✓ Your Strengths</h3>
                    <ul className="space-y-2">
                      {performance.strengths.map((strength: string, idx: number) => (
                        <li key={idx} className="flex items-center text-green-800">
                          <span className="w-2 h-2 bg-green-600 rounded-full mr-3"></span>
                          {strength}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Improvements */}
                  <div className="card bg-orange-50">
                    <h3 className="text-lg font-bold text-orange-900 mb-4">
                      📈 Areas for Improvement
                    </h3>
                    <ul className="space-y-2">
                      {performance.weaknesses.map((weakness: string, idx: number) => (
                        <li key={idx} className="flex items-center text-orange-800">
                          <span className="w-2 h-2 bg-orange-600 rounded-full mr-3"></span>
                          {weakness}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Skills Breakdown */}
                <div className="card">
                  <h2 className="text-xl font-bold text-gray-800 mb-6">Skills Breakdown</h2>
                  <div className="space-y-4">
                    {performance.skillsBreakdown.map((skill: any, idx: number) => (
                      <div key={idx}>
                        <div className="flex justify-between mb-2">
                          <span className="font-medium text-gray-700">{skill.skill}</span>
                          <span className="font-bold text-blue-600">{skill.score}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div
                            className="bg-gradient-to-r from-blue-600 to-blue-400 h-3 rounded-full"
                            style={{ width: `${skill.score}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <button className="btn-primary flex-1">Download Report</button>
                  <button className="btn-outline flex-1">Practice Again</button>
                </div>
              </div>
            ) : (
              <div className="card text-center py-12">
                <p className="text-gray-600 text-lg">No interview data available yet</p>
                <p className="text-gray-500 mt-2">Complete your first interview to see performance analytics</p>
                <button className="btn-primary mt-6">Start Interview</button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default PerformancePage;
