import { useCallback, useEffect, useState } from "react";
import Layout from "../components/Layout";
import StatusBadge from "../components/StatusBadge";
import { apiRequest } from "../api";

const emptyForm = { area:"", landmark:"", description:"", wasteType:"Household" };

export default function MyReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState(emptyForm);

  const loadReports = useCallback(async () => {
    try {
      const result = await apiRequest("/reports/my");
      setReports(result.data);
      setError("");
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { loadReports(); }, [loadReports]);

  function startEdit(report) {
    setEditing(report._id);
    setEditForm({ area:report.area, landmark:report.landmark, description:report.description, wasteType:report.wasteType });
  }

  async function saveEdit(event) {
    event.preventDefault();
    try {
      await apiRequest(`/reports/${editing}`, { method:"PUT", body:JSON.stringify(editForm) });
      setEditing(null); await loadReports();
    } catch (err) { setError(err.message); }
  }

  async function deleteReport(id) {
    if (!window.confirm("Delete this waste report?")) return;
    try { await apiRequest(`/reports/${id}`, { method:"DELETE" }); await loadReports(); }
    catch (err) { setError(err.message); }
  }

  return (
    <Layout>
      <div className="page-heading">
        <div><span className="eyebrow">CITIZEN SERVICES / YOUR ACTIVITY</span><h1>My reports</h1><p>Follow the progress of waste concerns you've submitted.</p></div>
        <a className="button button-primary" href="/report">＋ New report</a>
      </div>
      {error && <div className="alert alert-error">{error}</div>}
      {loading ? <div className="empty-state">Loading your reports...</div> : reports.length === 0 ? (
        <div className="empty-state"><div className="empty-icon">▤</div><h2>No reports yet</h2><p>When you report a waste concern, it will appear here.</p><a className="button button-primary" href="/report">Create your first report</a></div>
      ) : (
        <div className="report-list">
          {reports.map(report => (
            <article className="report-card" key={report._id}>
              {editing === report._id ? (
                <form className="form-stack edit-form" onSubmit={saveEdit}>
                  <h3>Edit report</h3>
                  <label>Area<input required value={editForm.area} onChange={e=>setEditForm({...editForm,area:e.target.value})}/></label>
                  <label>Landmark<input required value={editForm.landmark} onChange={e=>setEditForm({...editForm,landmark:e.target.value})}/></label>
                  <label>Waste type<select value={editForm.wasteType} onChange={e=>setEditForm({...editForm,wasteType:e.target.value})}>{["Household","Plastic","Construction","Other"].map(x=><option key={x}>{x}</option>)}</select></label>
                  <label>Description<textarea required minLength="10" value={editForm.description} onChange={e=>setEditForm({...editForm,description:e.target.value})}/></label>
                  <div className="form-actions"><button className="button button-primary">Save changes</button><button type="button" className="button button-ghost" onClick={()=>setEditing(null)}>Cancel</button></div>
                </form>
              ) : (
                <>
                  <div className="report-top"><div><span className="report-type">{report.wasteType} WASTE</span><h3>{report.area}</h3><p className="report-landmark">⌖ {report.landmark}</p></div><StatusBadge status={report.status}/></div>
                  <p className="report-description">{report.description}</p>
                  <div className="report-bottom"><span>Reported {new Date(report.date).toLocaleString()}</span>
                    {report.status === "Reported" && <div className="inline-actions"><button className="text-button" onClick={()=>startEdit(report)}>Edit</button><button className="text-button danger-text" onClick={()=>deleteReport(report._id)}>Delete</button></div>}
                  </div>
                </>
              )}
            </article>
          ))}
        </div>
      )}
    </Layout>
  );
}
