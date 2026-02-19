// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  // const navigate = useNavigate();

  // Simulate auth check on app load
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Simulate API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Demo credentials
        if (
          (email === 'admin@example.com' && password === 'admin123') ||
          (email === 'user@example.com' && password === 'user123')
        ) {
          const user = {
            id: Math.floor(Math.random() * 1000),
            email,
            role: email === 'admin@example.com' ? 'admin' : 'user',
            name: email === 'admin@example.com' ? 'Admin User' : 'Regular User'
          };
          
          setCurrentUser(user);
          localStorage.setItem('user', JSON.stringify(user));
          resolve(user);
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 800);
    });
  };

  const register = (name, email, password, role) => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const user = {
          id: Math.floor(Math.random() * 1000),
          name,
          email,
          role,
          createdAt: new Date().toISOString()
        };
        
        setCurrentUser(user);
        localStorage.setItem('user', JSON.stringify(user));
        resolve(user);
      }, 800);
    });
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('user');
    window.location.replace('/login');
  };

  const value = {
    currentUser,
    login,
    register,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};