import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';
import ProtectedRoute from './components/auth/ProtectedRoute';
import FullPageLoader from './components/ui/FullPageLoader';
import AnimatedNavPanel from './components/ui/AnimatedNavPanel';

// Lazy load components for better performance
const Login = lazy(() => import('./components/Login'));
const Register = lazy(() => import('./components/Register'));
const Dashboard = lazy(() => import('./components/Dashboard'));
const AdminDashboard = lazy(() => import('./components/admin/AdminDashboard'));
const AttendanceSystem = lazy(() => import('./components/AttendanceSystem'));
const Users = lazy(() => import('./components/Users'));
const Messages = lazy(() => import('./components/Messages'));
const NewsFlash = lazy(() => import('./components/NewsFlash'));
const ForgotPassword = lazy(() => import('./components/ForgotPassword'));
const Analytics = lazy(() => import('./components/Analytics'));
const Settings = lazy(() => import('./components/Settings'));
const Help = lazy(() => import('./components/Help'));
const ProfileView = lazy(() => import('./components/profile/ProfileView'));
const ProfileEdit = lazy(() => import('./components/profile/ProfileEdit'));
const ProfileSettings = lazy(() => import('./components/profile/ProfileSettings'));

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribe = null;
    
    if (auth) {
      unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
        if (firebaseUser) {
          const userData = {
            email: firebaseUser.email,
            uid: firebaseUser.uid,
            username: firebaseUser.displayName || firebaseUser.email.split('@')[0],
            type: firebaseUser.email === 'admin@system.local' ? 'admin' : 'student'
          };
          setUser(userData);
          localStorage.setItem('attendanceUser', JSON.stringify(userData));
        } else {
          setUser(null);
          localStorage.removeItem('attendanceUser');
        }
        setLoading(false);
      });
    } else {
      const savedUser = localStorage.getItem('attendanceUser');
      if (savedUser) {
        try {
          const userData = JSON.parse(savedUser);
          setUser(userData);
        } catch (err) {
          localStorage.removeItem('attendanceUser');
        }
      }
      setLoading(false);
    }

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  const handleLogin = (userData) => {
    // Firebase auth state listener will handle the user state update
  };

  const handleLogout = async () => {
    if (auth) {
      try {
        await auth.signOut();
      } catch (error) {
        console.error('Error signing out:', error);
        setUser(null);
        localStorage.removeItem('attendanceUser');
      }
    } else {
      setUser(null);
      localStorage.removeItem('attendanceUser');
    }
  };

  if (loading) {
    return <FullPageLoader text="Initializing application..." />;
  }



  // Navigation wrapper component to handle routing
  const NavigationWrapper = ({ children, user: wrapperUser, onLogout }) => {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Add AnimatedNavPanel to all protected pages */}
        {wrapperUser && <AnimatedNavPanel user={wrapperUser} onLogout={onLogout} />}
        <div className="pl-6">{children}</div>
      </div>
    );
  };

  // Layout component to wrap protected routes with AnimatedNavPanel
  const ProtectedLayout = ({ children, user }) => {
    const navigate = useNavigate();
    const handleLogout = async () => {
      try {
        if (auth) {
          await auth.signOut();
        }
      } catch (error) {
        console.error('Error signing out:', error);
      } finally {
        // Defensive: clear any persisted Firebase auth storage if sign-out failed or is stuck
        try {
          if (typeof indexedDB !== 'undefined') {
            // Firebase uses this DB to persist auth state
            indexedDB.deleteDatabase('firebaseLocalStorageDb');
          }
        } catch (e) {
          // ignore
        }
        setUser(null);
        localStorage.removeItem('attendanceUser');
        navigate('/login', { replace: true });
      }
    };

    return (
      <NavigationWrapper user={user} onLogout={handleLogout}>
        {children}
      </NavigationWrapper>
    );
  };

  return (
    <Router>
        <Suspense fallback={<FullPageLoader />}>
          <Routes>
              {/* Public Routes */}
              <Route 
                path="/login" 
                element={
                  user ? (
                    <Navigate to={user.type === 'admin' ? '/admin' : '/dashboard'} replace />
                  ) : (
                    <Login onLogin={handleLogin} />
                  )
                } 
              />
              <Route 
                path="/register" 
                element={
                  user ? (
                    <Navigate to={user.type === 'admin' ? '/admin' : '/dashboard'} replace />
                  ) : (
                    <Register />
                  )
                } 
              />
              <Route 
                path="/forgot-password" 
                element={
                  user ? (
                    <Navigate to={user.type === 'admin' ? '/admin' : '/dashboard'} replace />
                  ) : (
                    <ForgotPassword />
                  )
                } 
              />

              {/* Protected Routes */}
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute user={user}>
                    <ProtectedLayout user={user}>
                      <Dashboard user={user} />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/attendance" 
                element={
                  <ProtectedRoute user={user}>
                    <ProtectedLayout user={user}>
                      <AttendanceSystem user={user} />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/users" 
                element={
                  <ProtectedRoute user={user}>
                    <ProtectedLayout user={user}>
                      <Users user={user} />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/users/all" 
                element={
                  <ProtectedRoute user={user}>
                    <ProtectedLayout user={user}>
                      <Users user={user} initialFilter="all" />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/users/online" 
                element={
                  <ProtectedRoute user={user}>
                    <ProtectedLayout user={user}>
                      <Users user={user} initialFilter="online" />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/users/staff" 
                element={
                  <ProtectedRoute user={user}>
                    <ProtectedLayout user={user}>
                      <Users user={user} initialFilter="staff" />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/messages" 
                element={
                  <ProtectedRoute user={user}>
                    <ProtectedLayout user={user}>
                      <Messages user={user} />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/news" 
                element={
                  <ProtectedRoute user={user}>
                    <ProtectedLayout user={user}>
                      <NewsFlash user={user} />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/news/published" 
                element={
                  <ProtectedRoute user={user}>
                    <ProtectedLayout user={user}>
                      <NewsFlash user={user} initialTab="published" />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/news/pending" 
                element={
                  <ProtectedRoute user={user}>
                    <ProtectedLayout user={user}>
                      <NewsFlash user={user} initialTab="pending" />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/news/submit" 
                element={
                  <ProtectedRoute user={user}>
                    <ProtectedLayout user={user}>
                      <NewsFlash user={user} openSubmit={true} />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/analytics" 
                element={
                  <ProtectedRoute user={user}>
                    <ProtectedLayout user={user}>
                      <Analytics user={user} />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/settings" 
                element={
                  <ProtectedRoute user={user}>
                    <ProtectedLayout user={user}>
                      <Settings user={user} />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/profile/view" 
                element={
                  <ProtectedRoute user={user}>
                    <ProtectedLayout user={user}>
                      <ProfileView user={user} />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/profile/edit" 
                element={
                  <ProtectedRoute user={user}>
                    <ProtectedLayout user={user}>
                      <ProfileEdit user={user} />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/profile/settings" 
                element={
                  <ProtectedRoute user={user}>
                    <ProtectedLayout user={user}>
                      <ProfileSettings user={user} />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/help" 
                element={
                  <ProtectedRoute user={user}>
                    <ProtectedLayout user={user}>
                      <Help user={user} />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />

              {/* Admin Only Routes */}
              <Route 
                path="/admin" 
                element={
                  <ProtectedRoute user={user} requiredRole="admin">
                    <ProtectedLayout user={user}>
                      <AdminDashboard user={user} />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />

              {/* Default Redirects */}
              <Route 
                path="/" 
                element={
                  user ? (
                    <Navigate to={user.type === 'admin' ? '/admin' : '/dashboard'} replace />
                  ) : (
                    <Navigate to="/login" replace />
                  )
                } 
              />
              
              {/* 404 Route */}
              <Route 
                path="*" 
                element={
                  <div className="min-h-screen flex items-center justify-center">
                    <div className="text-center">
                      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">404</h1>
                      <p className="text-gray-600 dark:text-gray-400 mb-8">Page not found</p>
                      <button
                        onClick={() => window.history.back()}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200"
                      >
                        Go Back
                      </button>
                    </div>
                  </div>
                } 
              />
            </Routes>
          </Suspense>
      </Router>
  );
}

export default App;
