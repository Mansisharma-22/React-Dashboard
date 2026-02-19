// src/utils/mockData.js

// User data for table
export const mockUsers = [
  { id: 1, name: 'Alex Johnson', email: 'alex@example.com', role: 'user', status: 'active', lastActive: '2026-01-17T14:30:00Z', avatar: 'AJ' },
  { id: 2, name: 'Maria Garcia', email: 'maria@example.com', role: 'admin', status: 'active', lastActive: '2026-01-18T09:15:00Z', avatar: 'MG' },
  { id: 3, name: 'James Wilson', email: 'james@example.com', role: 'user', status: 'inactive', lastActive: '2026-01-10T11:20:00Z', avatar: 'JW' },
  { id: 4, name: 'Sarah Chen', email: 'sarah@example.com', role: 'user', status: 'active', lastActive: '2026-01-18T16:45:00Z', avatar: 'SC' },
  { id: 5, name: 'David Kim', email: 'david@example.com', role: 'moderator', status: 'active', lastActive: '2026-01-17T20:10:00Z', avatar: 'DK' },
  { id: 6, name: 'Emma Rodriguez', email: 'emma@example.com', role: 'user', status: 'pending', lastActive: null, avatar: 'ER' },
];

// Activity timeline data
export const mockActivities = [
  { id: 1, user: 'Alex Johnson', action: 'created a new project', time: '2 hours ago', type: 'project' },
  { id: 2, user: 'System', action: 'scheduled weekly backup', time: '4 hours ago', type: 'system' },
  { id: 3, user: 'Maria Garcia', action: 'updated user permissions', time: '1 day ago', type: 'security' },
  { id: 4, user: 'James Wilson', action: 'logged in from new device', time: '2 days ago', type: 'login' },
  { id: 5, user: 'Sarah Chen', action: 'completed task "Design Homepage"', time: '3 days ago', type: 'task' },
];

// Performance metrics
export const performanceMetrics = [
  { id: 'cpu', label: 'CPU Usage', value: 68, unit: '%', trend: 'up', threshold: 80 },
  { id: 'memory', label: 'Memory Usage', value: 42, unit: '%', trend: 'down', threshold: 75 },
  { id: 'disk', label: 'Disk Space', value: 73, unit: '%', trend: 'up', threshold: 90 },
  { id: 'network', label: 'Network Latency', value: 90, unit: 'ms', trend: 'stable', threshold: 90 },
];

// Geographic data (country code -> value)
export const geoData = {
  US: 43,
  IN: 28,
  GB: 15,
  DE: 12,
  FR: 9,
  BR: 7,
  AU: 6,
  JP: 5,
  CA: 4,
  IT: 3,
};