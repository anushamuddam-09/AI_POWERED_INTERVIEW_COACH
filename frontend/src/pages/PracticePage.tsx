import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { HiBookOpen, HiCheckCircle, HiStar } from 'react-icons/hi2';

const PracticePage: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    {
      name: 'Technical',
      icon: '💻',
      count: 25,
      color: 'blue',
    },
    {
      name: 'HR',
      icon: '👥',
      count: 15,
      color: 'green',
    },
    {
      name: 'Behavioral',
      icon: '🎯',
      count: 20,
      color: 'orange',
    },
    {
      name: 'Coding',
      icon: '⚙️',
      count: 30,
      color: 'purple',
    },
  ];

  const questions = [
    {
      id: 1,
      category: 'Technical',
      question: 'Explain the concept of closures in JavaScript',
      difficulty: 'Medium',
      practiced: false,
    },
    {
      id: 2,
      category: 'HR',
      question: 'Tell me about your greatest achievement',
      difficulty: 'Easy',
      practiced: true,
    },
    {
      id: 3,
      category: 'Behavioral',
      question: 'How do you handle conflicts with team members?',
      difficulty: 'Medium',
      practiced: false,
    },
    {
      id: 4,
      category: 'Coding',
      question: 'Write a function to reverse a linked list',
      difficulty: 'Hard',
      practiced: false,
    },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-800">Practice Zone</h1>
              <p className="text-gray-600">Master interview questions by category</p>
            </div>

            {/* Category Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {categories.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`card text-center p-6 transition-all ${
                    selectedCategory === cat.name
                      ? 'ring-2 ring-blue-600 bg-blue-50'
                      : 'hover:shadow-lg'
                  }`}
                >
                  <p className="text-4xl mb-2">{cat.icon}</p>
                  <p className="font-bold text-gray-800">{cat.name}</p>
                  <p className="text-sm text-gray-600 mt-2">{cat.count} questions</p>
                </button>
              ))}
            </div>

            {/* Questions List */}
            <div className="card">
              <h2 className="text-xl font-bold text-gray-800 mb-6">
                {selectedCategory ? `${selectedCategory} Questions` : 'All Questions'}
              </h2>

              <div className="space-y-4">
                {questions
                  .filter((q) => !selectedCategory || q.category === selectedCategory)
                  .map((q) => (
                    <div
                      key={q.id}
                      className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-sm font-semibold text-blue-600">
                              {q.category}
                            </span>
                            <span
                              className={`text-xs px-2 py-1 rounded ${
                                q.difficulty === 'Easy'
                                  ? 'bg-green-100 text-green-700'
                                  : q.difficulty === 'Medium'
                                  ? 'bg-yellow-100 text-yellow-700'
                                  : 'bg-red-100 text-red-700'
                              }`}
                            >
                              {q.difficulty}
                            </span>
                            {q.practiced && (
                              <HiCheckCircle className="text-green-600" size={16} />
                            )}
                          </div>
                          <p className="text-gray-800 font-medium">{q.question}</p>
                        </div>
                        <button className="ml-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                          Practice
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default PracticePage;
