import { useMemo } from "react";
import { useAuth } from "../../context/AuthContext";

export default function useProtectedRoute(requiredRole?: string) {
  const { user, loading } = useAuth();

  const isAllowed = useMemo(() => {
    if (loading) return false;
    if (!user) return false;
    if (!requiredRole) return true;
    return user.rol === requiredRole;
  }, [user, loading, requiredRole]);

  return { loading, isAllowed };
}
