import React from 'react';
import { Link } from 'react-router-dom';
import {
  HiArrowRight,
  HiSparkles,
  HiChartBarSquare,
  HiPlayCircle,
  HiCheckBadge,
} from 'react-icons/hi2';

const LandingPage: React.FC = () => {
  const features = [
    {
      icon: HiSparkles,
      title: 'AI Smart Interviews',
      desc: 'Get AI-powered interview questions tailored to your role and experience level',
    },
    {
      icon: HiChartBarSquare,
      title: 'Performance Analytics',
      desc: 'Track your progress with detailed performance metrics and insights',
    },
    {
      icon: HiPlayCircle,
      title: 'Resume-Based Questions',
      desc: 'Practice with questions based on your actual resume and experience',
    },
    {
      icon: HiCheckBadge,
      title: 'Practice Mode',
      desc: 'Unlimited practice with categorized questions across all interview types',
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Create Your Profile',
      desc: 'Sign up and tell us about your target role and experience',
    },
    {
      number: '02',
      title: 'Take Smart Interviews',
      desc: 'Get AI-generated interview questions personalized to your needs',
    },
    {
      number: '03',
      title: 'Review and Improve',
      desc: 'Get detailed feedback and track your progress over time',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed w-full bg-white border-b border-gray-200 z-40 backdrop-blur-sm bg-opacity-95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-blue-600">ElevateAI</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-gray-700 hover:text-gray-900 font-medium">
              Login
            </Link>
            <Link to="/register" className="btn-primary text-sm">
              Register
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-6xl mx-auto text-center fade-in">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Master Every Interview with <span className="text-blue-600">AI Precision</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            From Fresher to Leader — Get intelligent interview coaching powered by AI. Practice with
            real questions, get detailed feedback, and land your dream job.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="btn-primary flex items-center justify-center gap-2">
              Get Started Free <HiArrowRight size={20} />
            </Link>
            <Link to="#" className="btn-outline flex items-center justify-center gap-2">
              Watch Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose ElevateAI?</h2>
            <p className="text-xl text-gray-600">Everything you need to ace your interviews</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="card">
                <feature.icon size={40} className="text-blue-600 mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Simple 3-step process to master interviews</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="relative">
                <div className="card">
                  <div className="text-5xl font-bold text-blue-600 mb-4 opacity-20">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.desc}</p>
                </div>
                {idx < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-1 bg-gray-300"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Elevate Your Career?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Start your free trial today and land your dream job
          </p>
          <Link to="/register" className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-bold hover:bg-blue-50 transition-colors">
            Get Started Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-white font-bold mb-4">ElevateAI</h4>
              <p className="text-sm">Your AI-powered interview coach</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Contact</h4>
              <p className="text-sm">support@elevateai.com</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Legal</h4>
              <p className="text-sm">Privacy Policy</p>
              <p className="text-sm">Terms of Service</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Follow</h4>
              <p className="text-sm">Twitter | LinkedIn | Github</p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-sm">
            <p>&copy; 2026 ElevateAI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
