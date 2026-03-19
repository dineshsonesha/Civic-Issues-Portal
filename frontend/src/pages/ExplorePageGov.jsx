import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, AlertCircle, AlertTriangle, Zap, AlertOctagon, Star, MapPin, Filter, X } from "lucide-react";
import api from "../api/axios";
import { SectionHeader, EmptyState } from "../components/ui/DataCard";
import { Badge } from "../components/ui/Badge";

const severityIcons = {
  low: AlertCircle,
  medium: AlertTriangle,
  high: Zap,
  critical: AlertOctagon,
};

export default function ExplorePageGov() {
  const [issues, setIssues] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [severity, setSeverity] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const fetchIssues = async () => {
    setLoading(true);
    try {
      const params = {};
      if (query) params.search = query;
      if (category) params.category = category;
      if (severity) params.severity = severity;
      if (status) params.status = status;

      const res = await api.get("/issues/public", { params });
      setIssues(res.data || []);
    } catch (err) {
      console.error("Failed to fetch issues", err);
      setIssues([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIssues();
  }, []);

  const categories = useMemo(() => {
    const values = new Set(issues.map((i) => i.category));
    return Array.from(values).sort();
  }, [issues]);

  const handleSearch = (e) => {
    if (e.key === "Enter") {
      fetchIssues();
    }
  };

  const hasActiveFilters = query || category || severity || status;

  return (
    <div>
      {/* Page Header */}
      <SectionHeader
        title="Public Issues & Complaints"
        subtitle="Browse and track civic issues reported by citizens in your community"
      />

      {/* Search and Filters */}
      <div className="mb-8">
        {/* Search Bar */}
        <div className="flex gap-2 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={handleSearch}
              placeholder="Search by title, description, or address..."
              className="input-base pl-10"
            />
          </div>
          <button
            onClick={fetchIssues}
            disabled={loading}
            className="btn-primary"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </div>

        {/* Filter Bar - Mobile Toggle */}
        <div className="flex gap-2 md:hidden">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-neutral-300 text-neutral-900 hover:bg-neutral-50"
          >
            <Filter size={18} />
            Filters {hasActiveFilters && `(${[query, category, severity, status].filter(Boolean).length})`}
          </button>
          {hasActiveFilters && (
            <button
              onClick={() => {
                setQuery("");
                setCategory("");
                setSeverity("");
                setStatus("");
                setShowFilters(false);
              }}
              className="px-4 py-2 rounded-lg border border-neutral-300 text-neutral-600 hover:bg-red-50 hover:border-red-200"
            >
              Clear
            </button>
          )}
        </div>

        {/* Filter Panel - Mobile Expanded */}
        {showFilters && (
          <div className="md:hidden mt-4 p-4 card-base">
            <div className="space-y-4">
              <FilterSelect label="Category" value={category} onChange={setCategory} options={categories} />
              <FilterSelect label="Severity" value={severity} onChange={setSeverity} options={["low", "medium", "high", "critical"]} />
              <FilterSelect label="Status" value={status} onChange={setStatus} options={["pending", "in_progress", "resolved"]} />
            </div>
          </div>
        )}

        {/* Filter Sidebar - Desktop */}
        <div className="hidden md:grid grid-cols-4 gap-3">
          <FilterSelect label="Category" value={category} onChange={setCategory} options={categories} />
          <FilterSelect label="Severity" value={severity} onChange={setSeverity} options={["low", "medium", "high", "critical"]} />
          <FilterSelect label="Status" value={status} onChange={setStatus} options={["pending", "in_progress", "resolved"]} />
          {hasActiveFilters && (
            <button
              onClick={() => {
                setQuery("");
                setCategory("");
                setSeverity("");
                setStatus("");
              }}
              className="btn-secondary self-end"
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="mb-4">
        <p className="text-sm text-neutral-600">
          Found <span className="font-bold text-neutral-900">{issues.length}</span> issue{issues.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Issues Grid/List */}
      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-24 pulse-loading rounded-lg" />
          ))}
        </div>
      ) : issues.length === 0 ? (
        <EmptyState
          icon={AlertCircle}
          title="No Issues Found"
          description="Try adjusting your search or filters to find issues"
          action={
            <Link to="/report" className="btn-primary">
              Report Issue Instead
            </Link>
          }
        />
      ) : (
        <div className="space-y-4">
          {issues.map((issue) => {
            const SeverityIcon = severityIcons[issue.severity] || AlertCircle;

            return (
              <Link
                key={issue.id}
                to={`/issue/${issue.id}`}
                className="card-hover overflow-hidden group"
              >
                <div className="md:flex gap-6 p-6">
                  {/* Issue Image */}
                  {issue.image_url && (
                    <div className="hidden md:block w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden bg-neutral-200">
                      <img
                        src={issue.image_url}
                        alt={issue.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                  )}

                  {/* Issue Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <h3 className="text-lg font-bold text-neutral-900 group-hover:text-blue-900 transition">
                          {issue.title}
                        </h3>
                        <p className="text-sm text-neutral-500">Issue #{issue.id}</p>
                      </div>
                      <div>
                        {issue.status && (
                          <Badge
                            variant={issue.status}
                          >
                            {issue.status.replace(/_/g, " ")}
                          </Badge>
                        )}
                      </div>
                    </div>

                    <p className="text-sm text-neutral-600 line-clamp-2 mb-3">
                      {issue.description}
                    </p>

                    {/* Badges */}
                    <div className="flex flex-wrap gap-2 mb-3">
                      {/* Severity */}
                      {issue.severity && (
                        <Badge variant={issue.severity}>
                          <SeverityIcon size={12} />
                          {issue.severity}
                        </Badge>
                      )}

                      {/* Category */}
                      {issue.category && (
                        <div className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-800">
                          {issue.category.replace(/_/g, " ")}
                        </div>
                      )}

                      {/* Rating */}
                      {issue.avg_rating && (
                        <div className="text-xs px-2 py-1 rounded-full flex items-center gap-1 bg-orange-100 text-orange-800">
                          <Star size={12} className="fill-current" />
                          {Number(issue.avg_rating).toFixed(1)}
                        </div>
                      )}
                    </div>

                    {/* Location & Date */}
                    <div className="flex items-center gap-4 text-xs text-neutral-600">
                      {issue.address && (
                        <div className="flex items-center gap-1">
                          <MapPin size={14} />
                          <span className="truncate">{issue.address}</span>
                        </div>
                      )}
                      {issue.created_at && (
                        <span>
                          Reported {new Date(issue.created_at).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

function FilterSelect({ label, value, onChange, options }) {
  return (
    <div>
      <label className="text-xs font-semibold text-neutral-700 block uppercase mb-2">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="input-base text-sm"
      >
        <option value="">All {label.toLowerCase()}</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt.replace(/_/g, " ").charAt(0).toUpperCase() + opt.replace(/_/g, " ").slice(1)}
          </option>
        ))}
      </select>
    </div>
  );
}
