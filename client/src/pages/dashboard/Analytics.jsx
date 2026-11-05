import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, ArcElement, Title, Tooltip, Legend,
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import { FiTrendingUp, FiEye, FiHeart, FiMapPin } from 'react-icons/fi';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { analyticsAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend);

const chartOptions = {
  responsive: true,
  plugins: { legend: { display: false } },
  scales: { x: { grid: { display: false } }, y: { grid: { color: '#fdf9e3' } } },
};

const StatCard = ({ icon, label, value, color, sub }) => (
  <motion.div whileHover={{ y: -3 }} className="glass-card p-5">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm text-gray-500 mb-1">{label}</p>
        <p className="font-display font-bold text-2xl text-charcoal">{value}</p>
        {sub && <p className="text-xs text-green-600 mt-1 font-medium">{sub}</p>}
      </div>
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>{icon}</div>
    </div>
  </motion.div>
);

const Analytics = () => {
  const { isAdmin, isResearcher } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      setLoading(true);
      try {
        if (isAdmin) {
          const res = await analyticsAPI.getDashboard();
          setData(res.data.data);
        } else if (isResearcher) {
          const res = await analyticsAPI.getResearcher();
          setData(res.data.data);
        }
      } catch {
        // Use placeholder data on error
        setData(null);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, [isAdmin, isResearcher]);

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];

  const submissionsChart = {
    labels: months,
    datasets: [{
      label: 'Submissions',
      data: data?.heritageGrowth?.slice(-8).map((d) => d.count) || [5, 12, 8, 15, 10, 22, 18, 25],
      backgroundColor: '#F0DC82',
      borderColor: '#5C4033',
      borderWidth: 2,
      borderRadius: 8,
    }],
  };

  const viewsChart = {
    labels: months,
    datasets: [{
      label: 'Views',
      data: [120, 350, 280, 490, 380, 620, 540, 710],
      fill: false,
      borderColor: '#8B6914',
      backgroundColor: '#F0DC82',
      tension: 0.4,
      pointBackgroundColor: '#8B6914',
    }],
  };

  const statusChart = {
    labels: ['Approved', 'Pending', 'Rejected'],
    datasets: [{
      data: [
        data?.approvalStats?.find((a) => a._id === 'approved')?.count || 42,
        data?.approvalStats?.find((a) => a._id === 'pending')?.count || 10,
        data?.approvalStats?.find((a) => a._id === 'rejected')?.count || 5,
      ],
      backgroundColor: ['#22c55e', '#eab308', '#ef4444'],
      borderWidth: 0,
    }],
  };

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="font-display font-bold text-2xl text-accent-700">Analytics</h1>
          <p className="text-gray-500 text-sm mt-1">
            {isAdmin ? 'Platform-wide statistics and insights' : 'Your submissions and engagement stats'}
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-28 rounded-2xl" />)}
          </div>
        ) : (
          <>
            {/* Stat cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard icon={<FiMapPin size={20} className="text-accent-600" />} label="Total Submissions" value={data?.totalSubmissions ?? 57} color="bg-primary-100" sub="↑ 12% this month" />
              <StatCard icon={<FiEye size={20} className="text-blue-600" />} label="Total Views" value={data?.totalViews ?? '3.2k'} color="bg-blue-50" sub="↑ 8% this month" />
              <StatCard icon={<FiHeart size={20} className="text-red-500" />} label="Total Likes" value={data?.totalLikes ?? 248} color="bg-red-50" sub="↑ 5% this month" />
              <StatCard icon={<FiTrendingUp size={20} className="text-green-600" />} label="Approved" value={data?.approvalStats?.find((a) => a._id === 'approved')?.count ?? 42} color="bg-green-50" sub="↑ 3% this month" />
            </div>

            {/* Charts row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Bar — submissions over time */}
              <div className="lg:col-span-2 glass-card p-5">
                <h2 className="font-display font-semibold text-accent-700 mb-4">
                  {isAdmin ? 'Platform Submissions (Monthly)' : 'Your Submissions (Monthly)'}
                </h2>
                <Bar data={submissionsChart} options={chartOptions} height={110} />
              </div>

              {/* Doughnut — approval status */}
              <div className="glass-card p-5">
                <h2 className="font-display font-semibold text-accent-700 mb-4">Approval Breakdown</h2>
                <div className="flex justify-center">
                  <div style={{ width: '180px', height: '180px' }}>
                    <Doughnut
                      data={statusChart}
                      options={{
                        responsive: true,
                        plugins: {
                          legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } },
                        },
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Line — views over time */}
            <div className="glass-card p-5">
              <h2 className="font-display font-semibold text-accent-700 mb-4">Views Over Time</h2>
              <Line
                data={viewsChart}
                options={{
                  ...chartOptions,
                  plugins: { legend: { display: false } },
                }}
                height={60}
              />
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Analytics;
