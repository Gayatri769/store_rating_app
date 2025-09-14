import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, Store, Star, BarChart3 } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/admin/dashboard');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      name: 'Total Users',
      value: stats?.totalUsers || 0,
      icon: <Users className="h-8 w-8 text-blue-600" />,
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-700',
      description: 'Registered users in the system',
    },
    {
      name: 'Total Stores',
      value: stats?.totalStores || 0,
      icon: <Store className="h-8 w-8 text-green-600" />,
      bg: 'bg-green-50',
      border: 'border-green-200',
      text: 'text-green-700',
      description: 'Stores registered on the platform',
    },
    {
      name: 'Total Ratings',
      value: stats?.totalRatings || 0,
      icon: <Star className="h-8 w-8 text-yellow-500" />,
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      text: 'text-yellow-700',
      description: 'Ratings submitted by users',
    },
  ];

  if (loading) {
    return <LoadingSpinner className="h-64" />;
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 space-y-10">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="rounded-xl bg-primary-600 p-4 shadow-lg">
          <BarChart3 className="h-8 w-8 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-500">System overview and statistics</p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {statCards.map((stat) => (
          <div
            key={stat.name}
            className={`card border ${stat.border} ${stat.bg} flex flex-col items-center text-center`}
          >
            <div className="mb-3">{stat.icon}</div>
            <p className={`text-lg font-semibold mb-1 ${stat.text}`}>{stat.name}</p>
            <p className="text-3xl font-bold mb-2">{stat.value}</p>
            <p className="text-sm text-gray-500">{stat.description}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="flex flex-wrap gap-6">
          <a
            href="/admin/users"
            className="flex items-center gap-3 px-5 py-4 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 transition"
          >
            <Users className="h-6 w-6 text-blue-600" />
            <div>
              <p className="font-medium text-blue-700">Manage Users</p>
              <p className="text-xs text-gray-500">View and manage all users</p>
            </div>
          </a>
          <a
            href="/admin/stores"
            className="flex items-center gap-3 px-5 py-4 rounded-lg bg-green-50 hover:bg-green-100 border border-green-200 transition"
          >
            <Store className="h-6 w-6 text-green-600" />
            <div>
              <p className="font-medium text-green-700">Manage Stores</p>
              <p className="text-xs text-gray-500">Add and manage stores</p>
            </div>
          </a>
        </div>
      </div>

      {/* Admin Features */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Administrative Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-100 mb-3">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <p className="font-medium text-gray-900 mb-1">User Management</p>
            <p className="text-sm text-gray-600">
              Add new users, view user details, and manage user roles. You can create admin users, 
              normal users, and store owners with different permissions.
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-green-100 mb-3">
              <Store className="h-6 w-6 text-green-600" />
            </div>
            <p className="font-medium text-gray-900 mb-1">Store Management</p>
            <p className="text-sm text-gray-600">
              Add new stores to the platform and assign store owners. Manage store information 
              and view store ratings and statistics.
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-purple-100 mb-3">
              <BarChart3 className="h-6 w-6 text-purple-600" />
            </div>
            <p className="font-medium text-gray-900 mb-1">System Analytics</p>
            <p className="text-sm text-gray-600">
              Monitor system performance, view user activity, and track platform usage statistics 
              to ensure optimal system operation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;