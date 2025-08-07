// src/components/PrivateRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
  const isLoggedIn = true; // ✅ Replace this with your actual auth logic
  return isLoggedIn ? children : <Navigate to="/login" />;
};

export default PrivateRoute;

