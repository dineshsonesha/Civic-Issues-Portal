import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertCircle, AlertTriangle, Zap, AlertOctagon, Star, MapPin,
  Search, SlidersHorizontal, X, ArrowRight, ThumbsUp, MessageSquare,
} from "lucide-react";
import api from "../api/axios";

const CATEGORY_OPTIONS = [
  { value: "", label: "All Categories" },
  { value: "pothole",       label: "Pothole" },
  { value: "garbage",       label: "Garbage" },
  { value: "water_leakage", label: "Water Leakage" },
  { value: "streetlight",   label: "Streetlight" },
  { value: "road_damage",   label: "Road Damage" },
  { value: "drainage",      label: "Drainage" },
  { value: "other",         label: "Other" },
];

const SEVERITY_OPTIONS = [
  { value: "", label: "All Levels" },
  { value: "low",      label: "Low",      color: "#138808" },
  { value: "medium",   label: "Medium",   color: "#D97706" },
  { value: "high",     label: "High",     color: "#EA580C" },
  { value: "critical", label: "Critical", color: "#DC2626" },
];

const STATUS_OPTIONS = [
  { value: "", label: "All Status" },
  { value: "pending",     label: "Pending" },
  { value: "in_progress", label: "In Progress" },
  { value: "resolved",    label: "Resolved" },
];

const severityIcons = {
  low:      AlertCircle,
  medium:   AlertTriangle,
  high:     Zap,
  critical: AlertOctagon,
};

const severityColors = {
  low:      "#138808",
  medium:   "#D97706",
  high:     "#EA580C",
  critical: "#DC2626",
};

function getStatusBadgeClass(status) {
  switch (status) {
    case "resolved":    return "badge-resolved";
    case "in_progress": return "badge-in-progress";
    case "rejected":    return "badge-rejected";
    default:            return "badge-pending";
  }
}

