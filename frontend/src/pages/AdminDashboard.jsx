import { useState, useEffect, useCallback } from "react";
import { Badge } from "../components/ui/Badge";
import { Modal } from "../components/ui/Modal";
import { IssueMap } from "../components/map/IssueMap";
import api from "../api/axios";
import { Doughnut, Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS, ArcElement, Tooltip, Legend,
  CategoryScale, LinearScale, BarElement, LineElement, PointElement, Filler,
} from "chart.js";
import {
  AlertTriangle, CheckCircle, Clock, XCircle, RefreshCcw,
  Trash2, Eye, Search, Map, List, Download, SlidersHorizontal,
  BarChart3, TrendingUp, AlertCircle,
} from "lucide-react";
import toast from "react-hot-toast";
import { reverseGeocode } from "../utils/geocoding";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, LineElement, PointElement, Filler);

function fmtDate(str) {
  if (!str) return "—";
  return new Date(str).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

const CATEGORY_LABELS = {
  pothole:       "Pothole",
  garbage:       "Garbage",
  water_leakage: "Water Leakage",
  streetlight:   "Streetlight",
  road_damage:   "Road Damage",
  drainage:      "Drainage",
  other:         "Other",
};

const STAT_CONFIG = [
  { label: "Total Issues",  colorClass: "blue",    icon: AlertCircle },
  { label: "Pending",       colorClass: "saffron",  icon: Clock },
  { label: "In Progress",   colorClass: "blue",    icon: RefreshCcw },
  { label: "Resolved",      colorClass: "green",   icon: CheckCircle },
  { label: "Rejected",      colorClass: "red",     icon: XCircle },
  { label: "Overdue",       colorClass: "red",     icon: AlertTriangle },
];

const CHART_COLORS = {
  pending:     "#D97706",
  in_progress: "#0B3D91",
  resolved:    "#138808",
  rejected:    "#DC2626",
};

export default function AdminDashboard() {
  const [issues, setIssues]         = useState([]);
  const [mapIssues, setMapIssues]   = useState([]);
  const [stats, setStats]           = useState(null);
  const [trend, setTrend]           = useState([]);
  const [loading, setLoading]       = useState(true);
  const [search, setSearch]         = useState("");
  const [filters, setFilters]       = useState({ category: "", severity: "", status: "" });
  const [activeTab, setActiveTab]   = useState("table");
  const [selected, setSelected]     = useState(null);
  const [detail, setDetail]         = useState(null);
  const [deleteId, setDeleteId]     = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [imageModal, setImageModal] = useState(null);
  const [overdueOnly, setOverdueOnly] = useState(false);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const params = { ...filters };
      if (search) params.search = search;
      if (overdueOnly) params.overdue = "true";
      const [issuesRes, statsRes, mapRes, trendRes] = await Promise.all([
        api.get("/issues", { params }),
        api.get("/issues/analytics/stats"),
        api.get("/issues/map/all"),
        api.get("/issues/analytics/trend"),
      ]);
      setIssues(issuesRes.data);
      setStats(statsRes.data);
      setMapIssues(mapRes.data);
      setTrend(trendRes.data);
    } catch { toast.error("Failed to load data"); }
    finally { setLoading(false); }
  }, [filters, search, overdueOnly]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { fetchAll(); }, [filters, overdueOnly]);

  const exportCSV = () => {
    const headers = ["ID", "Title", "Category", "Severity", "Status", "Reporter", "Date"];
    const rows = issues.map((i) => [
      i.id, `"${(i.title || "").replace(/"/g, '""')}"`,
      CATEGORY_LABELS[i.category] || i.category,
      i.severity, i.status, i.reporter_name || "", fmtDate(i.created_at),
    ]);
    const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a"); a.href = url;
    a.download = `civic-issues-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  const handleStatusChange = async (id, status) => {
    try {
      await api.patch(`/issues/${id}/status`, { status });
      toast.success("Status updated");
      fetchAll();
    } catch { toast.error("Failed"); }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/issues/${deleteId}`);
      toast.success("Issue deleted"); setDeleteId(null); fetchAll();
    } catch { toast.error("Failed to delete"); }
  };

  const openDetail = async (id) => {
    setSelected(id); setDetailLoading(true);
    try {
      const res = await api.get(`/issues/${id}`);
      const issue = res.data;
      if (!issue.address && issue.latitude && issue.longitude) {
        const address = await reverseGeocode(issue.latitude, issue.longitude);
        setDetail({ ...issue, address: address || "" });
      } else { setDetail(issue); }
    } catch { toast.error("Failed to load"); }
    finally { setDetailLoading(false); }
  };

  // ── Chart data ──
  const statusChartData = stats ? {
    labels: ["Pending", "In Progress", "Resolved", "Rejected"],
    datasets: [{
      data: [
        stats.by_status?.pending || 0, stats.by_status?.in_progress || 0,
        stats.by_status?.resolved || 0, stats.by_status?.rejected || 0,
      ],
      backgroundColor: ["#D97706", "#0B3D91", "#138808", "#DC2626"],
      borderWidth: 3, borderColor: "#fff",
    }],
  } : null;

  const categoryChartData = stats ? {
    labels: Object.keys(stats.by_category || {}).map((k) => CATEGORY_LABELS[k] || k),
    datasets: [{
      label: "Issues",
      data: Object.values(stats.by_category || {}),
      backgroundColor: "#0B3D91",
      borderRadius: 4,
    }],
  } : null;

  const trendChartData = trend.length ? {
    labels: trend.map((d) => {
      const dt = new Date(d.date);
      return `${dt.getDate()} ${dt.toLocaleString("en", { month: "short" })}`;
    }),
    datasets: [{
      label: "Issues Reported",
      data: trend.map((d) => d.count),
      borderColor: "#0B3D91",
      backgroundColor: "rgba(11,61,145,0.06)",
      borderWidth: 2,
      pointBackgroundColor: "#0B3D91",
      pointRadius: 3,
      tension: 0.4,
      fill: true,
    }],
  } : null;

  const statCards = stats ? [
    { label: "Total Issues",  value: stats.total },
    { label: "Pending",       value: stats.by_status?.pending    || 0 },
    { label: "In Progress",   value: stats.by_status?.in_progress || 0 },
    { label: "Resolved",      value: stats.by_status?.resolved   || 0 },
    { label: "Rejected",      value: stats.by_status?.rejected   || 0 },
    { label: "Overdue",       value: stats.overdue               || 0 },
  ] : [];

  const chartCommonOptions = {
    responsive: true, maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: "#334155", boxWidth: 12, padding: 12 } },
    },
  };

  const axisStyle = {
    x: { ticks: { color: "#64748b" }, grid: { color: "#f1f5f9" } },
    y: { ticks: { color: "#64748b" }, grid: { color: "#f1f5f9" }, beginAtZero: true },
  };

  return (
    <div className="min-h-screen" style={{ background: "#F8FAFC" }}>
      <div className="section-container py-8">

        {/* ── Header ── */}
        <div className="mb-7 flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 style={{ fontFamily: "Rajdhani", fontWeight: 700, fontSize: "1.75rem", color: "#0B3D91", textTransform: "uppercase", letterSpacing: "0.04em" }}>
              Admin Dashboard
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">Civic Grievance Management · Ministry of Urban Development</p>
            <div className="tricolor-strip w-24 mt-3 rounded-full" />
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span>Last refreshed: {new Date().toLocaleTimeString("en-IN")}</span>
            <button onClick={fetchAll}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition-colors text-xs font-medium">
              <RefreshCcw size={12} /> Refresh
            </button>
          </div>
        </div>

        {/* ── Stat Cards ── */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {statCards.map((s, i) => {
            const cfg = STAT_CONFIG[i] || STAT_CONFIG[0];
            const Icon = cfg.icon;
            return (
              <div key={s.label} className={`stat-card ${cfg.colorClass} p-4`}>
                <div className="flex items-start justify-between mb-2">
                  <Icon size={16} className="text-slate-400" />
                </div>
                <p className="text-2xl font-bold text-slate-800" style={{ fontFamily: "Rajdhani" }}>{s.value}</p>
                <p className="text-xs text-slate-500 mt-1">{s.label}</p>
              </div>
            );
          })}
        </div>

        {/* ── Charts ── */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
            <div className="card-gov-elevated p-5">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 size={15} style={{ color: "#0B3D91" }} />
                <p className="text-sm font-semibold text-slate-700">Status Distribution</p>
              </div>
              <div style={{ height: 220 }}>
                {statusChartData && (
                  <Doughnut data={statusChartData}
                    options={{ ...chartCommonOptions, plugins: { legend: { position: "bottom", labels: { color: "#334155", boxWidth: 12 } } } }} />
                )}
              </div>
            </div>
            <div className="card-gov-elevated p-5">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 size={15} style={{ color: "#0B3D91" }} />
                <p className="text-sm font-semibold text-slate-700">Issues by Category</p>
              </div>
              <div style={{ height: 220 }}>
                {categoryChartData && (
                  <Bar data={categoryChartData}
                    options={{ ...chartCommonOptions, plugins: { legend: { display: false } }, scales: axisStyle }} />
                )}
              </div>
            </div>
          </div>
        )}

        {trendChartData && (
          <div className="card-gov-elevated p-5 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp size={15} style={{ color: "#0B3D91" }} />
              <p className="text-sm font-semibold text-slate-700">Issues Reported — Last 30 Days</p>
            </div>
            <div style={{ height: 200 }}>
              <Line data={trendChartData}
                options={{ ...chartCommonOptions, plugins: { legend: { display: false } }, scales: axisStyle }} />
            </div>
          </div>
        )}

        {/* ── Filters ── */}
        <div className="card-gov-elevated p-4 mb-5 flex gap-3 flex-wrap items-center">
          <div className="flex-1 min-w-48 relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              placeholder="Search by title or description…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && fetchAll()}
              className="gov-input pl-9"
            />
          </div>
          {[
            { key: "category", options: Object.entries(CATEGORY_LABELS).map(([k, v]) => ({ value: k, label: v })), placeholder: "All Categories" },
            { key: "severity",  options: [{ value: "low", label: "Low" }, { value: "medium", label: "Medium" }, { value: "high", label: "High" }, { value: "critical", label: "Critical" }], placeholder: "All Severity" },
            { key: "status",    options: [{ value: "pending", label: "Pending" }, { value: "in_progress", label: "In Progress" }, { value: "resolved", label: "Resolved" }, { value: "rejected", label: "Rejected" }, { value: "overdue", label: "⚠ Overdue" }], placeholder: "All Status" },
          ].map(({ key, options, placeholder }) => (
            <select key={key}
              value={key === "status" && overdueOnly ? "overdue" : filters[key]}
              onChange={(e) => {
                if (key === "status" && e.target.value === "overdue") { setOverdueOnly(true); setFilters({ ...filters, status: "" }); }
                else { setOverdueOnly(false); setFilters({ ...filters, [key]: e.target.value }); }
              }}
              className="gov-input w-auto"
            >
              <option value="">{placeholder}</option>
              {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          ))}
          <button onClick={fetchAll} className="btn-gov-primary text-sm">Search</button>
        </div>

        {/* ── Tab + Export ── */}
        <div className="flex items-center justify-between gap-2 mb-4 flex-wrap">
          <div className="flex gap-2">
            {[
              { id: "table", icon: <List size={14} />, label: "Issue Table" },
              { id: "map",   icon: <Map size={14} />,  label: "Issue Map" },
            ].map(({ id, icon, label }) => (
              <button key={id} onClick={() => setActiveTab(id)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all border"
                style={{
                  background: activeTab === id ? "#E8F0FD" : "white",
                  borderColor: activeTab === id ? "#0B3D9130" : "#e2e8f0",
                  color: activeTab === id ? "#0B3D91" : "#64748b",
                }}
              >
                {icon} {label}
              </button>
            ))}
          </div>
          <button onClick={exportCSV}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium border transition-all"
            style={{ background: "#E8F5E9", borderColor: "#13880825", color: "#138808" }}>
            <Download size={14} /> Export CSV
          </button>
        </div>

        {/* ── Table ── */}
        {activeTab === "table" && (
          <div className="card-gov-elevated overflow-hidden">
            {loading ? (
              <div className="text-center py-16 text-slate-400">
                <div className="w-6 h-6 border-2 border-blue-900/30 border-t-blue-900 rounded-full animate-spin mx-auto mb-3" />
                Loading issues…
              </div>
            ) : issues.length === 0 ? (
              <div className="text-center py-16 empty-state text-slate-400">
                {overdueOnly ? "No overdue issues — all caught up! 🎉" : "No issues found"}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="gov-table">
                  <thead>
                    <tr>
                      <th>Issue</th>
                      <th>Category</th>
                      <th>Severity</th>
                      <th>Image</th>
                      <th>Reporter</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {issues.map((issue) => (
                      <tr key={issue.id}>
                        <td>
                          <div className="max-w-xs">
                            <p className="font-semibold text-slate-800 text-sm truncate">{issue.title}</p>
                            <p className="text-slate-400 text-xs truncate">{issue.description}</p>
                          </div>
                        </td>
                        <td>
                          <span className="text-xs text-slate-600 capitalize">{CATEGORY_LABELS[issue.category] || issue.category}</span>
                        </td>
                        <td>
                          <Badge variant={issue.severity}>{issue.severity}</Badge>
                        </td>
                        <td>
                          {issue.image ? (
                            <img
                              src={issue.image.startsWith("http") ? issue.image : `/uploads/${issue.image}`}
                              alt="issue"
                              className="w-10 h-10 rounded-lg object-cover cursor-pointer hover:opacity-80 transition-opacity border border-slate-200"
                              onClick={() => setImageModal(issue.image.startsWith("http") ? issue.image : `/uploads/${issue.image}`)}
                            />
                          ) : <span className="text-slate-300 text-sm">—</span>}
                        </td>
                        <td className="text-xs text-slate-600">{issue.reporter_name}</td>
                        <td className="text-xs text-slate-500">{fmtDate(issue.created_at)}</td>
                        <td>
                          <select value={issue.status}
                            onChange={(e) => handleStatusChange(issue.id, e.target.value)}
                            className="gov-input py-1 text-xs w-auto"
                          >
                            <option value="pending">Pending</option>
                            <option value="in_progress">In Progress</option>
                            <option value="resolved">Resolved</option>
                            <option value="rejected">Rejected</option>
                          </select>
                        </td>
                        <td>
                          <div className="flex items-center gap-1.5">
                            <button onClick={() => openDetail(issue.id)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-blue-700 hover:bg-blue-50 transition-all" title="View">
                              <Eye size={14} />
                            </button>
                            <button onClick={() => setDeleteId(issue.id)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all" title="Delete">
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ── Map ── */}
        {activeTab === "map" && (
          <div className="card-gov-elevated p-5">
            <p className="text-sm font-semibold text-slate-700 mb-4">City Issue Map ({mapIssues.length} locations)</p>
            <IssueMap issues={mapIssues} />
            <div className="flex gap-4 mt-4 flex-wrap">
              {[
                { color: "#138808", label: "Low" }, { color: "#D97706", label: "Medium" },
                { color: "#EA580C", label: "High" }, { color: "#DC2626", label: "Critical" },
              ].map((l) => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: l.color }} />
                  <span className="text-xs text-slate-500">{l.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Detail Modal ── */}
      <Modal open={!!selected} onClose={() => { setSelected(null); setDetail(null); }} title="Issue Details" size="lg">
        {detailLoading ? (
          <div className="text-center py-12 text-slate-400">
            <div className="w-6 h-6 border-2 border-blue-900/30 border-t-blue-900 rounded-full animate-spin mx-auto mb-3" />
            Loading…
          </div>
        ) : detail ? (
          <div className="flex flex-col gap-5">
            {detail.image && (
              <img
                src={detail.image.startsWith("http") ? detail.image : `/uploads/${detail.image}`}
                alt="issue"
                className="w-full rounded-xl max-h-64 object-cover cursor-pointer border border-slate-200"
                onClick={() => setImageModal(detail.image.startsWith("http") ? detail.image : `/uploads/${detail.image}`)}
              />
            )}
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <h2 className="text-xl font-bold text-slate-800" style={{ fontFamily: "Rajdhani" }}>{detail.title}</h2>
              <div className="flex gap-2">
                <Badge variant={detail.severity}>{detail.severity}</Badge>
                <Badge variant={detail.status}>{detail.status.replace("_", " ")}</Badge>
              </div>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">{detail.description}</p>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Category",  value: CATEGORY_LABELS[detail.category] || detail.category },
                { label: "Reporter",  value: detail.reporter_name },
                { label: "Reported",  value: fmtDate(detail.created_at) },
                { label: "SLA",       value: `${detail.sla_hours}h expected` },
              ].map((item) => (
                <div key={item.label} className="rounded-lg p-3 bg-slate-50 border border-slate-100">
                  <p className="text-slate-400 text-xs mb-0.5">{item.label}</p>
                  <p className="text-slate-700 font-semibold text-sm capitalize">{item.value}</p>
                </div>
              ))}
            </div>

            {detail.latitude && detail.longitude && (
              <div className="rounded-xl p-4 bg-blue-50 border border-blue-200">
                <p className="text-blue-700 text-xs font-bold uppercase tracking-wide mb-1.5">📍 Location</p>
                {detail.address && <p className="text-slate-800 font-medium text-sm">{detail.address}</p>}
                <p className="text-slate-500 text-xs mt-0.5">
                  {parseFloat(detail.latitude).toFixed(6)}, {parseFloat(detail.longitude).toFixed(6)}
                </p>
              </div>
            )}

            {/* Status Update */}
            <div>
              <p className="text-xs text-slate-500 mb-2 font-bold uppercase tracking-wide">Update Status</p>
              <div className="flex gap-2 flex-wrap">
                {["pending", "in_progress", "resolved", "rejected"].map((s) => {
                  const active = detail.status === s;
                  const colors = { pending: "#D97706", in_progress: "#0B3D91", resolved: "#138808", rejected: "#DC2626" };
                  return (
                    <button key={s}
                      onClick={async () => { await handleStatusChange(detail.id, s); setDetail({ ...detail, status: s }); }}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all border"
                      style={active
                        ? { background: `${colors[s]}15`, borderColor: colors[s], color: colors[s] }
                        : { background: "white", borderColor: "#e2e8f0", color: "#64748b" }}
                    >
                      {s.replace("_", " ")}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Timeline */}
            {detail.timeline?.length > 0 && (
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">Activity Timeline</p>
                <div className="timeline">
                  {detail.timeline.map((t, i) => (
                    <div key={i} className="timeline-item">
                      <div className="timeline-dot done" />
                      <p className="text-sm text-slate-700">{t.action}</p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {fmtDate(t.created_at)}{t.actor_name ? ` · ${t.actor_name}` : ""}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : null}
      </Modal>

      {/* ── Delete Confirm ── */}
      <Modal open={!!deleteId} onClose={() => setDeleteId(null)} title="Confirm Deletion" size="sm">
        <p className="text-slate-600 mb-6 text-sm">Are you sure you want to permanently delete this issue? This action cannot be undone.</p>
        <div className="flex gap-3 justify-end">
          <button onClick={() => setDeleteId(null)} className="btn-gov-secondary text-sm">Cancel</button>
          <button onClick={handleDelete}
            className="flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold text-white transition-all"
            style={{ background: "linear-gradient(135deg,#dc2626,#b91c1c)", boxShadow: "0 2px 8px rgba(220,38,38,0.3)" }}>
            <Trash2 size={14} /> Delete
          </button>
        </div>
      </Modal>

      {/* ── Image Zoom ── */}
      <Modal open={!!imageModal} onClose={() => setImageModal(null)} title="Image Preview" size="xl">
        {imageModal && <img src={imageModal} alt="Full resolution" className="w-full rounded-lg border border-slate-200" />}
      </Modal>
    </div>
  );
}
