import { Link } from "react-router-dom";
import {
  Navigation2, BellRing, Gauge, LineChart, ThumbsUp, Camera,
  ArrowRight, Star, Zap, MapPin, CheckCircle, FileText, TrendingUp, Phone,
} from "lucide-react";
import heroGovImage from "../assets/hero_gov.png";
import citizensImage from "../assets/citizens_digital.png";

const STATS = [
  { value: "2,400+", label: "Issues Resolved",  icon: "✅", color: "#138808" },
  { value: "98%",    label: "Satisfaction Rate",  icon: "⭐", color: "#FF9933" },
  { value: "<48h",   label: "Avg. Resolution",    icon: "⚡", color: "#0B3D91" },
  { value: "50+",    label: "Wards Covered",       icon: "🗺️", color: "#DC2626" },
];

const FEATURES = [
  { icon: Navigation2, title: "Geo-tagged Reports",   desc: "Pin issues on an interactive map with exact GPS coordinates for instant civic team visibility.",         color: "#0B3D91" },
  { icon: BellRing,    title: "Real-time Tracking",   desc: "Monitor your complaint lifecycle — from submission to resolution — with transparent status updates.",   color: "#138808" },
  { icon: Gauge,       title: "Fast Response",         desc: "Municipal teams are notified instantly. Average resolution time under 48 hours across all categories.", color: "#FF9933" },
  { icon: LineChart,   title: "Analytics Dashboard",  desc: "Administrators access full analytics — trend charts, category breakdowns, and CSV data exports.",       color: "#7C3AED" },
  { icon: ThumbsUp,    title: "Community Upvotes",    desc: "Support neighbors' issues with upvotes. Higher community backing gets prioritized automatically.",      color: "#DC2626" },
  { icon: Camera,      title: "Photo Evidence",        desc: "Attach images to your complaint for faster verification and resolution by authorities.",                color: "#0891B2" },
];

const CATEGORIES = [
  { emoji: "🛣️",  label: "Potholes",       color: "#DC2626", bg: "#FEE2E2" },
  { emoji: "🗑️",  label: "Garbage",        color: "#D97706", bg: "#FEF3C7" },
  { emoji: "💧",  label: "Water Leakage",  color: "#0B3D91", bg: "#DBEAFE" },
  { emoji: "💡",  label: "Streetlights",   color: "#FF9933", bg: "#FFF3E0" },
  { emoji: "⚠️",  label: "Road Damage",   color: "#7C3AED", bg: "#EDE9FE" },
  { emoji: "🌊",  label: "Drainage",       color: "#138808", bg: "#DCFCE7" },
];

const STEPS = [
  { num: "01", title: "Create an Account", desc: "Register for free in under a minute. No paperwork, no waiting. Completely digital.", icon: FileText },
  { num: "02", title: "Report the Issue",  desc: "Fill in the details, attach a photo, pin location on map, and submit your complaint.", icon: MapPin },
  { num: "03", title: "Track Resolution",  desc: "Watch real-time status updates as authorities investigate and resolve your complaint.", icon: TrendingUp },
];

const TESTIMONIALS = [
  { name: "Priya Sharma", ward: "Ward 12, Delhi",  msg: "Reported a broken streetlight — fixed within 2 days! Incredibly easy to use.", rating: 5 },
  { name: "Rahul Menon",  ward: "Ward 7, Mumbai",  msg: "The pothole causing accidents for months got fixed after I reported here. Outstanding.", rating: 5 },
  { name: "Anita Joshi",  ward: "Ward 23, Jaipur", msg: "Finally a platform where citizens are actually heard. Resolved in 48 hours!", rating: 5 },
];


