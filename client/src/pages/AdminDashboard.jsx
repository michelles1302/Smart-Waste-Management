import { useCallback, useEffect, useState } from "react";
import Layout from "../components/Layout";
import StatusBadge from "../components/StatusBadge";
import { apiRequest } from "../api";

export default function AdminDashboard() {
  const [reports, setReports] = useState([]);
  const [stats, setStats] = useState({ Reported:0, "In Progress":0, Collected:0 });
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const query = filter === "All" ? "" : `?status=${encodeURIComponent(filter)}`;
      const [reportResult, statsResult] = await Promise.all([
        apiRequest(`/reports${query}`),
        apiRequest("/reports/stats")
      ]);
      setReports(reportResult.data);
      setStats(statsResult.data);
      setError("");
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }, [filter]);

  useEffect(() => { loadData(); }, [loadData]);

  async function updateStatus(report, status) {
    setError(""); setNotice("");
    try {
      await apiRequest(`/reports/${report._id}/status`, { method:"PATCH", body:JSON.stringify({status}) });
      setNotice(`Report status changed to ${status}.`);
      await loadData();
    } catch (err) { setError(err.message); }
  }

  async function deleteReport(id) {
    if (!window.confirm("Permanently delete this report?")) return;
    try {
      await apiRequest(`/reports/${id}`, { method:"DELETE" });
      setNotice("Report deleted.");
      await loadData();
    } catch (err) { setError(err.message); }
  }

  return (
    <Layout>
      <div className="page-heading">
        <div><span className="eyebrow">MUNICIPAL CONTROL / OVERVIEW</span><h1>Admin dashboard</h1><p>Review incoming waste reports and coordinate collection.</p></div>
        <button className="button button-outline" onClick={loadData}>↻ Refresh</button>
      </div>
      <section className="stats-grid">
        <div className="stat-card"><span className="stat-label">TOTAL REPORTED</span><strong>{stats.Reported + stats["In Progress"] + stats.Collected}</strong><span className="stat-foot">All requests</span></div>
        <div className="stat-card stat-orange"><span className="stat-label">REPORTED</span><strong>{stats.Reported}</strong><span className="stat-foot">Awaiting review</span></div>
        <div className="stat-card stat-blue"><span className="stat-label">IN PROGRESS</span><strong>{stats["In Progress"]}</strong><span className="stat-foot">Collection underway</span></div>
        <div className="stat-card stat-green"><span className="stat-label">COLLECTED</span><strong>{stats.Collected}</strong><span className="stat-foot">Resolved requests</span></div>
      </section>
      {error && <div className="alert alert-error">{error}</div>}
      {notice && <div className="alert alert-success">{notice}</div>}
      <section className="panel dashboard-panel">
        <div className="panel-heading"><div><h2>Waste collection requests</h2><p>Review reports submitted by citizens.</p></div>
          <label className="filter-label">Filter by status<select value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option><option>Reported</option><option>In Progress</option><option>Collected</option></select></label>
        </div>
        {loading ? <div className="empty-state">Loading reports...</div> : reports.length === 0 ? <div className="empty-state compact">No reports match this filter.</div> : (
          <div className="table-wrap"><table><thead><tr><th>LOCATION / DETAILS</th><th>REPORTED BY</th><th>DATE</th><th>STATUS</th><th>ACTION</th></tr></thead>
            <tbody>{reports.map(report=><tr key={report._id}>
              <td><strong>{report.area}</strong><span className="table-sub">{report.landmark}</span><span className="table-sub">{report.wasteType} · {report.description}</span></td>
              <td>{report.reportedBy?.name || "Unknown"}<span className="table-sub">{report.reportedBy?.email}</span></td>
              <td>{new Date(report.date).toLocaleDateString()}</td>
              <td><StatusBadge status={report.status}/></td>
              <td><div className="table-actions">
                {report.status === "Reported" && <button className="button button-small button-primary" onClick={()=>updateStatus(report,"In Progress")}>Start</button>}
                {report.status === "In Progress" && <button className="button button-small button-primary" onClick={()=>updateStatus(report,"Collected")}>Collected</button>}
                <button className="text-button danger-text" onClick={()=>deleteReport(report._id)}>Delete</button>
              </div></td>
            </tr>)}</tbody></table></div>
        )}
      </section>
    </Layout>
  );
}
