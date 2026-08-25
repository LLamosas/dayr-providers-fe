import React from "react";
import { Navigate } from "react-router-dom";
import useProtectedRoute from "./useProtectedRoute";

const ProtectedRoute: React.FC<
  React.PropsWithChildren<{ requiredRole?: string }>
> = ({ children, requiredRole }) => {
  const { loading, isAllowed } = useProtectedRoute(requiredRole);

  if (loading) return null;
  if (!isAllowed) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

export default ProtectedRoute;
