import React, { useEffect, useState } from 'react';
import { streakAPI } from '../utils/api';

const StreakWidget: React.FC = () => {
  const [streak, setStreak] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await streakAPI.get();
      setStreak(res.data.streak);
    } catch (err) {
      console.error('Failed to load streak', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <div className="card">Loading streak...</div>;

  return (
    <div className="card">
      <h3 className="font-bold text-gray-800 mb-2">Daily Streak</h3>
      <div className="flex items-center gap-4">
        <div className="text-3xl font-bold text-orange-500">{streak?.currentStreak || 0}</div>
        <div className="text-sm text-gray-600">Longest: {streak?.longestStreak || 0}</div>
        <div className="ml-auto text-xs text-gray-500">Active days: {streak?.totalDaysActive || 0}</div>
      </div>
    </div>
  );
};

export default StreakWidget;
