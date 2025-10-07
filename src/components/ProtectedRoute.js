import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  // 1. While the auth state is being verified, show a loading indicator.
  if (loading) {
    return <div className="loading-container">Loading...</div>; // Or a proper spinner component
  }

  // 2. If not loading and there is no user, redirect to the login page.
  if (!user) {
    // We save the user's intended location to redirect them back after they log in.
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 3. If the route is admin-only and the logged-in user is not an admin, redirect.
  if (adminOnly && user.role !== 'admin') {
    // Redirect non-admins away from admin pages. Redirecting to their dashboard is a good choice.
    return <Navigate to="/dashboard" replace />;
  }

  // 4. If all checks pass, render the child component (the actual page).
  return children;
};

export default ProtectedRoute;