export default function LandingPage() {
  return (
    <div className="bg-white">

      {/* ─── Hero Section ────────────────────────────────────── */}
      <section className="hero-gov py-16 md:py-24">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <div className="animate-fade-in-up">
              {/* Official badge */}
              <div className="flex items-center gap-2 mb-6">
                <div
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold"
                  style={{ background: "rgba(255,153,51,0.18)", border: "1px solid rgba(255,153,51,0.5)", color: "#FFB36B", letterSpacing: "0.04em" }}
                >
                  🏛️ OFFICIAL CIVIC GRIEVANCE PORTAL · GOVT. OF INDIA
                </div>
              </div>

              <h1
                style={{ fontFamily: "Rajdhani, sans-serif", fontWeight: 800, fontSize: "clamp(2.4rem,5vw,3.8rem)", color: "white", lineHeight: 1.08, letterSpacing: "0.01em" }}
              >
                Your City.<br />
                <span style={{ color: "#FF9933", textShadow: "0 0 30px rgba(255,153,51,0.3)" }}>Your Voice.</span><br />
                Your Right.
              </h1>
              <p className="text-blue-100/80 text-lg mt-5 mb-8 leading-relaxed max-w-lg">
                Report civic issues directly to municipal authorities. Track complaints in real-time
                and help build a transparent, better-governed India.
              </p>

              <div className="flex flex-wrap gap-3 mb-8">
                <Link to="/register" className="btn-gov-white text-sm px-7 py-3">
                  <FileText size={16} /> Report an Issue
                </Link>
                <Link to="/login"
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-lg text-sm font-semibold text-white/90 hover:text-white transition-all"
                  style={{ background: "rgba(255,255,255,0.1)", border: "1.5px solid rgba(255,255,255,0.3)", backdropFilter: "blur(8px)" }}
                >
                  Sign In to Dashboard <ArrowRight size={16} />
                </Link>
              </div>

              {/* Trust badges row */}
              <div className="flex flex-wrap gap-3">
                {[
                  { icon: "🔒", text: "100% Secure" },
                  { icon: "🇮🇳", text: "Govt. Certified" },
                  { icon: "📱", text: "Mobile Ready" },
                  { icon: "⚡", text: "< 48h Response" },
                ].map((b) => (
                  <div key={b.text}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold"
                    style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.75)" }}
                  >
                    <span>{b.icon}</span> {b.text}
                  </div>
                ))}
              </div>

              {/* Inline stat counters */}
              <div className="grid grid-cols-4 gap-3 mt-8 pt-8 border-t border-white/10">
                {STATS.map((s) => (
                  <div key={s.label} className="text-center">
                    <p className="text-2xl font-black text-white" style={{ fontFamily: "Rajdhani", color: s.color !== '#0B3D91' ? s.color : '#7CB8FF' }}>{s.value}</p>
                    <p className="text-xs text-blue-100/60 mt-0.5 leading-tight">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative hidden lg:flex flex-col gap-4">
              <div className="absolute -inset-6 rounded-3xl opacity-15" style={{ background: "radial-gradient(ellipse,#FF9933 0%,transparent 70%)" }} />
              <img
                src={heroGovImage}
                alt="Smart City Government Portal"
                className="relative w-full rounded-2xl object-cover shadow-2xl"
                style={{ border: "2px solid rgba(255,255,255,0.15)", maxHeight: "420px" }}
              />
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl px-4 py-3 shadow-xl border border-slate-100">
                <p className="text-xs text-slate-500 font-medium">Avg. Resolution Time</p>
                <p className="text-2xl font-black" style={{ fontFamily: "Rajdhani", color: "#138808" }}>48h</p>
                <p className="text-xs text-green-600 font-semibold">↑ 94% faster this month</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tricolor divider */}
      <div className="tricolor-strip" />

      {/* ─── Stats Bar ──────────────────────────────────────── */}
      <section style={{ background: "#F8FAFC" }} className="py-10">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="card-gov p-5 text-center">
                <div className="text-4xl mb-2">{stat.icon}</div>
                <p className="text-3xl font-bold" style={{ fontFamily: "Rajdhani", color: stat.color }}>{stat.value}</p>
                <p className="text-xs text-slate-500 font-medium mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Features ───────────────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "#FF9933" }}>Platform Features</p>
            <h2 className="section-title">Everything you need to make change</h2>
            <p className="section-subtitle max-w-xl mx-auto">From reporting to resolution, we make civic engagement simple, transparent, and impactful for every Indian citizen.</p>
            <div className="tricolor-strip w-24 mx-auto mt-5 rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feat) => {
              const FeatIcon = feat.icon;
              return (
                <div key={feat.title} className="card-gov p-6 group">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                    style={{ background: `${feat.color}12`, border: `1.5px solid ${feat.color}25` }}>
                    <FeatIcon size={22} style={{ color: feat.color }} />
                  </div>
                  <h3 className="font-semibold text-slate-800 mb-2" style={{ fontFamily: "Rajdhani", fontSize: "1.05rem", letterSpacing: "0.02em" }}>
                    {feat.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Categories ─────────────────────────────────────── */}
      <section className="section-padding" style={{ background: "#F8FAFC" }}>
        <div className="section-container">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "#0B3D91" }}>Issue Categories</p>
            <h2 className="section-title">We cover every civic problem</h2>
            <div className="tricolor-strip w-24 mx-auto mt-5 rounded-full" />
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.label}
                to={`/issues?category=${cat.label.toLowerCase().replace(/ /g, "_")}`}
                className="flex flex-col items-center gap-2.5 p-4 rounded-xl border border-slate-200 bg-white text-center hover:shadow-md hover:-translate-y-1 transition-all"
                style={{ borderBottom: `2.5px solid ${cat.color}` }}
              >
                <span className="text-4xl" role="img" aria-label={cat.label}>{cat.emoji}</span>
                <span className="text-xs font-semibold text-slate-700">{cat.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How It Works ───────────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "#138808" }}>How It Works</p>
            <h2 className="section-title">Three simple steps</h2>
            <div className="tricolor-strip w-24 mx-auto mt-5 rounded-full" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {STEPS.map((step) => {
              const StepIcon = step.icon;
              return (
                <div key={step.num} className="card-gov p-8 relative overflow-hidden text-center">
                  <div
                    className="absolute top-4 right-5 text-6xl font-black select-none pointer-events-none"
                    style={{ color: "#0B3D91", opacity: 0.04, fontFamily: "Rajdhani" }}
                  >
                    {step.num}
                  </div>
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
                    style={{ background: "#E8F0FD", border: "1.5px solid #0B3D9125" }}>
                    <StepIcon size={26} style={{ color: "#0B3D91" }} />
                  </div>
                  <div className="text-xs font-bold text-orange-500 mb-2 uppercase tracking-widest">{step.num}</div>
                  <h3 className="font-bold text-slate-800 text-lg mb-2" style={{ fontFamily: "Rajdhani", letterSpacing: "0.02em" }}>
                    {step.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Citizens Image + Text ────────────────────────── */}
      <section className="section-padding" style={{ background: "#F8FAFC" }}>
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src={citizensImage}
                alt="Citizens using digital civic services"
                className="w-full rounded-2xl shadow-lg border border-slate-200 object-cover"
                style={{ maxHeight: "380px" }}
              />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#FF9933" }}>Citizen Empowerment</p>
              <h2 className="section-title mb-4">Built for Every Indian Citizen</h2>
              <p className="text-slate-500 leading-relaxed mb-6">
                A professional grievance platform ensuring every complaint is recorded, tracked, and resolved with full government accountability and transparency.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Transparent updates and live status timelines",
                  "Report from any device — mobile, tablet or desktop",
                  "Fast collaboration between citizens and administration",
                  "Secure, 100% government-certified platform",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-700 text-sm">
                    <CheckCircle size={17} className="shrink-0 mt-0.5" style={{ color: "#138808" }} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/register" className="btn-gov-primary">
                Register Now <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─────────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "#0B3D91" }}>Citizen Voice</p>
            <h2 className="section-title">Trusted by thousands of citizens</h2>
            <div className="tricolor-strip w-24 mx-auto mt-5 rounded-full" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(({ name, ward, msg, rating }) => (
              <div key={name} className="card-gov p-6 flex flex-col gap-3">
                <div className="flex gap-0.5">
                  {Array.from({ length: rating }).map((_, i) => (
                    <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed italic flex-1">"{msg}"</p>
                <div className="pt-3 border-t border-slate-100">
                  <p className="font-semibold text-slate-800 text-sm">{name}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <MapPin size={11} className="text-slate-400" />
                    <p className="text-slate-400 text-xs">{ward}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Banner ─────────────────────────────────────── */}
      <section className="section-padding hero-gov">
        <div className="section-container text-center">
          <div className="relative z-10">
            <h2
              style={{ fontFamily: "Rajdhani, sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem,4vw,3rem)", color: "white", letterSpacing: "0.01em" }}
            >
              Ready to make your city better?
            </h2>
            <p className="text-blue-100/75 mt-3 mb-8 max-w-xl mx-auto text-lg">
              Join thousands of active citizens. Registration is free, instant, and takes less than a minute.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/register" className="btn-gov-white px-8 py-3.5">
                <FileText size={17} /> Get Started Free
              </Link>
              <Link to="/issues"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg font-semibold text-white hover:text-white transition-all"
                style={{ background: "rgba(255,255,255,0.12)", border: "1.5px solid rgba(255,255,255,0.3)" }}
              >
                Browse Issues <ArrowRight size={16} />
              </Link>
            </div>

            {/* Contact strip */}
            <div className="mt-10 flex items-center justify-center gap-2 text-sm text-blue-200/70">
              <Phone size={14} />
              <span>Need help? Call our toll-free helpline:</span>
              <strong className="text-white">1800-CIVIC-GOV</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Last updated strip */}
      <div style={{ background: "#072C6E" }} className="py-2 px-4 text-center text-xs text-blue-300/60">
        🇮🇳 Supporting Citizen Empowerment &amp; Transparent Governance · Last updated: {new Date().toLocaleDateString("en-IN")}
      </div>
    </div>
  );
}