export default function ExploreIssuesPage() {
  const [issues, setIssues]   = useState([]);
  const [query, setQuery]     = useState("");
  const [category, setCategory] = useState("");
  const [severity, setSeverity] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(true);

  const fetchIssues = async () => {
    setLoading(true);
    try {
      const params = {};
      if (query)        params.search   = query;
      if (category)     params.category = category;
      if (severity)     params.severity = severity;
      if (statusFilter) params.status   = statusFilter;
      const res = await api.get("/issues/public", { params });
      setIssues(res.data || []);
    } catch {
      setIssues([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchIssues(); }, []);

  const handleReset = () => {
    setQuery(""); setCategory(""); setSeverity(""); setStatusFilter("");
    setTimeout(fetchIssues, 0);
  };

  const activeFilterCount = [category, severity, statusFilter, query].filter(Boolean).length;

  return (
    <div className="space-y-6">

      {/* ─── Page Header ──────────────────────────────────────── */}
      <div className="card-gov-elevated p-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 style={{ fontFamily: "Rajdhani", fontWeight: 700, fontSize: "1.75rem", color: "#0B3D91", textTransform: "uppercase", letterSpacing: "0.04em" }}>
              Public Issue Registry
            </h1>
            <p className="text-slate-500 text-sm mt-0.5">Browse all reported civic complaints in your municipality</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-medium bg-slate-100 px-3 py-1.5 rounded-lg">
              {issues.length} issue{issues.length !== 1 ? "s" : ""} found
            </span>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all"
              style={{
                background: showFilters ? "#E8F0FD" : "white",
                border: showFilters ? "1px solid #0B3D9130" : "1px solid #e2e8f0",
                color: showFilters ? "#0B3D91" : "#64748B",
              }}
            >
              <SlidersHorizontal size={13} />
              Filters {activeFilterCount > 0 && <span className="bg-blue-900 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">{activeFilterCount}</span>}
            </button>
          </div>
        </div>

        {/* ─── Search + Filters ─────────────────────────────── */}
        {showFilters && (
          <div className="mt-5 pt-5 border-t border-slate-100 animate-fade-in">
            <div className="flex flex-col md:flex-row gap-3">
              {/* Search */}
              <div className="flex-1 relative">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && fetchIssues()}
                  placeholder="Search by title or description…"
                  className="gov-input pl-9 w-full"
                />
              </div>

              {/* Category */}
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="gov-input md:w-44"
              >
                {CATEGORY_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>

              {/* Severity */}
              <select
                value={severity}
                onChange={(e) => setSeverity(e.target.value)}
                className="gov-input md:w-36"
              >
                {SEVERITY_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>

              {/* Status */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="gov-input md:w-36"
              >
                {STATUS_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>

              {/* Actions */}
              <div className="flex gap-2">
                <button onClick={fetchIssues} disabled={loading} className="btn-gov-primary text-sm">
                  {loading ? "Searching…" : "Search"}
                </button>
                {activeFilterCount > 0 && (
                  <button onClick={handleReset} className="btn-gov-secondary text-sm flex items-center gap-1">
                    <X size={13} /> Reset
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ─── Issues List ──────────────────────────────────────── */}
      {loading ? (
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-40 rounded-xl" />)}
        </div>
      ) : issues.length === 0 ? (
        <div className="card-gov p-16 text-center empty-state">
          <AlertCircle size={48} className="empty-state-icon text-slate-300" />
          <p className="text-slate-700 font-semibold text-lg">No issues found</p>
          <p className="text-slate-400 text-sm mt-1">Try adjusting your filters or search query.</p>
          {activeFilterCount > 0 && (
            <button onClick={handleReset} className="btn-gov-secondary text-sm mt-5">Clear Filters</button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {issues.map((issue) => {
            const SeverityIcon = severityIcons[issue.severity] || AlertCircle;
            const sevColor     = severityColors[issue.severity] || "#64748B";

            return (
              <article key={issue.id} className="card-gov p-5 flex flex-col sm:flex-row gap-5">
                {issue.image && (
                  <div className="w-full sm:w-32 md:w-40 h-32 shrink-0 rounded-lg overflow-hidden border border-slate-200 bg-slate-50">
                    <img 
                      src={issue.image.startsWith("http") ? issue.image : `${import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:5000"}/uploads/${issue.image}`} 
                      alt={issue.title} 
                      className="w-full h-full object-cover"
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  </div>
                )}
                <div className="flex-1 min-w-0 flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  {/* Left: issue info */}
                  <div className="flex-1 min-w-0 relative">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className={`badge-status ${getStatusBadgeClass(issue.status)}`}>
                        {issue.status?.replace(/_/g, " ")}
                      </span>
                      <div
                        className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border"
                        style={{ color: sevColor, background: `${sevColor}10`, borderColor: `${sevColor}30` }}
                      >
                        <SeverityIcon size={11} /> {issue.severity}
                      </div>
                      <div className="px-2.5 py-0.5 rounded-full text-xs font-medium text-slate-600 bg-slate-100 border border-slate-200 capitalize">
                        {issue.category?.replace(/_/g, " ")}
                      </div>
                      {issue.avg_rating && (
                        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200">
                          <Star size={11} className="fill-amber-400 text-amber-400" />
                          {Number(issue.avg_rating).toFixed(1)}
                        </div>
                      )}
                    </div>

                    <h3 className="text-base font-semibold text-slate-800 mb-1">{issue.title}</h3>
                    <p className="text-sm text-slate-500 line-clamp-2 mb-3">{issue.description}</p>

                    {issue.address && (
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-3">
                        <MapPin size={12} className="shrink-0 text-blue-400" />
                        <span>{issue.address}</span>
                      </div>
                    )}

                    {/* Meta row */}
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 border-t border-slate-100 pt-3">
                      <span>📅 {new Date(issue.created_at).toLocaleDateString("en-IN")}</span>
                      {issue.upvote_count > 0 && (
                        <span className="flex items-center gap-1">
                          <ThumbsUp size={11} /> {issue.upvote_count} upvote{issue.upvote_count !== 1 ? "s" : ""}
                        </span>
                      )}
                      {issue.feedback_count > 0 && (
                        <span className="flex items-center gap-1">
                          <MessageSquare size={11} /> {issue.feedback_count} comment{issue.feedback_count !== 1 ? "s" : ""}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Right: action */}
                  <div className="flex items-start">
                    <Link
                      to={`/issue/${issue.id}`}
                      className="btn-gov-secondary text-xs flex items-center gap-1.5 shrink-0"
                    >
                      View Details <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
