import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { apiRequest } from "../api";

const initial = { area:"", landmark:"", description:"", wasteType:"Household" };

export default function ReportGarbage() {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault(); setError(""); setSuccess("");
    if (form.description.trim().length < 10) return setError("Description must be at least 10 characters.");
    setLoading(true);
    try {
      await apiRequest("/reports", { method:"POST", body:JSON.stringify(form) });
      setSuccess("Your waste report has been submitted.");
      setForm(initial);
      setTimeout(() => navigate("/my-reports"), 900);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }

  return (
    <Layout>
      <div className="page-heading">
        <div><span className="eyebrow">CITIZEN SERVICES / NEW REPORT</span><h1>Report a waste concern</h1><p>Tell us where the issue is. Your report will be sent to the municipal team.</p></div>
        <div className="heading-icon">＋</div>
      </div>
      <div className="content-grid">
        <section className="panel form-panel">
          <div className="panel-heading"><div><h2>Location and details</h2><p>Fields marked with * are required.</p></div><span className="step-label">NEW REPORT</span></div>
          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}
          <form onSubmit={handleSubmit} className="form-stack">
            <label>Area / neighbourhood *<input required maxLength="120" value={form.area} onChange={e=>setForm({...form,area:e.target.value})} placeholder="e.g. Anna Nagar" /></label>
            <label>Nearby landmark *<input required maxLength="160" value={form.landmark} onChange={e=>setForm({...form,landmark:e.target.value})} placeholder="e.g. Near community park" /></label>
            <label>Type of waste *
              <select value={form.wasteType} onChange={e=>setForm({...form,wasteType:e.target.value})}>
                {["Household","Plastic","Construction","Other"].map(type=><option key={type}>{type}</option>)}
              </select>
            </label>
            <label>Description *<textarea required minLength="10" maxLength="1000" rows="5" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Describe the waste problem and how long it has been there..." /><small className="field-hint">{form.description.length}/1000 characters · Minimum 10</small></label>
            <div className="form-actions"><button className="button button-primary" disabled={loading}>{loading ? "Submitting..." : "Submit report"}</button><button type="button" className="button button-ghost" onClick={()=>setForm(initial)}>Clear form</button></div>
          </form>
        </section>
        <aside className="info-card"><div className="info-symbol">✳</div><h3>What happens next?</h3><ol><li><b>Report received</b><span>Your concern is logged as Reported.</span></li><li><b>Team assigned</b><span>The municipal team reviews the report.</span></li><li><b>Waste collected</b><span>You'll see the status update in My Reports.</span></li></ol><p className="privacy-note">Your report is linked to your account so you can track its progress.</p></aside>
      </div>
    </Layout>
  );
}
