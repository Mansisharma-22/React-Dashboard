// src/protected/user/UserDashboard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FiBarChart2, FiClock, FiCheckCircle, FiAlertTriangle } from 'react-icons/fi';
import StatCard from '../../components/ui/StatCard';
import Card from '../../components/ui/Card';
import LineChart from '../../components/charts/LineChart';

const UserDashboard = () => {
  const stats = [
    { 
      title: 'Projects', 
      value: '12', 
      icon: <FiBarChart2 className="text-indigo-600" size={24} />,
      change: '5.2',
      isPositive: true
    },
    { 
      title: 'Tasks Completed', 
      value: '87', 
      icon: <FiCheckCircle className="text-green-600" size={24} />,
      change: '15.3',
      isPositive: true
    },
    { 
      title: 'Hours Worked', 
      value: '124', 
      icon: <FiClock className="text-purple-600" size={24} />,
      change: '8.7',
      isPositive: true
    },
    { 
      title: 'Pending Tasks', 
      value: '5', 
      icon: <FiAlertTriangle className="text-amber-600" size={24} />,
      change: '2.1',
      isPositive: false
    }
  ];

  return (
    <div className="p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">User Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Welcome back! Here's your productivity overview.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <StatCard 
              key={index}
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              change={stat.change}
              isPositive={stat.isPositive}
            />
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 gap-6 mb-8">
          <Card className="p-0">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Productivity Trend</h3>
            </div>
            <div className="p-4">
              <LineChart />
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="text-center p-6">
            <div className="mx-auto bg-indigo-100 dark:bg-indigo-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <FiBarChart2 className="text-indigo-600 dark:text-indigo-400" size={24} />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">View Analytics</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
              See detailed reports of your activity
            </p>
            <button className="text-sm bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 py-2 px-4 rounded-lg hover:bg-indigo-200 dark:hover:bg-indigo-800 transition-colors">
              Go to Analytics
            </button>
          </Card>
          
          <Card className="text-center p-6">
            <div className="mx-auto bg-green-100 dark:bg-green-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <FiCheckCircle className="text-green-600 dark:text-green-400" size={24} />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">Complete Tasks</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
              Manage and complete your pending tasks
            </p>
            <button className="text-sm bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 py-2 px-4 rounded-lg hover:bg-green-200 dark:hover:bg-green-800 transition-colors">
              View Tasks
            </button>
          </Card>
          
          <Card className="text-center p-6">
            <div className="mx-auto bg-amber-100 dark:bg-amber-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <FiClock className="text-amber-600 dark:text-amber-400" size={24} />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">Track Time</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
              Start tracking your work hours
            </p>
            <button className="text-sm bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 py-2 px-4 rounded-lg hover:bg-amber-200 dark:hover:bg-amber-800 transition-colors">
              Start Timer
            </button>
          </Card>
        </div>
      </motion.div>
    </div>
  );
};

export default UserDashboard;