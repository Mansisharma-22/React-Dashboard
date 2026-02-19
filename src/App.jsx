// src/App.jsx
import './index.css';
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import ProtectedRoute from './components/layout/ProtectedRoute';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import Login from './public/Login';
import Register from './public/Register';
import AdminDashboard from './protected/admin/AdminDashboard';
import UserDashboard from './protected/user/UserDashboard';

const AppContent = () => {
  const { currentUser } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  if (!currentUser) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Login />} />
      </Routes>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      
      <div className="flex flex-col flex-1">
        <Header toggleSidebar={toggleSidebar} />
        
        <main className="flex-1 p-4 md:p-6 overflow-auto">
          <div className={`transition-all duration-300 ${sidebarOpen ? 'opacity-30' : 'opacity-100'}`}>
            <Routes>
              <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/analytics" element={<AdminDashboard />} />
                <Route path="/admin/users" element={<AdminDashboard />} />
              </Route>
              
              <Route element={<ProtectedRoute allowedRoles={['user']} />}>
                <Route path="/user" element={<UserDashboard />} />
                <Route path="/user/analytics" element={<UserDashboard />} />
              </Route>
              
              <Route path="/settings" element={
                <div className="p-6">
                  <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Settings</h1>
                  <p className="text-gray-600 dark:text-gray-300 mt-2">
                    Settings page for {currentUser.role}
                  </p>
                </div>
              } />
              
              <Route path="*" element={
                currentUser.role === 'admin' ? 
                  <AdminDashboard /> : 
                  <UserDashboard />
              } />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;