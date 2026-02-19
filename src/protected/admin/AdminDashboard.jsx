// src/protected/admin/AdminDashboard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiBarChart2, FiShoppingBag, FiDollarSign } from 'react-icons/fi';
import StatCard from '../../components/ui/StatCard';
import Card from '../../components/ui/Card';
import BarChart from '../../components/charts/BarChart';
import DoughnutChart from '../../components/charts/DoughnutChart';
import { performanceMetrics } from '../../utils/mockData';
import GeoMap from '../../components/charts/GeoMap';
import MetricCard from '../../components/ui/MetricCard';
import UserTable from '../../components/tables/UserTable';
import ActivityTimeline from '../../components/ui/ActivityTimeline';


const AdminDashboard = () => {
  const stats = [
    { 
      title: 'Total Users', 
      value: '12,345', 
      icon: <FiUsers className="text-indigo-600" size={24} />,
      change: '12.5',
      isPositive: true
    },
    { 
      title: 'Revenue', 
      value: '$45,231', 
      icon: <FiDollarSign className="text-green-600" size={24} />,
      change: '8.2',
      isPositive: true
    },
    { 
      title: 'Orders', 
      value: '1,234', 
      icon: <FiShoppingBag className="text-purple-600" size={24} />,
      change: '3.7',
      isPositive: true
    },
    { 
      title: 'Conversion Rate', 
      value: '4.8%', 
      icon: <FiBarChart2 className="text-amber-600" size={24} />,
      change: '1.2',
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
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Admin Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Monitor system performance, user activity, and global metrics.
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

        {/* Performance Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {performanceMetrics.map(metric => (
            <MetricCard key={metric.id} metric={metric} />
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card className="p-0">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Revenue Overview</h3>
            </div>
            <div className="p-4">
              <BarChart />
            </div>
          </Card>
          
          <GeoMap />
        </div>

        {/* Data Tables & Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <UserTable />
          <ActivityTimeline />
        </div>
      </motion.div>
    </div>
  );
};

export default AdminDashboard;