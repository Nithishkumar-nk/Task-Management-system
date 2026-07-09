import React from 'react';
import { Navigate } from 'react-router-dom';
import useAuth from '../context/useAuth';
import Loader from './Loader.jsx';

/**
 * Wraps routes that require authentication.
 * If adminOnly is true, also requires the user to have the 'admin' role.
 */
const PrivateRoute = ({ children, adminOnly = false }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();

  if (loading) {
    return <Loader />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default PrivateRoute;
