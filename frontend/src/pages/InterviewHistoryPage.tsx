import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { interviewAPI } from '../utils/api';
import { formatDate } from '../utils/helpers';
import { HiArrowDownTray, HiEye } from 'react-icons/hi2';

const InterviewHistoryPage: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [interviews, setInterviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await interviewAPI.getInterviewHistory(page);
        setInterviews(response.data.interviews);
      } catch (error) {
        console.error('Failed to fetch history:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, [page]);

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-800">Interview History</h1>
              <p className="text-gray-600">Review your past interviews and performance</p>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : interviews.length > 0 ? (
              <div className="card overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Date</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Type</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Difficulty</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Score</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Duration</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {interviews.map((interview) => (
                      <tr key={interview._id} className="border-b hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {formatDate(interview.completedAt || interview.createdAt)}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                            {interview.type}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <span
                            className={`px-3 py-1 rounded-full ${
                              interview.difficulty === 'Easy'
                                ? 'bg-green-100 text-green-700'
                                : interview.difficulty === 'Medium'
                                ? 'bg-yellow-100 text-yellow-700'
                                : 'bg-red-100 text-red-700'
                            }`}
                          >
                            {interview.difficulty}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm font-bold">
                          <span className="text-blue-600">{interview.score}/100</span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {interview.answers.length * 5} mins
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <div className="flex gap-2">
                            <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                              <HiEye size={18} className="text-blue-600" />
                            </button>
                            <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                              <HiArrowDownTray size={18} className="text-green-600" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="card text-center py-12">
                <p className="text-gray-600 text-lg">No interviews yet</p>
                <p className="text-gray-500 mt-2">Start your first interview to see your history</p>
                <button className="btn-primary mt-6">Start Interview</button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default InterviewHistoryPage;
