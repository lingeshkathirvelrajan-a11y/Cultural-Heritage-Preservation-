import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiMenu, FiX, FiUser, FiLogOut, FiGrid, FiSun, FiMoon,
  FiChevronDown, FiMap, FiBook, FiCamera,
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { getAvatarUrl } from '../../utils/helpers';
import NotificationBell from '../common/NotificationBell';

const navLinks = [
  { label: 'Heritage', path: '/heritage' },
  { label: 'Museums', path: '/museums' },
  { label: 'Festivals', path: '/festivals' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Map', path: '/map', icon: <FiMap size={14} /> },
  { label: 'Archives', path: '/archives' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/');
    setProfileOpen(false);
  };

  const getDashboardPath = () => {
    if (!user) return '/login';
    return '/dashboard';
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-lg shadow-cultural border-b border-primary-100'
          : 'bg-white/80 backdrop-blur-sm'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0" aria-label="Cultural Heritage Platform Home">
            <div className="w-9 h-9 bg-buff-gradient rounded-xl flex items-center justify-center shadow-sm">
              <span className="text-accent-700 font-bold text-lg">🏛</span>
            </div>
            <div className="hidden sm:block">
              <p className="font-display font-bold text-accent-700 text-sm leading-tight">Cultural Heritage</p>
              <p className="text-xs text-gray-500 leading-tight">Preservation Platform</p>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-primary-100 text-accent-700'
                      : 'text-charcoal hover:bg-primary-50 hover:text-accent-600'
                  }`
                }
              >
                {link.icon}
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {/* Dark mode */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl hover:bg-primary-100 transition-colors text-accent-600"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
            </button>

            {isAuthenticated ? (
              <>
                <NotificationBell />

                {/* Profile dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setProfileOpen((o) => !o)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-primary-100 transition-colors"
                    aria-expanded={profileOpen}
                    aria-haspopup="true"
                  >
                    <img
                      src={getAvatarUrl(user?.avatar, user?.name)}
                      alt={user?.name}
                      className="w-7 h-7 rounded-full object-cover border-2 border-primary-300"
                    />
                    <span className="hidden sm:block text-sm font-medium text-charcoal max-w-[100px] truncate">
                      {user?.name}
                    </span>
                    <FiChevronDown size={14} className="text-gray-400" />
                  </button>

                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.95 }}
                        className="absolute right-0 top-12 w-52 bg-white rounded-2xl shadow-cultural-xl border border-primary-100 overflow-hidden z-50"
                      >
                        <div className="px-4 py-3 bg-cream-300 border-b border-primary-100">
                          <p className="font-semibold text-accent-700 text-sm">{user?.name}</p>
                          <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
                        </div>
                        <div className="py-1">
                          <Link
                            to={getDashboardPath()}
                            onClick={() => setProfileOpen(false)}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-charcoal hover:bg-primary-50 transition-colors"
                          >
                            <FiGrid size={15} className="text-accent-500" />
                            Dashboard
                          </Link>
                          <Link
                            to="/profile"
                            onClick={() => setProfileOpen(false)}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-charcoal hover:bg-primary-50 transition-colors"
                          >
                            <FiUser size={15} className="text-accent-500" />
                            Profile
                          </Link>
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                          >
                            <FiLogOut size={15} />
                            Sign Out
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn-ghost text-sm hidden sm:flex">Sign In</Link>
                <Link to="/register" className="btn-primary text-sm py-2 px-4">Join Free</Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="lg:hidden p-2 rounded-xl hover:bg-primary-100 transition-colors"
              aria-label="Toggle mobile menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <FiX size={22} className="text-accent-600" /> : <FiMenu size={22} className="text-accent-600" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/95 backdrop-blur-lg border-t border-primary-100 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive ? 'bg-primary-100 text-accent-700' : 'text-charcoal hover:bg-primary-50'
                    }`
                  }
                >
                  {link.icon}
                  {link.label}
                </NavLink>
              ))}
              {!isAuthenticated && (
                <div className="flex gap-2 pt-2 border-t border-primary-100">
                  <Link to="/login" onClick={() => setMenuOpen(false)} className="flex-1 btn-secondary text-center text-sm py-2">Sign In</Link>
                  <Link to="/register" onClick={() => setMenuOpen(false)} className="flex-1 btn-primary text-center text-sm py-2">Join Free</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
