import React, { useEffect, useState } from 'react';
import { rewardsAPI } from '../utils/api';

const RewardsPanel: React.FC = () => {
  const [rewards, setRewards] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await rewardsAPI.get();
      setRewards(res.data.rewards);
    } catch (err) {
      console.error('Failed to load rewards', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <div className="card">Loading rewards...</div>;

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-gray-800">Rewards</h3>
        <div className="text-sm text-gray-600">Level {rewards?.level || 1}</div>
      </div>
      <div className="mt-3">
        <p className="text-sm text-gray-600">Points: <span className="font-semibold text-gray-800">{rewards?.points || 0}</span></p>
        <div className="mt-3 flex flex-wrap gap-2">
          {(rewards?.badges || []).slice(0, 6).map((b: any) => (
            <div key={b.id} className="px-3 py-1 bg-gray-100 rounded-full text-xs">{b.icon} {b.name}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RewardsPanel;
