import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, user, requiredRole, redirectTo = '/login' }) => {
  // Check if user is authenticated
  if (!user) {
    return <Navigate to={redirectTo} replace />;
  }

  // Check if user has required role
  if (requiredRole && user.type !== requiredRole) {
    // Redirect based on user's actual role
    const roleRedirects = {
      'student': '/dashboard',
      'staff': '/dashboard',
      'admin': '/admin'
    };
    
    const userRedirect = roleRedirects[user.type] || '/dashboard';
    return <Navigate to={userRedirect} replace />;
  }

  return children;
};

export default ProtectedRoute;