import React, { lazy, Suspense } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { SocketProvider } from './context/SocketContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import RouteSeo from './components/RouteSeo';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Analytics } from '@vercel/analytics/react';

import NewHome from './pages/NewHome';

// Lazy load page components
const Home = lazy(() => import('./pages/Home'));
const OldHome = lazy(() => import('./pages/OldHome'));
const NewHomeStatic = lazy(() => import('./pages/NewHomeStatic'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const CreatorDashboard = lazy(() => import('./pages/CreatorDashboard'));
const BrandDashboard = lazy(() => import('./pages/BrandDashboard'));
const CampaignListing = lazy(() => import('./pages/CampaignListing'));
const CampaignDetail = lazy(() => import('./pages/CampaignDetail'));
const CreatorListing = lazy(() => import('./pages/CreatorListing'));
const CreatorProfile = lazy(() => import('./pages/CreatorProfile'));
const BrandListing = lazy(() => import('./pages/BrandListing'));
const BrandProfile = lazy(() => import('./pages/BrandProfile'));
const Notifications = lazy(() => import('./pages/Notifications'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const InstagramOauth = lazy(() => import('./pages/InstagramOauth'));
const AadhaarVerification = lazy(() => import('./pages/AadhaarVerification'));
const Terms = lazy(() => import('./pages/Terms'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const RefundPolicy = lazy(() => import('./pages/RefundPolicy'));
const CreatorGuidelines = lazy(() => import('./pages/CreatorGuidelines'));
const BrandHandbook = lazy(() => import('./pages/BrandHandbook'));
const ForCreators = lazy(() => import('./pages/ForCreators'));
const ForBrands = lazy(() => import('./pages/ForBrands'));


const PageLoader = () => (
  <div className="flex flex-col items-center justify-center min-h-[70vh] w-full px-4">
    <div className="relative w-14 h-14">
      {/* Outer spinning ring - faster 0.6s rotation */}
      <div className="absolute inset-0 border-4 border-solid border-primary border-t-transparent rounded-full animate-[spin_0.6s_linear_infinite]"></div>
      {/* Inner pulsing blur circle */}
      <div className="absolute inset-2 bg-gradient-to-tr from-primary/10 to-secondary/10 rounded-full animate-pulse blur-sm"></div>
      {/* Center pinging core */}
      <div className="absolute inset-4 bg-surface rounded-full flex items-center justify-center shadow-inner">
        <div className="w-2.5 h-2.5 bg-primary rounded-full animate-ping"></div>
      </div>
    </div>
    <span className="mt-4 font-display text-xs font-bold tracking-[0.2em] uppercase text-on-surface-variant animate-pulse text-center">
      Loading...
    </span>
  </div>
);

const ProtectedRoute = ({ children, role }) => {
  const { user, loading } = useAuth();

  if (loading) return <PageLoader />;
  if (!user) return <Navigate to="/login" replace />;

  if (role) {
    if (role === 'admin') {
      const adminRoles = ['superadmin', 'admin', 'moderator', 'support'];
      if (!adminRoles.includes(user.role)) return <Navigate to="/" replace />;
    } else if (user.role !== role) {
      return <Navigate to="/" replace />;
    }
  }

  return children;
};

const GuestRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const hasToken = typeof window !== 'undefined' && Boolean(localStorage.getItem('token'));
  const justRegistered = typeof window !== 'undefined' && sessionStorage.getItem('justRegistered') === 'true';

  React.useEffect(() => {
    if (user && justRegistered) {
      sessionStorage.removeItem('justRegistered');
    }
  }, [user, justRegistered]);

  // If there's no token, they are 100% a guest — do not show loading screen
  if (loading && hasToken) {
    return <PageLoader />;
  }

  if (user) {
    const adminRoles = ['superadmin', 'admin', 'moderator', 'support'];
    if (adminRoles.includes(user.role)) return <Navigate to="/admin-dashboard" replace />;
    if (justRegistered) {
      return <Navigate to="/aadhaar-verification" replace />;
    }
    return <Navigate to={user.role === 'creator' ? '/creator-dashboard' : '/brand-dashboard'} replace />;
  }

  return children;
};

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000, // Keep data fresh for 1 minute without refetching
      refetchOnWindowFocus: false, // Don't trigger request storm on tab focus
      retry: 1 // Automatically retry failed queries once
    }
  }
});

class RouteErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    const msg = error?.message || '';
    const isChunkError =
      error?.name === 'ChunkLoadError' ||
      msg.includes('Failed to fetch dynamically imported module') ||
      msg.includes('Importing a module script failed');
    if (isChunkError && typeof window !== 'undefined') {
      const reloaded = sessionStorage.getItem('chunkReloaded');
      if (!reloaded) {
        sessionStorage.setItem('chunkReloaded', '1');
        window.location.reload();
      }
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center">
          <h2 className="font-display text-2xl font-extrabold text-[#1C1917] mb-2">
            Something went wrong loading this page.
          </h2>
          <p className="text-sm text-stone-500 mb-6 max-w-md">
            A new update may have been deployed or your connection dropped briefly.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-6 py-2.5 rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-black uppercase tracking-wider transition-colors cursor-pointer"
          >
            Refresh Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const App = () => {
  // Wake up Render free tier backend on initial load
  React.useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/health`)
      .catch(() => { }); // Fire and forget
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ThemeProvider>
          <SocketProvider>
            <Router>
              <RouteSeo />
              <ScrollToTop />
              <div className="min-h-screen flex flex-col">
                <Navbar />
                <main className="grow relative min-h-[85vh]">
                  <RouteErrorBoundary>
                    <Suspense fallback={<PageLoader />}>
                      <Routes>
                          <Route path="/" element={<NewHome />} />
                          <Route
                            path="/login"
                            element={
                              <GuestRoute>
                                <Login />
                              </GuestRoute>
                            }
                          />
                          <Route
                            path="/register"
                            element={
                              <GuestRoute>
                                <Register />
                              </GuestRoute>
                            }
                          />

                          <Route path="/campaigns" element={<CampaignListing />} />
                          <Route path="/campaigns/:id" element={<CampaignDetail />} />
                          <Route path="/creators" element={<CreatorListing />} />
                          <Route path="/creators/:id" element={<CreatorProfile />} />
                          <Route path="/brands" element={<BrandListing />} />
                          <Route path="/brands/:id" element={<BrandProfile />} />

                          <Route
                            path="/notifications"
                            element={
                              <ProtectedRoute>
                                <Notifications />
                              </ProtectedRoute>
                            }
                          />

                          <Route
                            path="/creator-dashboard"
                            element={
                              <ProtectedRoute role="creator">
                                <CreatorDashboard />
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/brand-dashboard"
                            element={
                              <ProtectedRoute role="brand">
                                <BrandDashboard />
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/admin-dashboard"
                            element={
                              <ProtectedRoute role="admin">
                                <AdminDashboard />
                              </ProtectedRoute>
                            }
                          />

                          <Route
                            path="/aadhaar-verification"
                            element={
                              <ProtectedRoute>
                                <AadhaarVerification />
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/kyc-onboarding"
                            element={
                              <ProtectedRoute>
                                <AadhaarVerification />
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/kyc-verification"
                            element={
                              <ProtectedRoute>
                                <AadhaarVerification />
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/kyc"
                            element={
                              <ProtectedRoute>
                                <AadhaarVerification />
                              </ProtectedRoute>
                            }
                          />
                          <Route path="/instagram-oauth" element={<InstagramOauth />} />
                          <Route path="/terms" element={<Terms />} />
                          <Route path="/privacy" element={<PrivacyPolicy />} />
                          <Route path="/refund-policy" element={<RefundPolicy />} />
                          <Route path="/creator-guidelines" element={<CreatorGuidelines />} />
                          <Route path="/brand-handbook" element={<BrandHandbook />} />
                          <Route path="/for-creators" element={<ForCreators />} />
                          <Route path="/for-brands" element={<ForBrands />} />

                        </Routes>
                      </Suspense>
                    </RouteErrorBoundary>
                  </main>
                    <Footer />
                  </div>
            </Router>
            <SpeedInsights />
            <Analytics />
          </SocketProvider>
        </ThemeProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
