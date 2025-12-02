// src/ProtectedRoute.js
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const isAuth = localStorage.getItem("isAuthenticated") === "true";
  const authExpiry = localStorage.getItem("authExpiry");
  const isExpired = authExpiry && Number(authExpiry) < Date.now();

  if (!isAuth || isExpired) {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("authExpiry");
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
