import { useEffect, useState, useCallback } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import api from "../api/axios";
import { MapPin, RefreshCw, AlertCircle, Filter } from "lucide-react";

/* ── Fix default marker icons ── */
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:       "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

/* Severity-colored marker icons */
function makeMarker(color) {
  return new L.DivIcon({
    className: "",
    html: `<div style="
      width:28px;height:28px;
      background:${color};
      border:3px solid white;
      border-radius:50% 50% 50% 0;
      transform:rotate(-45deg);
      box-shadow:0 2px 8px rgba(0,0,0,0.3);
    "></div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 28],
    popupAnchor: [0, -32],
  });
}

const SEVERITY_COLORS = {
  critical: "#DC2626",
  high:     "#EA580C",
  medium:   "#D97706",
  low:      "#2563EB",
};

const STATUS_BADGE = {
  pending:     { label: "Pending",     bg: "#FEF3C7", color: "#B45309" },
  in_progress: { label: "In Progress", bg: "#DBEAFE", color: "#1D4ED8" },
  resolved:    { label: "Resolved",    bg: "#DCFCE7", color: "#166534" },
  rejected:    { label: "Rejected",    bg: "#FEE2E2", color: "#B91C1C" },
};

/* Helper to fly map to India on first load */
function IndiaFocus() {
  const map = useMap();
  useEffect(() => {
    map.setView([20.5937, 78.9629], 5);
  }, [map]);
  return null;
}

export default function MapViewPage() {
  const [issues,  setIssues]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter,  setFilter]  = useState("all");
  const [counts,  setCounts]  = useState({});

  const loadIssues = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get("/issues/public?limit=200");
      const data = Array.isArray(res.data) ? res.data : [];
      setIssues(data.filter((i) => i.latitude && i.longitude));
      const c = {};
      data.forEach((i) => { c[i.severity] = (c[i.severity] || 0) + 1; });
      setCounts(c);
    } catch {
      setIssues([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadIssues(); }, [loadIssues]);

  const displayed = filter === "all" ? issues : issues.filter((i) => i.severity === filter);

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-8 h-8 rounded-lg bg-blue-900 flex items-center justify-center">
            <MapPin size={16} className="text-white" />
          </div>
          <h1 style={{ fontFamily: "Rajdhani", fontWeight: 700, fontSize: "1.6rem", color: "#0B3D91", letterSpacing: "0.04em", textTransform: "uppercase" }}>
            Live Issue Map
          </h1>
        </div>
        <p className="text-sm text-slate-500 ml-10.5">
          Real-time geospatial view of all reported civic complaints across the municipality.
        </p>
        <div className="tricolor-strip w-24 mt-3 rounded-full" />
      </div>

      {/* Filter + stats bar */}
      <div className="card-gov p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <Filter size={14} className="text-slate-400" />
          {[
            { key: "all",      label: "All Issues",    color: "#0B3D91" },
            { key: "critical", label: "Critical",      color: "#DC2626" },
            { key: "high",     label: "High",          color: "#EA580C" },
            { key: "medium",   label: "Medium",        color: "#D97706" },
            { key: "low",      label: "Low",           color: "#2563EB" },
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
              style={{
                background: filter === f.key ? f.color : "#F1F5F9",
                color:      filter === f.key ? "white"  : "#475569",
                border:     `1.5px solid ${filter === f.key ? f.color : "#e2e8f0"}`,
              }}
            >
              {f.label}
              {f.key !== "all" && counts[f.key] ? ` (${counts[f.key]})` : ""}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500">{displayed.length} issue{displayed.length !== 1 ? "s" : ""} on map</span>
          <button
            onClick={loadIssues}
            disabled={loading}
            className="btn-gov-primary text-xs px-3 py-1.5 flex items-center gap-1.5"
          >
            <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
            {loading ? "Loading…" : "Refresh"}
          </button>
        </div>
      </div>

      {/* Map */}
      <div className="card-gov overflow-hidden" style={{ padding: 0 }}>
        {/* Legend */}
        <div className="flex items-center gap-4 px-4 py-3 border-b border-slate-100 bg-slate-50 flex-wrap">
          {Object.entries(SEVERITY_COLORS).map(([sev, color]) => (
            <div key={sev} className="flex items-center gap-1.5 text-xs text-slate-600">
              <div className="w-3 h-3 rounded-full" style={{ background: color }} />
              <span className="capitalize">{sev}</span>
            </div>
          ))}
          <span className="text-xs text-slate-400 ml-auto">Click a marker for details</span>
        </div>

        <MapContainer
          style={{ height: "540px", width: "100%" }}
          center={[20.5937, 78.9629]}
          zoom={5}
          scrollWheelZoom={true}
          key="india-map"
        >
          <IndiaFocus />
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          />

          {displayed.map((issue) => {
            const color = SEVERITY_COLORS[issue.severity] || "#64748B";
            const badge = STATUS_BADGE[issue.status] || STATUS_BADGE.pending;
            return (
              <Marker
                key={issue.id}
                position={[parseFloat(issue.latitude), parseFloat(issue.longitude)]}
                icon={makeMarker(color)}
              >
                <Popup maxWidth={260}>
                  <div style={{ fontFamily: "Inter, sans-serif", minWidth: "200px" }}>
                    <p style={{ fontWeight: 700, fontSize: "0.85rem", color: "#0B3D91", marginBottom: "4px" }}>
                      {issue.title}
                    </p>
                    <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "6px" }}>
                      <span style={{ background: badge.bg, color: badge.color, padding: "2px 8px", borderRadius: "999px", fontSize: "0.7rem", fontWeight: 600 }}>
                        {badge.label}
                      </span>
                      <span style={{ background: `${color}15`, color, padding: "2px 8px", borderRadius: "999px", fontSize: "0.7rem", fontWeight: 600 }}>
                        {issue.severity?.toUpperCase()}
                      </span>
                    </div>
                    {issue.description && (
                      <p style={{ fontSize: "0.75rem", color: "#64748b", marginBottom: "6px", lineHeight: 1.4 }}>
                        {issue.description.slice(0, 100)}{issue.description.length > 100 ? "…" : ""}
                      </p>
                    )}
                    {issue.address && (
                      <p style={{ fontSize: "0.7rem", color: "#94a3b8" }}>📍 {issue.address.slice(0, 80)}</p>
                    )}
                    <a
                      href={`/issue/${issue.id}`}
                      style={{ display: "block", marginTop: "8px", fontSize: "0.75rem", color: "#0B3D91", fontWeight: 600, textDecoration: "none" }}
                    >
                      View Full Details →
                    </a>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>

      {/* No issues message */}
      {!loading && displayed.length === 0 && (
        <div className="card-gov p-10 text-center">
          <AlertCircle size={36} className="text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">No issues found on map</p>
          <p className="text-slate-400 text-sm mt-1">
            {filter !== "all" ? "Try changing the severity filter." : "Issues with GPS coordinates will appear here."}
          </p>
        </div>
      )}
    </div>
  );
}
