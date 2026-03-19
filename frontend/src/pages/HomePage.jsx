import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, MapPin, Clock, TrendingUp, AlertCircle, Plus, BarChart3, Star } from "lucide-react";
import api from "../api/axios";
import heroImage from "../assets/homepage.png";
import citizenImage from "../assets/citizens_digital.png";

const CATEGORY_ITEMS = [
  { name: "Roads",       icon: "🛣️", color: "#DC2626", bg: "#FEE2E2" },
  { name: "Water",       icon: "💧", color: "#0B3D91", bg: "#DBEAFE" },
  { name: "Safety",      icon: "🚨", color: "#7C3AED", bg: "#EDE9FE" },
  { name: "Electricity", icon: "⚡", color: "#FF9933", bg: "#FFF3E0" },
  { name: "Sanitation",  icon: "🧹", color: "#138808", bg: "#DCFCE7" },
  { name: "Parks",       icon: "🌳", color: "#0891B2", bg: "#CFFAFE" },
];

function getStatusClass(status) {
  switch (status) {
    case "resolved":    return "badge-resolved";
    case "in_progress": return "badge-in-progress";
    case "rejected":    return "badge-rejected";
    default:            return "badge-pending";
  }
}

function StatCard({ label, value, icon: Icon, colorClass, description }) {
  return (
    <div className={`stat-card ${colorClass} p-5`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">{label}</p>
          <p className="text-3xl font-bold text-slate-800" style={{ fontFamily: "Rajdhani" }}>{value}</p>
          {description && <p className="text-xs text-slate-400 mt-1">{description}</p>}
        </div>
        <div className="w-11 h-11 rounded-xl flex items-center justify-center"
          style={{ background: colorClass === 'blue' ? '#E8F0FD' : colorClass === 'green' ? '#DCFCE7' : colorClass === 'saffron' ? '#FFF3E0' : colorClass === 'red' ? '#FEE2E2' : '#F1F5F9' }}>
          <Icon size={22} style={{ color: colorClass === 'blue' ? '#0B3D91' : colorClass === 'green' ? '#138808' : colorClass === 'saffron' ? '#D97706' : colorClass === 'red' ? '#DC2626' : '#64748B' }} />
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [stats, setStats] = useState({ total: 0, resolved: 0, open: 0, resolution_rate: 0, average_rating: 0 });
  const [recentIssues, setRecentIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, issuesRes] = await Promise.all([
          api.get("/issues/public/stats"),
          api.get("/issues/public?limit=6&sort_by=newest"),
        ]);
        setStats(statsRes.data);
        setRecentIssues(Array.isArray(issuesRes.data) ? issuesRes.data : []);
      } catch { /* silently fail */ } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-10">

      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section className="hero-gov rounded-2xl overflow-hidden py-12 px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">
          <div>
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-5"
              style={{ background: "rgba(255,153,51,0.2)", border: "1px solid rgba(255,153,51,0.4)", color: "#FFB366" }}
            >
              🏛️ Public Service Platform · Govt. of India
            </div>
            <h1 style={{ fontFamily: "Rajdhani, sans-serif", fontWeight: 800, fontSize: "clamp(2rem,4vw,3rem)", color: "white", lineHeight: 1.1 }}>
              Report. Track.<br /><span style={{ color: "#FF9933" }}>Resolve.</span>
            </h1>
            <p className="text-blue-100/80 text-base mt-4 mb-7 leading-relaxed">
              Report civic issues in your community and help improve public services through transparent governance.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/report" className="btn-gov-white text-sm">
                <Plus size={16} /> Report New Issue
              </Link>
              <Link to="/issues"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white transition-all hover:text-white"
                style={{ background: "rgba(255,255,255,0.12)", border: "1.5px solid rgba(255,255,255,0.3)" }}
              >
                Browse Issues <ArrowRight size={15} />
              </Link>
            </div>

            {/* Mini feature badges */}
            <div className="grid grid-cols-3 gap-3 mt-8">
              {[
                { icon: CheckCircle2, label: "Simple Reporting", desc: "Photos & location in minutes" },
                { icon: TrendingUp,   label: "Live Progress",    desc: "Track from filing to closure" },
                { icon: AlertCircle,  label: "Transparency",     desc: "Full public issue visibility" },
              ].map(({ icon: Icon, label, desc }) => (
                <div key={label} className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)" }}>
                  <Icon size={17} className="text-blue-100 mb-1" />
                  <p className="text-white font-semibold text-xs">{label}</p>
                  <p className="text-blue-100/70 text-xs mt-0.5">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="absolute -inset-4 rounded-3xl opacity-15" style={{ background: "radial-gradient(ellipse,#FF9933 0%,transparent 70%)" }} />
            <img
              src={heroImage}
              alt="Citizens using civic portal"
              className="relative w-full rounded-2xl object-cover shadow-2xl"
              style={{ border: "2px solid rgba(255,255,255,0.15)", maxHeight: "380px" }}
            />
          </div>
        </div>
      </section>

      {/* ─── Stats ────────────────────────────────────────────── */}
      <section>
        <div className="text-center mb-7">
          <h2 style={{ fontFamily: "Rajdhani", fontWeight: 700, fontSize: "1.75rem", color: "#0B3D91", textTransform: "uppercase", letterSpacing: "0.04em" }}>
            Platform Statistics
          </h2>
          <p className="text-slate-500 text-sm mt-1">Real-time metrics of civic complaint resolution</p>
          <div className="tricolor-strip w-20 mx-auto mt-4 rounded-full" />
        </div>
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {[...Array(5)].map((_, i) => <div key={i} className="skeleton h-28 rounded-xl" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            <StatCard label="Total Issues"   value={stats.total}            icon={AlertCircle}   colorClass="blue"    description="Reports submitted" />
            <StatCard label="Resolved"       value={stats.resolved}         icon={CheckCircle2}  colorClass="green"   description="Successfully closed" />
            <StatCard label="Open Issues"    value={stats.open}             icon={Clock}         colorClass="saffron" description="In progress" />
            <StatCard label="Resolution %"   value={`${stats.resolution_rate}%`} icon={TrendingUp} colorClass="blue"  description="Success rate" />
            <StatCard label="Avg Rating"     value={stats.average_rating?.toFixed(1) || "0.0"} icon={Star} colorClass="saffron" description="Out of 5 stars" />
          </div>
        )}
      </section>

      {/* ─── Categories ───────────────────────────────────────── */}
      <section>
        <div className="text-center mb-7">
          <h2 style={{ fontFamily: "Rajdhani", fontWeight: 700, fontSize: "1.75rem", color: "#0B3D91", textTransform: "uppercase", letterSpacing: "0.04em" }}>
            Report by Category
          </h2>
          <div className="tricolor-strip w-20 mx-auto mt-4 rounded-full" />
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {CATEGORY_ITEMS.map((cat) => (
            <Link
              key={cat.name}
              to={`/issues?category=${cat.name.toLowerCase()}`}
              className="card-gov p-5 text-center flex flex-col items-center gap-2.5"
            >
              <div className="text-4xl">{cat.icon}</div>
              <span className="text-xs font-semibold text-slate-700">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ─── Recent Issues ────────────────────────────────────── */}
      <section>
        <div className="flex items-center justify-between mb-7">
          <div>
            <h2 style={{ fontFamily: "Rajdhani", fontWeight: 700, fontSize: "1.75rem", color: "#0B3D91", textTransform: "uppercase", letterSpacing: "0.04em" }}>
              Recent Reports
            </h2>
            <div className="tricolor-strip w-20 mt-3 rounded-full" />
          </div>
          <Link to="/issues" className="hidden md:flex items-center gap-1.5 text-sm font-semibold text-blue-900 hover:text-blue-700 transition-colors">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(6)].map((_, i) => <div key={i} className="skeleton h-72 rounded-xl" />)}
          </div>
        ) : recentIssues.length === 0 ? (
          <div className="card-gov p-12 text-center empty-state">
            <AlertCircle size={48} className="empty-state-icon" />
            <p className="text-lg font-semibold text-slate-700">No reports yet</p>
            <p className="text-slate-400 text-sm mt-1 mb-5">Be the first to report a civic issue in your area.</p>
            <Link to="/report" className="btn-gov-primary">Create First Report</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {recentIssues.map((issue) => (
              <Link key={issue.id} to={`/issue/${issue.id}`} className="card-gov overflow-hidden group">
                {issue.image_url ? (
                  <div className="h-44 overflow-hidden bg-slate-100">
                    <img
                      src={issue.image_url}
                      alt={issue.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ) : (
                  <div className="h-44 bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center">
                    <BarChart3 size={40} className="text-slate-300" />
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`badge-status ${getStatusClass(issue.status)}`}>
                      {issue.status?.replace(/_/g, " ")}
                    </span>
                    <span className="text-xs text-slate-400">{new Date(issue.created_at).toLocaleDateString("en-IN")}</span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-800 line-clamp-2 mb-1.5">{issue.title}</h3>
                  <p className="text-sm text-slate-500 line-clamp-2 mb-3">{issue.description}</p>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 pt-3 border-t border-slate-100">
                    <MapPin size={13} />
                    <span className="truncate">{issue.location || "Location not specified"}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
        <div className="text-center mt-5 md:hidden">
          <Link to="/issues" className="btn-gov-secondary">View All Reports</Link>
        </div>
      </section>

      {/* ─── CTA ──────────────────────────────────────────────── */}
      <section className="hero-gov rounded-2xl py-12 px-6 text-center">
        <h2 style={{ fontFamily: "Rajdhani", fontWeight: 800, fontSize: "clamp(1.6rem,3vw,2.4rem)", color: "white", letterSpacing: "0.01em" }}>
          Make Your Voice Heard
        </h2>
        <p className="text-blue-100/75 mt-3 mb-7 max-w-xl mx-auto">
          Have you noticed a problem in your community? Don't wait — report it now and be part of the solution.
        </p>
        <Link to="/report" className="btn-gov-white px-8 py-3.5">
          <Plus size={16} /> Report an Issue Now
        </Link>
      </section>

      {/* ─── Citizen Impact ───────────────────────────────────── */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center pb-4">
        <div>
          <h2 style={{ fontFamily: "Rajdhani", fontWeight: 700, fontSize: "1.85rem", color: "#0B3D91", letterSpacing: "0.02em" }}>
            Built for Every Citizen
          </h2>
          <p className="text-slate-500 mt-3 mb-5 leading-relaxed">
            A professional grievance platform ensuring every complaint is recorded, tracked, and resolved with government accountability.
          </p>
          <ul className="space-y-3">
            {[
              "Transparent updates and status timelines",
              "Easy reporting from mobile and desktop",
              "Fast collaboration between citizens and administration",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-slate-700 text-sm">
                <CheckCircle2 size={17} className="shrink-0 mt-0.5" style={{ color: "#138808" }} />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <img
            src={citizenImage}
            alt="Citizen engagement"
            className="w-full rounded-2xl border border-slate-200 object-cover shadow-lg"
            style={{ maxHeight: "320px" }}
          />
        </div>
      </section>

      {/* Footer banner */}
      <div className="rounded-xl py-3 px-4 text-center text-sm" style={{ background: "#0B3D91", color: "rgba(255,255,255,0.7)" }}>
        🇮🇳 Supporting Citizen Empowerment &amp; Transparent Governance &nbsp;|&nbsp; Last updated: {new Date().toLocaleDateString("en-IN")}
      </div>
    </div>
  );
}
