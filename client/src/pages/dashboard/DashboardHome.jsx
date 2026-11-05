import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiUsers, FiMapPin, FiCalendar, FiCheckCircle, FiClock, FiXCircle, FiEye } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { analyticsAPI, heritageAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { formatDate, getHeritagePlaceholderImage, getAvatarUrl } from '../../utils/helpers';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend);

const chartOptions = {
  responsive: true,
  plugins: { legend: { display: false } },
  scales: { x: { grid: { display: false } }, y: { grid: { color: '#fdf9e3' } } },
};

const StatCard = ({ icon, label, value, color, change }) => (
  <motion.div whileHover={{ y: -3 }} className="glass-card p-5">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm text-gray-500 mb-1">{label}</p>
        <p className="font-display font-bold text-2xl text-charcoal">{value}</p>
        {change !== undefined && (
          <p className={`text-xs mt-1 font-medium ${change >= 0 ? 'text-green-600' : 'text-red-500'}`}>
            {change >= 0 ? '↑' : '↓'} {Math.abs(change)}% this month
          </p>
        )}
      </div>
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>{icon}</div>
    </div>
  </motion.div>
);

const DashboardHome = () => {
  const { user, isAdmin, isResearcher } = useAuth();
  const [stats, setStats] = useState({});
  const [analyticsData, setAnalyticsData] = useState(null);
  const [mySubmissions, setMySubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes] = await Promise.allSettled([analyticsAPI.getStats()]);
        if (statsRes.status === 'fulfilled') setStats(statsRes.value.data.data || {});

        if (isAdmin) {
          const dashRes = await analyticsAPI.getDashboard();
          setAnalyticsData(dashRes.data.data);
        } else if (isResearcher) {
          const [myRes, rAnalyticsRes] = await Promise.allSettled([
            heritageAPI.getMySubmissions(),
            analyticsAPI.getResearcher(),
          ]);
          if (myRes.status === 'fulfilled') setMySubmissions(myRes.value.data.data || []);
          if (rAnalyticsRes.status === 'fulfilled') setAnalyticsData(rAnalyticsRes.value.data.data);
        } else {
          const myRes = await heritageAPI.getAll({ limit: 4, sort: '-createdAt' });
          setMySubmissions(myRes.data.data || []);
        }
      } catch {} finally { setLoading(false); }
    };
    fetchData();
  }, [isAdmin, isResearcher]);

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

  const heritageChartData = {
    labels: months,
    datasets: [{
      label: 'Heritage Submissions',
      data: analyticsData?.heritageGrowth?.slice(-6).map(d => d.count) || [12, 19, 15, 25, 22, 30],
      backgroundColor: '#F0DC82',
      borderColor: '#5C4033',
      borderWidth: 2,
      borderRadius: 8,
    }],
  };

  const approvalChartData = {
    labels: ['Approved', 'Pending', 'Rejected'],
    datasets: [{
      data: [
        analyticsData?.approvalStats?.find(a => a._id === 'approved')?.count || stats.approvedHeritage || 45,
        analyticsData?.approvalStats?.find(a => a._id === 'pending')?.count || stats.pendingHeritage || 12,
        analyticsData?.approvalStats?.find(a => a._id === 'rejected')?.count || 5,
      ],
      backgroundColor: ['#22c55e', '#eab308', '#ef4444'],
      borderWidth: 0,
    }],
  };

  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning';
    if (h < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Welcome banner */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-buff-gradient rounded-2xl p-6 flex items-center justify-between overflow-hidden relative"
        >
          <div className="absolute inset-0 pattern-overlay opacity-30" />
          <div className="relative z-10">
            <p className="text-accent-600 text-sm mb-1">{getGreeting()},</p>
            <h1 className="font-display font-bold text-2xl text-accent-700">{user?.name} 👋</h1>
            <p className="text-accent-600 text-sm mt-1 capitalize">{user?.role} — Member since {formatDate(user?.createdAt)}</p>
          </div>
          <div className="relative z-10 text-5xl opacity-80">🏛️</div>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={<FiMapPin size={20} className="text-accent-600" />} label="Heritage Sites" value={stats.approvedHeritage || 0} color="bg-primary-100" change={8} />
          <StatCard icon={<FiUsers size={20} className="text-blue-600" />} label="Total Users" value={stats.totalUsers || 0} color="bg-blue-50" change={12} />
          <StatCard icon={<FiCalendar size={20} className="text-orange-600" />} label="Festivals" value={stats.totalFestivals || 0} color="bg-orange-50" change={5} />
          <StatCard icon={<FiTrendingUp size={20} className="text-green-600" />} label="Museums" value={stats.totalMuseums || 0} color="bg-green-50" change={3} />
        </div>

        {/* Charts + Submissions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Bar chart */}
          <div className="lg:col-span-2 glass-card p-5">
            <h2 className="font-display font-semibold text-accent-700 mb-4">
              {isAdmin ? 'Heritage Submissions Growth' : 'Platform Heritage Growth'}
            </h2>
            <Bar data={heritageChartData} options={chartOptions} height={120} />
          </div>

          {/* Doughnut */}
          <div className="glass-card p-5">
            <h2 className="font-display font-semibold text-accent-700 mb-4">Approval Status</h2>
            <div className="flex justify-center">
              <div style={{ width: '180px', height: '180px' }}>
                <Doughnut data={approvalChartData} options={{ responsive: true, plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } } } }} />
              </div>
            </div>
          </div>
        </div>

        {/* Recent Heritage / Submissions */}
        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-semibold text-accent-700">
              {isAdmin ? 'Pending Approvals' : 'Recent Heritage Sites'}
            </h2>
            <Link to={isAdmin ? '/dashboard/approvals' : '/heritage'} className="text-sm text-accent-500 hover:text-accent-700 font-medium">
              View all →
            </Link>
          </div>

          <div className="space-y-3">
            {(analyticsData?.recentSubmissions || mySubmissions || []).slice(0, 5).map((item, i) => (
              <motion.div key={item._id || i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-primary-50 transition-colors">
                <img src={item.images?.[0]?.url || getHeritagePlaceholderImage(i)} alt={item.name} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm text-charcoal truncate">{item.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{item.location?.state} · {formatDate(item.createdAt)}</p>
                </div>
                <span className={`badge text-xs capitalize ${item.approvalStatus === 'approved' ? 'badge-green' : item.approvalStatus === 'rejected' ? 'badge-red' : 'badge-yellow'}`}>
                  {item.approvalStatus || 'pending'}
                </span>
              </motion.div>
            ))}

            {(analyticsData?.recentSubmissions || mySubmissions || []).length === 0 && (
              <p className="text-center text-gray-400 text-sm py-6">
                {isResearcher ? 'No submissions yet. Start uploading!' : 'No data available'}
              </p>
            )}
          </div>
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Browse Heritage', path: '/heritage', icon: '🏛️', color: 'bg-primary-100 hover:bg-primary-200' },
            { label: 'Explore Map', path: '/map', icon: '🗺️', color: 'bg-blue-50 hover:bg-blue-100' },
            { label: 'Festivals', path: '/festivals', icon: '🎉', color: 'bg-orange-50 hover:bg-orange-100' },
            ...(isAdmin || isResearcher ? [{ label: 'Upload Heritage', path: '/dashboard/upload', icon: '📤', color: 'bg-green-50 hover:bg-green-100' }]
              : [{ label: 'Digital Archives', path: '/archives', icon: '📚', color: 'bg-green-50 hover:bg-green-100' }]),
          ].map(action => (
            <Link key={action.path} to={action.path} className={`${action.color} rounded-2xl p-4 text-center transition-colors`}>
              <div className="text-3xl mb-2">{action.icon}</div>
              <p className="text-sm font-medium text-charcoal">{action.label}</p>
            </Link>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardHome;
