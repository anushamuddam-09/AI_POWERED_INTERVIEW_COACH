import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { HiBellAlert, HiLockClosed, HiAdjustmentsHorizontal, HiMoon } from 'react-icons/hi2';

const SettingsPage: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    weeklyReport: true,
  });

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-800">Settings</h1>
              <p className="text-gray-600">Manage your preferences and account settings</p>
            </div>

            <div className="space-y-6">
              {/* Account Settings */}
              <div className="card">
                <div className="flex items-center gap-3 mb-6">
                  <HiLockClosed size={24} className="text-blue-600" />
                  <h2 className="text-xl font-bold text-gray-800">Account & Security</h2>
                </div>
                <div className="space-y-4">
                  <button className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <p className="font-medium text-gray-800">Change Password</p>
                    <p className="text-sm text-gray-600">Update your password regularly for better security</p>
                  </button>
                  <button className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <p className="font-medium text-gray-800">Two-Factor Authentication</p>
                    <p className="text-sm text-gray-600">Add an extra layer of security to your account</p>
                  </button>
                  <button className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <p className="font-medium text-gray-800">Active Sessions</p>
                    <p className="text-sm text-gray-600">Manage your login sessions across devices</p>
                  </button>
                </div>
              </div>

              {/* Preferences */}
              <div className="card">
                <div className="flex items-center gap-3 mb-6">
                  <HiAdjustmentsHorizontal size={24} className="text-green-600" />
                  <h2 className="text-xl font-bold text-gray-800">Preferences</h2>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <HiMoon size={20} className="text-gray-600" />
                      <div>
                        <p className="font-medium text-gray-800">Dark Mode</p>
                        <p className="text-sm text-gray-600">Enable dark theme for comfortable viewing</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setDarkMode(!darkMode)}
                      className={`relative inline-flex h-8 w-14 items-center rounded-full ${
                        darkMode ? 'bg-blue-600' : 'bg-gray-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-6 w-6 transform rounded-full bg-white transition ${
                          darkMode ? 'translate-x-7' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>

              {/* Notifications */}
              <div className="card">
                <div className="flex items-center gap-3 mb-6">
                  <HiBellAlert size={24} className="text-orange-600" />
                  <h2 className="text-xl font-bold text-gray-800">Notifications</h2>
                </div>
                <div className="space-y-4">
                  {[
                    {
                      key: 'emailNotifications',
                      label: 'Email Notifications',
                      desc: 'Receive updates via email',
                    },
                    {
                      key: 'pushNotifications',
                      label: 'Push Notifications',
                      desc: 'Get push notifications on your device',
                    },
                    {
                      key: 'weeklyReport',
                      label: 'Weekly Report',
                      desc: 'Receive weekly performance reports',
                    },
                  ].map((notif) => (
                    <div key={notif.key} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-800">{notif.label}</p>
                        <p className="text-sm text-gray-600">{notif.desc}</p>
                      </div>
                      <button
                        onClick={() =>
                          setNotifications((prev) => ({
                            ...prev,
                            [notif.key]: !prev[notif.key as keyof typeof notifications],
                          }))
                        }
                        className={`relative inline-flex h-8 w-14 items-center rounded-full ${
                          notifications[notif.key as keyof typeof notifications] ? 'bg-blue-600' : 'bg-gray-300'
                        }`}
                      >
                        <span
                          className={`inline-block h-6 w-6 transform rounded-full bg-white transition ${
                            notifications[notif.key as keyof typeof notifications]
                              ? 'translate-x-7'
                              : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Danger Zone */}
              <div className="card border-red-200 bg-red-50">
                <h2 className="text-xl font-bold text-red-900 mb-4">Danger Zone</h2>
                <button className="w-full px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium">
                  Delete Account
                </button>
                <p className="text-sm text-red-800 mt-3">
                  This action cannot be undone. All your data will be permanently deleted.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default SettingsPage;
