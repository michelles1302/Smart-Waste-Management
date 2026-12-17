import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="topbar">
      <NavLink className="brand" to={user?.role === "Admin" ? "/admin" : "/my-reports"}>
        <span className="brand-mark">C</span>
        <span>CleanCity<small>SMART WASTE MANAGEMENT</small></span>
      </NavLink>
      <nav>
        {user?.role === "Admin" ? (
          <NavLink to="/admin">Dashboard</NavLink>
        ) : (
          <>
            <NavLink to="/report">Report waste</NavLink>
            <NavLink to="/my-reports">My reports</NavLink>
          </>
        )}
        <span className="nav-user">{user?.name}</span>
        <button className="button button-outline button-small" onClick={handleLogout}>Log out</button>
      </nav>
    </header>
  );
}
