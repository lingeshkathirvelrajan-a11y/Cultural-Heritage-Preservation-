import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import LoadingSpinner from './components/common/LoadingSpinner';

// Eager load critical pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';

// Lazy load other pages
const Heritage = lazy(() => import('./pages/Heritage'));
const HeritageDetail = lazy(() => import('./pages/HeritageDetail'));
const Museums = lazy(() => import('./pages/Museums'));
const MuseumDetail = lazy(() => import('./pages/MuseumDetail'));
const Festivals = lazy(() => import('./pages/Festivals'));
const Gallery = lazy(() => import('./pages/Gallery'));
const MapPage = lazy(() => import('./pages/MapPage'));
const Archives = lazy(() => import('./pages/Archives'));
const About = lazy(() => import('./pages/About'));
const Profile = lazy(() => import('./pages/Profile'));
const VirtualTour = lazy(() => import('./pages/VirtualTour'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));

// Dashboard pages
const DashboardHome = lazy(() => import('./pages/dashboard/DashboardHome'));
const AdminUsers = lazy(() => import('./pages/dashboard/AdminUsers'));
const AdminApprovals = lazy(() => import('./pages/dashboard/AdminApprovals'));
const UploadHeritage = lazy(() => import('./pages/dashboard/UploadHeritage'));
const MySubmissions = lazy(() => import('./pages/dashboard/MySubmissions'));
const Bookmarks = lazy(() => import('./pages/dashboard/Bookmarks'));
const Analytics = lazy(() => import('./pages/dashboard/Analytics'));
const Categories = lazy(() => import('./pages/dashboard/Categories'));
const Settings = lazy(() => import('./pages/dashboard/Settings'));

// Protected Route component
const ProtectedRoute = ({ children, roles }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) return <LoadingSpinner fullPage text="Loading..." />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user?.role)) return <Navigate to="/dashboard" replace />;

  return children;
};

// Public only route (redirect to dashboard if logged in)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <LoadingSpinner fullPage />;
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;
  return children;
};

const SuspenseWrapper = ({ children }) => (
  <Suspense fallback={<LoadingSpinner fullPage text="Loading page..." />}>
    {children}
  </Suspense>
);

const AppRoutes = () => (
  <AnimatePresence mode="wait">
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Home />} />
      <Route path="/heritage" element={<SuspenseWrapper><Heritage /></SuspenseWrapper>} />
      <Route path="/heritage/:id" element={<SuspenseWrapper><HeritageDetail /></SuspenseWrapper>} />
      <Route path="/museums" element={<SuspenseWrapper><Museums /></SuspenseWrapper>} />
      <Route path="/museums/:id" element={<SuspenseWrapper><MuseumDetail /></SuspenseWrapper>} />
      <Route path="/festivals" element={<SuspenseWrapper><Festivals /></SuspenseWrapper>} />
      <Route path="/gallery" element={<SuspenseWrapper><Gallery /></SuspenseWrapper>} />
      <Route path="/map" element={<SuspenseWrapper><MapPage /></SuspenseWrapper>} />
      <Route path="/archives" element={<SuspenseWrapper><Archives /></SuspenseWrapper>} />
      <Route path="/about" element={<SuspenseWrapper><About /></SuspenseWrapper>} />
      <Route path="/virtual-tour" element={<SuspenseWrapper><VirtualTour /></SuspenseWrapper>} />
      <Route path="/privacy" element={<SuspenseWrapper><Privacy /></SuspenseWrapper>} />
      <Route path="/terms" element={<SuspenseWrapper><Terms /></SuspenseWrapper>} />

      {/* Auth routes */}
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />

      {/* Protected routes */}
      <Route path="/profile" element={<ProtectedRoute><SuspenseWrapper><Profile /></SuspenseWrapper></ProtectedRoute>} />

      {/* Dashboard */}
      <Route path="/dashboard" element={<ProtectedRoute><SuspenseWrapper><DashboardHome /></SuspenseWrapper></ProtectedRoute>} />
      <Route path="/dashboard/bookmarks" element={<ProtectedRoute><SuspenseWrapper><Bookmarks /></SuspenseWrapper></ProtectedRoute>} />
      <Route path="/dashboard/upload" element={<ProtectedRoute roles={['researcher', 'admin']}><SuspenseWrapper><UploadHeritage /></SuspenseWrapper></ProtectedRoute>} />
      <Route path="/dashboard/submissions" element={<ProtectedRoute roles={['researcher', 'admin']}><SuspenseWrapper><MySubmissions /></SuspenseWrapper></ProtectedRoute>} />
      <Route path="/dashboard/analytics" element={<ProtectedRoute roles={['researcher', 'admin']}><SuspenseWrapper><Analytics /></SuspenseWrapper></ProtectedRoute>} />
      <Route path="/dashboard/users" element={<ProtectedRoute roles={['admin']}><SuspenseWrapper><AdminUsers /></SuspenseWrapper></ProtectedRoute>} />
      <Route path="/dashboard/approvals" element={<ProtectedRoute roles={['admin']}><SuspenseWrapper><AdminApprovals /></SuspenseWrapper></ProtectedRoute>} />
      <Route path="/dashboard/categories" element={<ProtectedRoute roles={['admin']}><SuspenseWrapper><Categories /></SuspenseWrapper></ProtectedRoute>} />
      <Route path="/dashboard/settings" element={<ProtectedRoute roles={['admin']}><SuspenseWrapper><Settings /></SuspenseWrapper></ProtectedRoute>} />

      {/* Fallback redirects */}
      <Route path="/research" element={<Navigate to="/archives" replace />} />
      <Route path="/contact" element={<Navigate to="/about" replace />} />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </AnimatePresence>
);

function App() {
  return (
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <AppRoutes />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                background: '#FFF8E7',
                color: '#333333',
                border: '1px solid #F0DC82',
                borderRadius: '12px',
                fontSize: '14px',
                fontFamily: 'Inter, sans-serif',
              },
              success: { iconTheme: { primary: '#22c55e', secondary: '#fff' } },
              error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
            }}
          />
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
