import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:"", email:"", password:"", confirmPassword:"" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  if (user) return <Navigate to={user.role === "Admin" ? "/admin" : "/my-reports"} replace />;

  async function handleSubmit(event) {
    event.preventDefault(); setError("");
    if (form.password.length < 6) return setError("Password must be at least 6 characters.");
    if (form.password !== form.confirmPassword) return setError("Passwords do not match.");
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      navigate("/my-reports");
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }

  return (
    <div className="auth-page">
      <section className="auth-visual">
        <div className="visual-content">
          <span className="eyebrow light">YOUR AREA. YOUR VOICE.</span>
          <h1>Be part of a<br />cleaner change.</h1>
          <p>Create an account to report garbage concerns and keep track of collection updates.</p>
          <div className="visual-stat"><strong>02</strong><span>Track every report<br />from start to finish</span></div>
        </div>
      </section>
      <section className="auth-panel">
        <div className="auth-card">
          <span className="eyebrow">GET STARTED</span>
          <h2>Create your account</h2>
          <p className="muted">Join your community's cleanliness effort.</p>
          {error && <div className="alert alert-error">{error}</div>}
          <form onSubmit={handleSubmit} className="form-stack">
            <label>Full name<input required maxLength="80" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name" /></label>
            <label>Email address<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com" /></label>
            <label>Password<input type="password" minLength="6" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="At least 6 characters" /></label>
            <label>Confirm password<input type="password" required value={form.confirmPassword} onChange={e=>setForm({...form,confirmPassword:e.target.value})} placeholder="Re-enter password" /></label>
            <button className="button button-primary button-full" disabled={loading}>{loading ? "Creating account..." : "Create account"}</button>
          </form>
          <p className="auth-switch">Already registered? <Link to="/login">Sign in</Link></p>
          <p className="tiny-note">New public accounts are created with the User role.</p>
        </div>
      </section>
    </div>
  );
}
