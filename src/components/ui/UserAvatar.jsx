// src/components/ui/UserAvatar.jsx
import React from 'react';
import { motion } from 'framer-motion';

const UserAvatar = ({ name, size = 'md' }) => {
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base'
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`${sizeClasses[size]} bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold overflow-hidden`}
    >
      {getInitials(name)}
    </motion.div>
  );
};

export default UserAvatar;