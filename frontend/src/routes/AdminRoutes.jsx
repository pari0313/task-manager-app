import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/Authcontext";

export default function AdminRoute() {
  const { user, loading } = useAuth();

  if (loading) return <p>Loading...</p>;

  if (!user || user.role !== "admin") {
    return <Navigate to="/not-found" replace />;
  }

  return <Outlet />;
}
