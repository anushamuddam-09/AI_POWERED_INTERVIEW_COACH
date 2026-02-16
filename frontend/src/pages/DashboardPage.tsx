import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { performanceAPI } from '../utils/api';
import { HiArrowTrendingUp, HiStar, HiAdjustmentsHorizontal, HiLightBulb } from 'react-icons/hi2';

const Dashboard: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await performanceAPI.getOverview();
        setStats(response.data.stats);
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const statCards = [
    {
      icon: HiAdjustmentsHorizontal,
      label: 'Total Interviews',
      value: stats?.totalInterviews || 0,
      color: 'blue',
    },
    {
      icon: HiArrowTrendingUp,
      label: 'Average Score',
      value: `${stats?.averageScore || 0}%`,
      color: 'green',
    },
    {
      icon: HiStar,
      label: 'Highest Score',
      value: `${stats?.highestScore || 0}%`,
      color: 'purple',
    },
    {
      icon: HiLightBulb,
      label: 'Practice Points',
      value: stats?.practicePoints || 0,
      color: 'orange',
    },
  ];

  const colorMap: any = {
    blue: 'from-blue-400 to-blue-600',
    green: 'from-green-400 to-green-600',
    purple: 'from-purple-400 to-purple-600',
    orange: 'from-orange-400 to-orange-600',
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <main className="flex-1 overflow-auto p-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statCards.map((card, idx) => (
              <div
                key={idx}
                className={`bg-gradient-to-br ${colorMap[card.color]} rounded-lg shadow-lg p-6 text-white card hover:shadow-xl`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm opacity-90">{card.label}</p>
                    <p className="text-3xl font-bold mt-2">{loading ? '-' : card.value}</p>
                  </div>
                  <card.icon size={40} className="opacity-30" />
                </div>
              </div>
            ))}
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6">
              {/* Performance Chart Card */}
              <div className="card">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Score Trend</h3>
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <p className="text-gray-500">Chart.js integration will display score trends here</p>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="card">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  <div className="p-3 border-l-4 border-blue-600 bg-blue-50 rounded">
                    <p className="font-medium text-gray-800">Technical Interview Completed</p>
                    <p className="text-sm text-gray-600">Score: 78/100 - 2 days ago</p>
                  </div>
                  <div className="p-3 border-l-4 border-green-600 bg-green-50 rounded">
                    <p className="font-medium text-gray-800">Profile Completed</p>
                    <p className="text-sm text-gray-600">80% profile completion - 5 days ago</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Profile Completion */}
              <div className="card">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Profile Completion</h3>
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <svg className="transform -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="50" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="8"
                      strokeDasharray="157 314"
                      strokeDashoffset="0"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-bold text-blue-600">80%</span>
                  </div>
                </div>
                <button className="btn-primary w-full text-sm">Complete Profile</button>
              </div>

              {/* Quick Actions */}
              <div className="card">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Start</h3>
                <button className="btn-primary w-full mb-3">Start Interview</button>
                <button className="btn-outline w-full">Practice Questions</button>
              </div>

              {/* AI Suggestion */}
              <div className="bg-gradient-to-br from-orange-50 to-yellow-50 card">
                <p className="text-sm font-medium text-orange-900 mb-2">💡 AI Suggestion</p>
                <p className="text-xs text-orange-800">
                  Focus on improving your confidence in technical questions. Try practicing System Design interviews.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
