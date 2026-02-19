// src/components/ui/ActivityTimeline.jsx
import React from 'react';
import { FiUser, FiLock, FiSettings, FiCheckSquare, FiClock } from 'react-icons/fi';
import { mockActivities } from '../../utils/mockData';

const ActivityTimeline = () => {
  const getIcon = (type) => {
    switch (type) {
      case 'login': return <FiUser className="text-blue-500" />;
      case 'security': return <FiLock className="text-red-500" />;
      case 'system': return <FiSettings className="text-gray-500" />;
      case 'task': return <FiCheckSquare className="text-green-500" />;
      default: return <FiClock className="text-purple-500" />;
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Recent Activity</h3>
        <button className="text-sm text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300">
          View all
        </button>
      </div>
      
      <div className="space-y-6 relative">
        {/* Vertical line */}
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700"></div>
        
        {mockActivities.map((activity, index) => (
          <div key={activity.id} className="relative pl-12">
            <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
              {getIcon(activity.type)}
            </div>
            <div className="bg-gray-50 dark:bg-gray-700/30 p-4 rounded-lg">
              <p className="font-medium text-gray-800 dark:text-white">
                <span className="font-bold">{activity.user}</span> {activity.action}
              </p>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityTimeline;