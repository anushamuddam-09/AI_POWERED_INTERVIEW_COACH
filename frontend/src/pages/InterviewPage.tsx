import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { interviewAPI } from '../utils/api';
import { useNavigate } from 'react-router-dom';

const InterviewPage: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const [config, setConfig] = useState({
    difficulty: 'Medium',
    type: 'Mixed',
    mode: 'Resume-Based',
    numberOfQuestions: 5,
    timeLimit: 30,
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setConfig((prev) => ({
      ...prev,
      [name]: name === 'numberOfQuestions' || name === 'timeLimit' ? parseInt(value) : value,
    }));
  };

  const handleStartInterview = async () => {
    setLoading(true);
    try {
      const response = await interviewAPI.startInterview(config);
      navigate(`/interview/${response.data.interview.id}`);
    } catch (error) {
      console.error('Failed to start interview:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-3xl mx-auto">
            <div className="card mb-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Smart Interview Setup</h1>
              <p className="text-gray-600">Configure your interview and get started!</p>
            </div>

            <div className="card space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty Level</label>
                <div className="flex gap-4">
                  {['Easy', 'Medium', 'Hard'].map((level) => (
                    <label key={level} className="flex items-center">
                      <input
                        type="radio"
                        name="difficulty"
                        value={level}
                        checked={config.difficulty === level}
                        onChange={handleChange}
                        className="mr-2"
                      />
                      {level}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Interview Type</label>
                <select
                  name="type"
                  value={config.type}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option>Technical</option>
                  <option>HR</option>
                  <option>Behavioral</option>
                  <option>System Design</option>
                  <option>Mixed</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Mode</label>
                <select
                  name="mode"
                  value={config.mode}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option>Resume-Based</option>
                  <option>Role-Based</option>
                  <option>Combined</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Number of Questions
                  </label>
                  <input
                    type="number"
                    name="numberOfQuestions"
                    value={config.numberOfQuestions}
                    onChange={handleChange}
                    className="input-field"
                    min="1"
                    max="20"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Time Limit (minutes)
                  </label>
                  <input
                    type="number"
                    name="timeLimit"
                    value={config.timeLimit}
                    onChange={handleChange}
                    className="input-field"
                    min="5"
                    max="180"
                  />
                </div>
              </div>

              <button
                onClick={handleStartInterview}
                disabled={loading}
                className="btn-primary w-full disabled:opacity-50"
              >
                {loading ? 'Starting Interview...' : 'Start Interview'}
              </button>
            </div>

            {/* Tips Section */}
            <div className="mt-8 card bg-blue-50">
              <h3 className="text-lg font-bold text-blue-900 mb-4">💡 Interview Tips</h3>
              <ul className="space-y-2 text-sm text-blue-800">
                <li>✓ Speak clearly and maintain a steady pace</li>
                <li>✓ Think before you answer - take a moment if needed</li>
                <li>✓ Provide examples from your experience</li>
                <li>✓ Be confident but humble</li>
                <li>✓ Ask clarifying questions when needed</li>
              </ul>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default InterviewPage;
