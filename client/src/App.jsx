import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ReportGarbage from "./pages/ReportGarbage";
import MyReports from "./pages/MyReports";
import AdminDashboard from "./pages/AdminDashboard";

function HomeRedirect() {
  const { user } = useAuth();
  return <Navigate to={!user ? "/login" : user.role === "Admin" ? "/admin" : "/my-reports"} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeRedirect />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<ProtectedRoute role="User" />}>
        <Route path="/report" element={<ReportGarbage />} />
        <Route path="/my-reports" element={<MyReports />} />
      </Route>
      <Route element={<ProtectedRoute role="Admin" />}>
        <Route path="/admin" element={<AdminDashboard />} />
      </Route>
      <Route path="*" element={<HomeRedirect />} />
    </Routes>
  );
}
