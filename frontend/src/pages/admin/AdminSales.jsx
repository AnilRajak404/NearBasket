/**
 * AdminSales.jsx
 *
 * This page renders the dashboard overview for admin users, displaying key
 * metrics such as total sales, orders, products, and customers. It fetches
 * statistical data from the backend `/api/v1/orders/sales` endpoint and
 * visualises the sales trend using Recharts. Each metric card is clickable
 * and navigates to its respective admin section.
 */
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { DollarSign, ShoppingBag, Box, Users, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminSales = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalSales: 0,
    sales: [],
  });
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const accessToken = localStorage.getItem('accessToken');
      const res = await axios.get(
        `${import.meta.env.VITE_URL}/api/v1/orders/sales`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      if (res.data.success) {
        setStats({
          totalUsers: res.data.totalUsers || 0,
          totalProducts: res.data.totalProducts || 0,
          totalOrders: res.data.totalOrders || 0,
          totalSales: res.data.totalSales || 0,
          sales: res.data.sales || [],
        });
      }
    } catch (error) {
      console.error('Error fetching sales statistics:', error);
    } finally {
      setLoading(false);
  }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="pl-[350px] py-20 text-center text-gray-500 text-xl font-medium">
        Loading Dashboard Data...
      </div>
    );
  }

  return (
    <div className="pl-[350px] pr-8 py-20 min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Dashboard Overview</h1>
          <p className="text-gray-500 mt-1">Real-time business insights and analytics</p>
        </div>

        {/* STATS CARDS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Total Sales */}
          <div
            onClick={() => navigate('/dashboard/sales')}
            className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-lg flex items-center justify-between cursor-pointer hover:scale-[1.02] active:scale-95 transition-all duration-200"
          >
            <div className="space-y-2">
              <p className="text-emerald-100 text-sm font-semibold uppercase tracking-wider">Total Sales</p>
              <h3 className="text-3xl font-extrabold font-bold">₹{stats.totalSales.toLocaleString('en-IN')}</h3>
            </div>
            <div className="p-4 bg-white/20 rounded-xl">
              <DollarSign className="w-8 h-8" />
            </div>
          </div>

          {/* Card 2: Total Orders */}
          <div
            onClick={() => navigate('/dashboard/orders')}
            className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-6 text-white shadow-lg flex items-center justify-between cursor-pointer hover:scale-[1.02] active:scale-95 transition-all duration-200"
          >
            <div className="space-y-2">
              <p className="text-blue-100 text-sm font-semibold uppercase tracking-wider">Total Orders</p>
              <h3 className="text-3xl font-extrabold">{stats.totalOrders}</h3>
            </div>
            <div className="p-4 bg-white/20 rounded-xl">
              <ShoppingBag className="w-8 h-8" />
            </div>
          </div>

          {/* Card 3: Total Products */}
          <div
            onClick={() => navigate('/dashboard/products')}
            className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-6 text-white shadow-lg flex items-center justify-between cursor-pointer hover:scale-[1.02] active:scale-95 transition-all duration-200"
          >
            <div className="space-y-2">
              <p className="text-amber-100 text-sm font-semibold uppercase tracking-wider">Products</p>
              <h3 className="text-3xl font-extrabold">{stats.totalProducts}</h3>
            </div>
            <div className="p-4 bg-white/20 rounded-xl">
              <Box className="w-8 h-8" />
            </div>
          </div>

          {/* Card 4: Total Users */}
          <div
            onClick={() => navigate('/dashboard/users')}
            className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-6 text-white shadow-lg flex items-center justify-between cursor-pointer hover:scale-[1.02] active:scale-95 transition-all duration-200"
          >
            <div className="space-y-2">
              <p className="text-purple-100 text-sm font-semibold uppercase tracking-wider">Customers</p>
              <h3 className="text-3xl font-extrabold">{stats.totalUsers}</h3>
            </div>
            <div className="p-4 bg-white/20 rounded-xl">
              <Users className="w-8 h-8" />
            </div>
          </div>
        </div>

        {/* CHART & DETAILS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sales Trend Chart */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-150">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <TrendingUp className="text-emerald-500" /> Sales Trend (Last 30 Days)
              </h2>
            </div>
            <div className="h-[300px]">
              {stats.sales.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={stats.sales}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="date" stroke="#888888" fontSize={12} tickLine={false} />
                    <YAxis stroke="#888888" fontSize={12} tickLine={false} />
                    <Tooltip
                      formatter={(value) => [`₹${value}`, 'Sales']}
                      contentStyle={{ background: '#fff', border: '1px solid #ddd', borderRadius: '8px' }}
                    />
                    <Line type="monotone" dataKey="amount" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-gray-400 font-medium">
                  No sales data recorded in the last 30 days.
                </div>
              )}
            </div>
          </div>

          {/* Daily Sales Log Table */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-150 flex flex-col">
            <h2 className="text-lg font-bold text-gray-800 mb-6">Daily Sales Log</h2>
            <div className="flex-1 overflow-y-auto max-h-[300px] space-y-4 pr-1">
              {stats.sales.length > 0 ? (
                <div className="divide-y divide-gray-100">
                  {stats.sales.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center py-3">
                      <span className="text-sm font-medium text-gray-600">{item.date}</span>
                      <span className="text-sm font-bold text-gray-900">₹{item.amount.toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-gray-400 font-medium py-10">
                  No records found.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSales;