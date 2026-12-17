import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to={user.role === "Admin" ? "/admin" : "/my-reports"} replace />;

  async function handleSubmit(event) {
    event.preventDefault(); setError(""); setLoading(true);
    try {
      const account = await login(form.email, form.password);
      navigate(account.role === "Admin" ? "/admin" : "/my-reports");
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }

  return (
    <div className="auth-page">
      <section className="auth-visual">
        <div className="visual-content">
          <span className="eyebrow light">A cleaner tomorrow starts today</span>
          <h1>Small actions.<br />Cleaner communities.</h1>
          <p>Help your neighbourhood stay clean. Report waste, follow progress and make a difference.</p>
          <div className="visual-stat"><strong>01</strong><span>Report a concern<br />in your neighbourhood</span></div>
        </div>
      </section>
      <section className="auth-panel">
        <div className="auth-card">
          <span className="eyebrow">WELCOME BACK</span>
          <h2>Sign in to CleanCity</h2>
          <p className="muted">Access your waste reports and updates.</p>
          {error && <div className="alert alert-error">{error}</div>}
          <form onSubmit={handleSubmit} className="form-stack">
            <label>Email address<input type="email" required autoComplete="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="you@example.com" /></label>
            <label>Password<input type="password" required autoComplete="current-password" value={form.password} onChange={e => setForm({...form, password:e.target.value})} placeholder="Enter your password" /></label>
            <button className="button button-primary button-full" disabled={loading}>{loading ? "Signing in..." : "Sign in"}</button>
          </form>
          <p className="auth-switch">New to CleanCity? <Link to="/register">Create an account</Link></p>
          <p className="tiny-note">Administrators: sign in using the account configured by your system administrator.</p>
        </div>
      </section>
    </div>
  );
}
