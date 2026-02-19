// src/components/layout/Sidebar.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FiHome, FiBarChart2, FiUsers, FiSettings, FiLogOut } from 'react-icons/fi';

const sidebarVariants = {
  hidden: { x: -300 },
  visible: { x: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } }
};

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { currentUser, logout } = useAuth();
  const location = useLocation();
  
  const menuItems = [
    { name: 'Dashboard', icon: <FiHome />, path: currentUser?.role === 'admin' ? '/admin' : '/user' },
    { name: 'Analytics', icon: <FiBarChart2 />, path: currentUser?.role === 'admin' ? '/admin/analytics' : '/user/analytics' },
    ...(currentUser?.role === 'admin' ? [
      { name: 'User Management', icon: <FiUsers />, path: '/admin/users' }
    ] : []),
    { name: 'Settings', icon: <FiSettings />, path: '/settings' }
  ];

  return (
    <motion.aside
      variants={sidebarVariants}
      initial="hidden"
      animate={isOpen ? "visible" : "hidden"}
      className="fixed inset-y-0 left-0 z-30 w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col"
    >
      <div className="p-6">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">Zendro</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1 capitalize">
          {currentUser?.role} panel
        </p>
      </div>
      
      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.name}>
              <Link
                to={item.path}
                onClick={toggleSidebar}
                className={`flex items-center px-4 py-3 rounded-lg transition-colors ${
                  location.pathname === item.path
                    ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <span className="mr-3">{item.icon}</span>
                <span>{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-gray-200 dark:border-gray-800">
        <button
          onClick={logout}
          className="w-full flex items-center justify-center px-4 py-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
        >
          <FiLogOut className="mr-2" />
          <span>Logout</span>
        </button>
      </div>
    </motion.aside>
  );
};

export default Sidebar;