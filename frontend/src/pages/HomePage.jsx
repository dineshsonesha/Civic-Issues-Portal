import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, MapPin, Clock, TrendingUp, AlertCircle, Plus, BarChart3, Star } from "lucide-react";
import api from "../api/axios";
import heroImage from "../assets/homepage.png";
import citizenImage from "../assets/citizens_digital.png";
import roadImage from "../assets/road_before_after.png";
import happyCitizens from "../assets/happy_citizens.png";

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

      {/* ─── Modern Government Hero ────────────────────────────── */}
      <section className="relative bg-white pt-16 pb-20 lg:pt-24 lg:pb-32 border-b border-slate-200 overflow-hidden">
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Typography */}
            <div className="max-w-2xl text-center lg:text-left mx-auto lg:mx-0">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold tracking-wide mb-8 uppercase">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
                </span>
                Official Civic Redressal Portal
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.05] mb-6">
                Report issues. <br className="hidden lg:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-500">Demand action.</span>
              </h1>
              
              <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
                A unified platform connecting citizens directly with municipal authorities. Ensure accountability, track real-time progress, and help build a better community together.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/report" className="inline-flex justify-center items-center px-8 py-4 text-base font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-xl shadow-lg shadow-blue-700/20 transition-all hover:-translate-y-0.5">
                  <Plus size={20} className="mr-2" /> Report Civic Issue
                </Link>
                <Link to="/issues" className="inline-flex justify-center items-center px-8 py-4 text-base font-bold text-slate-700 bg-white border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 rounded-xl transition-all">
                  Browse Public Registry <ArrowRight size={20} className="ml-2" />
                </Link>
              </div>
              
              <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 pt-8 border-t border-slate-100">
                <div>
                  <p className="text-3xl font-extrabold text-slate-900">24/7</p>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">SLA Monitoring</p>
                </div>
                <div className="w-px h-12 bg-slate-200"></div>
                <div>
                  <p className="text-3xl font-extrabold text-slate-900 flex items-center gap-1">100<span className="text-blue-600">%</span></p>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">Transparency</p>
                </div>
              </div>
            </div>

            {/* Right Column: Visual Showcase */}
            <div className="relative mx-auto w-full max-w-lg lg:max-w-none lg:ml-8 mt-8 lg:mt-0">
              <div className="relative rounded-2xl bg-slate-900 shadow-2xl overflow-hidden border border-slate-800 aspect-square lg:aspect-[4/3]">
                <img src={heroImage} alt="Gov Portal Dashboard" className="w-full h-full object-cover opacity-90 scale-105" />
                
                {/* Overlay Dashboard Mockup elements */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
                
                <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-3">
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 flex gap-4 items-center transform hover:-translate-y-1 transition-transform">
                    <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center shrink-0 shadow-lg shadow-green-500/30">
                      <CheckCircle2 size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">Issue #8492 Resolved</p>
                      <p className="text-slate-300 text-xs mt-0.5">Pothole mapped and fixed on MG Road</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Decorative card */}
              <div className="absolute -left-6 top-1/4 bg-white rounded-xl shadow-xl border border-slate-100 p-4 hidden md:block w-48 animate-bounce" style={{animationDuration: '4s'}}>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                    <Clock size={16} />
                  </div>
                  <p className="text-xs font-bold text-slate-900">Live Update</p>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="w-2/3 h-full bg-amber-500 rounded-full"></div>
                </div>
                <p className="text-[10px] text-slate-500 mt-2 font-medium">Auto-assigned to worker</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── Stats ────────────────────────────────────────────── */}
      <section className="px-4">
        <div className="text-center mb-8">
          <h2 style={{ fontFamily: "Rajdhani", fontWeight: 700, fontSize: "2rem", color: "#0B3D91", textTransform: "uppercase", letterSpacing: "0.04em" }}>
            Platform Impact
          </h2>
          <div className="tricolor-strip w-24 mx-auto mt-4 rounded-full" />
        </div>
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {[...Array(5)].map((_, i) => <div key={i} className="skeleton h-32 rounded-xl" />)}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            <StatCard label="Total Issues"   value={stats.total}            icon={AlertCircle}   colorClass="blue"    />
            <StatCard label="Resolved"       value={stats.resolved}         icon={CheckCircle2}  colorClass="green"   />
            <StatCard label="In Progress"    value={stats.open}             icon={Clock}         colorClass="saffron" />
            <StatCard label="Resolution"     value={`${stats.resolution_rate}%`} icon={TrendingUp} colorClass="blue"  />
            <StatCard label="Avg Rating"     value={stats.average_rating?.toFixed(1) || "0.0"} icon={Star} colorClass="saffron" />
          </div>
        )}
      </section>

      {/* ─── Categories ───────────────────────────────────────── */}
      <section className="px-4 bg-slate-50 py-12 rounded-3xl mt-4">
        <div className="text-center mb-10">
          <h2 style={{ fontFamily: "Rajdhani", fontWeight: 700, fontSize: "2rem", color: "#0B3D91", textTransform: "uppercase", letterSpacing: "0.04em" }}>
            Report by Category
          </h2>
          <div className="tricolor-strip w-24 mx-auto mt-4 rounded-full" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {CATEGORY_ITEMS.map((cat) => (
            <Link
              key={cat.name}
              to={`/issues?category=${cat.name.toLowerCase()}`}
              className="card-gov p-6 text-center flex flex-col items-center gap-4 transition-transform hover:-translate-y-1 hover:shadow-lg"
              style={{ borderBottom: `4px solid ${cat.color}` }}
            >
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-1 shadow-sm border border-slate-100" style={{ background: cat.bg }}>
                {cat.icon}
              </div>
              <span className="text-sm font-bold text-slate-800 uppercase tracking-tight">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ─── Recent Issues ────────────────────────────────────── */}
      <section className="px-4 mt-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 style={{ fontFamily: "Rajdhani", fontWeight: 700, fontSize: "2rem", color: "#0B3D91", textTransform: "uppercase", letterSpacing: "0.04em" }}>
              Recent Reports
            </h2>
            <div className="tricolor-strip w-24 mt-4 rounded-full" />
          </div>
          <Link to="/issues" className="hidden md:flex items-center gap-1.5 text-sm font-bold text-blue-900 border border-blue-900/20 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors">
            View All Reports <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => <div key={i} className="skeleton h-[340px] rounded-2xl" />)}
          </div>
        ) : recentIssues.length === 0 ? (
          <div className="card-gov p-16 text-center empty-state border-dashed border-2">
            <AlertCircle size={56} className="empty-state-icon mx-auto mb-4" />
            <p className="text-xl font-bold text-slate-700 mb-2">No reports yet</p>
            <p className="text-slate-500 text-base mb-6 max-w-md mx-auto">Be the first to report a civic issue in your area and help improve the community.</p>
            <Link to="/report" className="btn-gov-primary px-6 py-3">Create First Report</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentIssues.slice(0,3).map((issue) => (
              <Link key={issue.id} to={`/issue/${issue.id}`} className="card-gov p-0 overflow-hidden group flex flex-col h-full rounded-2xl border border-slate-200">
                {issue.image ? (
                  <div className="h-48 overflow-hidden bg-slate-100 relative">
                    <img
                      src={issue.image.startsWith("http") ? issue.image : `${import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:5000"}/uploads/${issue.image}`}
                      alt={issue.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>
                ) : (
                  <div className="h-48 bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center relative border-b border-slate-100">
                    <BarChart3 size={48} className="text-slate-300" />
                  </div>
                )}
                
                <div className="p-6 flex flex-col flex-1 relative bg-white">
                  <div className="absolute -top-5 left-6 shadow-md border-2 border-white rounded-full">
                     <span className={`badge-status shadow-sm ${getStatusClass(issue.status)} px-3 py-1 font-bold`}>
                      {issue.status?.replace(/_/g, " ")}
                     </span>
                  </div>
                  
                  <div className="mt-4 flex flex-col h-full">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="text-lg font-bold text-slate-800 line-clamp-1 group-hover:text-blue-700 transition-colors" title={issue.title}>{issue.title}</h3>
                    </div>
                    
                    <p className="text-sm text-slate-500 line-clamp-2 mb-4 flex-1 leading-relaxed">{issue.description}</p>
                    
                    <div className="flex items-center justify-between text-xs font-medium text-slate-400 pt-4 border-t border-slate-100 mt-auto">
                      <div className="flex items-center gap-1.5 max-w-[65%] text-slate-500">
                        <MapPin size={14} className="text-blue-600 flex-shrink-0" />
                        <span className="truncate">{issue.location || "Location not specified"}</span>
                      </div>
                      <span className="flex-shrink-0">{new Date(issue.created_at).toLocaleDateString("en-US", { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
        <div className="text-center mt-8 md:hidden">
          <Link to="/issues" className="btn-gov-secondary w-full py-3">View All Reports</Link>
        </div>
      </section>

      {/* ─── Citizen Impact & Before/After ────────────────────── */}
      <section className="px-4 py-8 mt-6">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 border border-green-200 rounded-full text-xs font-bold tracking-wide uppercase">
                <CheckCircle2 size={14} /> Real Impact
              </div>
              <h2 style={{ fontFamily: "Rajdhani", fontWeight: 700, fontSize: "clamp(2rem,4vw,2.5rem)", color: "#0B3D91", letterSpacing: "0.02em", lineHeight: 1.1 }}>
                Transforming Your Community Together
              </h2>
              <p className="text-slate-500 text-base md:text-lg leading-relaxed">
                A professional grievance platform ensuring every complaint is recorded, tracked, and resolved with absolute government accountability. See the visible change your reports bring.
              </p>
              
              <div className="space-y-4 pt-2">
                {[
                  "Transparent status timelines updated instantly",
                  "Direct coordination with municipal authorities",
                  "Verified photographic proof of resolution",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-4 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 text-green-600">
                      <CheckCircle2 size={16} />
                    </div>
                    <span className="text-slate-700 font-medium text-sm md:text-base">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="order-1 lg:order-2 space-y-6">
              <div className="rounded-2xl overflow-hidden shadow-2xl relative border-4 border-white group">
                <img
                  src={roadImage}
                  alt="Before and after road repair"
                  className="w-full h-[300px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                  <div className="bg-white/20 backdrop-blur-md self-start border border-white/30 text-white text-xs font-bold px-3 py-1 rounded-full mb-2">
                    Issue #CIV-30492
                  </div>
                  <h3 className="text-white text-xl font-bold">Main Street Pothole Repair</h3>
                  <p className="text-white/80 text-sm mt-1">Resolved in 48 hours</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <img src={happyCitizens} alt="Happy citizens" className="rounded-2xl h-[160px] w-full object-cover shadow-lg border-2 border-white" />
                <div className="bg-saffron rounded-2xl p-6 text-white flex flex-col justify-center shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-20"><TrendingUp size={64}/></div>
                  <p className="font-bold text-4xl" style={{ fontFamily: "Rajdhani" }}>24/7</p>
                  <p className="font-medium mt-1">Active Monitoring & Support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ──────────────────────────────────────────────── */}
      <section className="px-4 pb-12">
        <div className="hero-gov rounded-3xl py-16 px-6 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10" style={{ backgroundImage: `url(${heroImage})`, backgroundSize: "cover", backgroundPosition: "center" }} />
          <div className="absolute inset-0 bg-[#0B3D91]/90" />
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 style={{ fontFamily: "Rajdhani", fontWeight: 800, fontSize: "clamp(2rem,4vw,3rem)", color: "white", letterSpacing: "0.01em" }}>
              Make Your Voice Heard
            </h2>
            <div className="tricolor-strip w-24 mx-auto mt-4 mb-6 rounded-full" />
            <p className="text-blue-100/90 text-lg md:text-xl mt-3 mb-10 leading-relaxed font-light">
              Noticed a problem in your community? Don't wait — report it now and be a catalyst for positive change in your city.
            </p>
            <Link to="/report" className="btn-gov-white px-8 py-4 text-lg font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all inline-flex items-center">
              <Plus size={20} className="mr-2" /> Report an Issue Now
            </Link>
          </div>
        </div>
      </section>

      {/* Footer banner */}
      <div className="py-4 text-center text-xs md:text-sm font-medium tracking-wide flex items-center justify-center gap-2 border-t border-slate-200" style={{ color: "#64748b" }}>
        <span>🇮🇳</span> 
        Supporting Citizen Empowerment &amp; Transparent Governance 
        <span className="hidden md:inline text-slate-300">|</span> 
        <span className="hidden md:inline">Last updated: {new Date().toLocaleDateString("en-IN")}</span>
      </div>
    </div>
  );
}
