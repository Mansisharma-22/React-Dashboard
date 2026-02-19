// src/components/ui/MetricCard.jsx
import React from 'react';
import { FiArrowUp, FiArrowDown, FiMinus } from 'react-icons/fi';

const MetricCard = ({ metric }) => {
  const getTrendIcon = () => {
    if (metric.trend === 'up') return <FiArrowUp className="text-red-500" />;
    if (metric.trend === 'down') return <FiArrowDown className="text-green-500" />;
    return <FiMinus className="text-gray-500" />;
  };

  const isWarning = metric.value > metric.threshold;

  return (
    <div className={`bg-gradient-to-br ${isWarning ? 'from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-900/10' : 'from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900'} rounded-xl p-5`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-600 dark:text-gray-300 text-sm font-medium">{metric.label}</p>
          <div className="flex items-baseline mt-1">
            <h3 className={`text-2xl font-bold ${isWarning ? 'text-red-600 dark:text-red-400' : 'text-gray-800 dark:text-white'}`}>
              {metric.value}
            </h3>
            <span className="text-gray-600 dark:text-gray-400 ml-1">{metric.unit}</span>
          </div>
        </div>
        <div className="p-2 bg-white dark:bg-gray-700 rounded-lg">
          {getTrendIcon()}
        </div>
      </div>
      
      <div className="mt-4">
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div 
            className={`h-2 rounded-full ${isWarning ? 'bg-red-500' : 'bg-indigo-500'}`} 
            style={{ width: `${metric.value}%` }}
          ></div>
        </div>
        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
          <span>0%</span>
          <span>{metric.threshold}% threshold</span>
          <span>100%</span>
        </div>
      </div>
    </div>
  );
};

export default MetricCard;