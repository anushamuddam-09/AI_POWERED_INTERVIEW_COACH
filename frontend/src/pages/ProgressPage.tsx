import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { performanceAPI } from '../utils/api';
import { Line } from 'react-chartjs-2';
import { Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  RadarController,
  RadialLinearScale,
  Filler,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  RadarController,
  RadialLinearScale,
  Filler
);

const ProgressPage: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await performanceAPI.getProgressAnalytics();
        setAnalytics(response.data);
      } catch (error) {
        console.error('Failed to fetch analytics:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading) {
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

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-800">Progress Tracker</h1>
              <p className="text-gray-600">
                Monitor your growth and improvement over time
              </p>
            </div>

            <div className="card mb-8">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Score Trend</h2>
              <div className="h-80 flex items-center justify-center bg-gray-50 rounded-lg">
                <p className="text-gray-500">
                  Score trend chart will be displayed here using Chart.js
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Skills Breakdown */}
              <div className="card">
                <h2 className="text-xl font-bold text-gray-800 mb-6">Skills Breakdown</h2>
                <div className="h-80 flex items-center justify-center bg-gray-50 rounded-lg">
                  <p className="text-gray-500">
                    Radar chart showing skill levels
                  </p>
                </div>
              </div>

              {/* Stats */}
              <div className="card">
                <h2 className="text-xl font-bold text-gray-800 mb-6">Overall Statistics</h2>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-gray-700">Total Interviews</span>
                      <span className="font-bold text-blue-600">
                        {analytics?.totalInterviews || 0}
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-gray-700">Average Score</span>
                      <span className="font-bold text-green-600">
                        {Math.round(
                          analytics?.skillsData &&
                            (analytics.skillsData.technical +
                              analytics.skillsData.communication +
                              analytics.skillsData.confidence) /
                              3
                        )}
                        %
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-600 h-2 rounded-full"
                        style={{
                          width: `${Math.round(
                            analytics?.skillsData &&
                              (analytics.skillsData.technical +
                                analytics.skillsData.communication +
                                analytics.skillsData.confidence) /
                                3
                          )}%`,
                        }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-gray-700">Technical Skills</span>
                      <span className="font-bold text-blue-600">
                        {analytics?.skillsData?.technical || 0}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${analytics?.skillsData?.technical || 0}%` }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-gray-700">Communication</span>
                      <span className="font-bold text-purple-600">
                        {analytics?.skillsData?.communication || 0}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-purple-600 h-2 rounded-full"
                        style={{ width: `${analytics?.skillsData?.communication || 0}%` }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-gray-700">Confidence</span>
                      <span className="font-bold text-orange-600">
                        {analytics?.skillsData?.confidence || 0}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-orange-600 h-2 rounded-full"
                        style={{ width: `${analytics?.skillsData?.confidence || 0}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ProgressPage;
