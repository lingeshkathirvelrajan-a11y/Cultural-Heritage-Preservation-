import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiHome, FiGrid, FiUser, FiMap, FiCamera, FiBook, FiUpload,
  FiSettings, FiUsers, FiCheckSquare, FiBarChart2, FiTag,
  FiMenu, FiX, FiLogOut, FiChevronRight, FiCalendar, FiBell,
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { getAvatarUrl } from '../../utils/helpers';
import NotificationBell from '../common/NotificationBell';

const getNavItems = (role) => {
  const base = [
    { label: 'Overview', path: '/dashboard', icon: <FiGrid size={18} />, exact: true },
    { label: 'Browse Heritage', path: '/heritage', icon: <FiHome size={18} /> },
    { label: 'Museums', path: '/museums', icon: <FiCamera size={18} /> },
    { label: 'Festivals', path: '/festivals', icon: <FiCalendar size={18} /> },
    { label: 'Map', path: '/map', icon: <FiMap size={18} /> },
    { label: 'Archives', path: '/archives', icon: <FiBook size={18} /> },
    { label: 'Bookmarks', path: '/dashboard/bookmarks', icon: <FiTag size={18} /> },
    { label: 'Profile', path: '/profile', icon: <FiUser size={18} /> },
  ];

  const researcherExtra = [
    { label: 'My Submissions', path: '/dashboard/submissions', icon: <FiUpload size={18} /> },
    { label: 'Upload Heritage', path: '/dashboard/upload', icon: <FiUpload size={18} /> },
    { label: 'Analytics', path: '/dashboard/analytics', icon: <FiBarChart2 size={18} /> },
  ];

  const adminExtra = [
    { label: 'Manage Users', path: '/dashboard/users', icon: <FiUsers size={18} /> },
    { label: 'Approvals', path: '/dashboard/approvals', icon: <FiCheckSquare size={18} /> },
    { label: 'Categories', path: '/dashboard/categories', icon: <FiTag size={18} /> },
    { label: 'Analytics', path: '/dashboard/analytics', icon: <FiBarChart2 size={18} /> },
    { label: 'Settings', path: '/dashboard/settings', icon: <FiSettings size={18} /> },
  ];

  if (role === 'admin') return [...base, ...researcherExtra.slice(1), ...adminExtra];
  if (role === 'researcher') return [...base, ...researcherExtra];
  return base;
};

const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const navItems = getNavItems(user?.role);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Brand */}
      <div className="p-5 border-b border-primary-100">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-buff-gradient rounded-xl flex items-center justify-center">
            <span className="text-accent-700 font-bold text-lg">🏛</span>
          </div>
          <div>
            <p className="font-display font-bold text-accent-700 text-sm leading-tight">Cultural Heritage</p>
            <p className="text-xs text-gray-500 leading-tight">Dashboard</p>
          </div>
        </Link>
      </div>

      {/* User info */}
      <div className="p-4 border-b border-primary-100">
        <div className="flex items-center gap-3">
          <img
            src={getAvatarUrl(user?.avatar, user?.name)}
            alt={user?.name}
            className="w-10 h-10 rounded-full object-cover border-2 border-primary-300"
          />
          <div className="min-w-0">
            <p className="font-semibold text-charcoal text-sm truncate">{user?.name}</p>
            <span className={`text-xs capitalize px-2 py-0.5 rounded-full font-medium ${
              user?.role === 'admin' ? 'bg-accent-100 text-accent-700'
              : user?.role === 'researcher' ? 'bg-blue-100 text-blue-700'
              : 'bg-green-100 text-green-700'
            }`}>
              {user?.role}
            </span>
          </div>
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-0.5" aria-label="Dashboard navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.exact}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? 'bg-primary-100 text-accent-700'
                  : 'text-gray-600 hover:bg-primary-50 hover:text-accent-600'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className={isActive ? 'text-accent-600' : 'text-gray-400 group-hover:text-accent-500'}>
                  {item.icon}
                </span>
                {item.label}
                {isActive && (
                  <FiChevronRight size={14} className="ml-auto text-accent-500" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-primary-100">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
        >
          <FiLogOut size={18} />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-cream-300 overflow-hidden">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-primary-100 flex-shrink-0 shadow-sm">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-40 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 30 }}
              className="fixed left-0 top-0 bottom-0 w-72 bg-white z-50 shadow-2xl lg:hidden"
            >
              <button
                onClick={() => setSidebarOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-gray-100"
                aria-label="Close sidebar"
              >
                <FiX size={20} className="text-gray-500" />
              </button>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main content area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-14 bg-white border-b border-primary-100 flex items-center px-4 gap-3 flex-shrink-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-xl hover:bg-primary-100"
            aria-label="Open sidebar"
          >
            <FiMenu size={20} className="text-accent-600" />
          </button>
          <div className="flex-1" />
          <NotificationBell />
          <Link to="/profile">
            <img
              src={getAvatarUrl(user?.avatar, user?.name)}
              alt={user?.name}
              className="w-8 h-8 rounded-full object-cover border-2 border-primary-300"
            />
          </Link>
        </header>

        {/* Page content */}
        <motion.main
          className="flex-1 overflow-y-auto"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.main>
      </div>
    </div>
  );
};

export default DashboardLayout;
