import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  HiHome,
  HiMicrophone,
  HiBriefcase,
  HiChartBar,
  HiClipboard,
  HiArrowTrendingUp,
  HiUser,
  HiCog,
  HiArrowLeftOnRectangle,
  HiBars3,
  HiXMark,
} from 'react-icons/hi2';
import { useAuth } from '../hooks/useAuth';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { icon: HiHome, label: 'Dashboard', path: '/dashboard' },
    { icon: HiMicrophone, label: 'Smart Interview', path: '/interview' },
    { icon: HiBriefcase, label: 'Practice Zone', path: '/practice' },
    { icon: HiChartBar, label: 'Performance', path: '/performance' },
    { icon: HiClipboard, label: 'Interview History', path: '/history' },
    { icon: HiArrowTrendingUp, label: 'Progress', path: '/progress' },
    { icon: HiUser, label: 'My Profile', path: '/profile' },
    { icon: HiCog, label: 'Settings', path: '/settings' },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen ${
          isCollapsed ? 'w-20' : 'w-64'
        } bg-gradient-to-b from-blue-900 to-blue-700 text-white shadow-lg transition-all duration-300 z-50 md:relative md:z-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Header */}
        <div className="p-4 border-b border-blue-600 flex items-center justify-between">
          {!isCollapsed && (
            <div>
              <h1 className="text-xl font-bold">ElevateAI</h1>
              <p className="text-xs text-blue-200">Interview Coach</p>
            </div>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden md:block p-2 hover:bg-blue-800 rounded"
          >
            {isCollapsed ? '→' : '←'}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="md:hidden p-2 hover:bg-blue-800 rounded"
          >
            <HiXMark size={20} />
          </button>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 overflow-y-auto py-4">
          {menuItems.map((item, idx) => (
            <Link
              key={idx}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className="flex items-center px-4 py-3 hover:bg-blue-800 transition-colors"
              title={item.label}
            >
              <item.icon size={24} className="flex-shrink-0" />
              {!isCollapsed && <span className="ml-4">{item.label}</span>}
            </Link>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="border-t border-blue-600 p-4">
          <button
            onClick={handleLogout}
            className="flex items-center w-full px-4 py-3 hover:bg-red-600 rounded-lg transition-colors"
          >
            <HiArrowLeftOnRectangle size={24} />
            {!isCollapsed && <span className="ml-4">Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
