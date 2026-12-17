import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ role }) {
  const { user } = useAuth();
  if (!localStorage.getItem("token") || !user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to={user.role === "Admin" ? "/admin" : "/my-reports"} replace />;
  return <Outlet />;
}
