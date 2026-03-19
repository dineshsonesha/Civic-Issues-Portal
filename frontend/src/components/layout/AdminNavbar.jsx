import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { LogOut, Menu, X, Bell, BarChart3, Users, FileText, MessageSquare, ShieldCheck, RefreshCcw, AlertTriangle } from "lucide-react";
import { useState, useRef } from "react";

export function AdminNavbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen]   = useState(false);
  const notifRef = useRef(null);

  const handleLogout = () => { logout(); navigate("/login"); };

  const adminLinks = [
    { to: "/admin",           label: "Dashboard", icon: BarChart3 },
    { to: "/admin/issues",    label: "Issues",    icon: FileText },
    { to: "/admin/users",     label: "Users",     icon: Users },
    { to: "/admin/escalation",label: "Escalation",icon: AlertTriangle },
    { to: "/admin/reports",   label: "Reports",   icon: MessageSquare },
  ];

  return (
    <>
      {/* Govt top strip */}
      <div className="gov-top-strip">
        <div className="flex justify-between items-center max-w-full px-6">
          <span className="text-xs">🛡️ Admin Control Panel · Civic Grievance Portal · Govt. of India</span>
          <span className="text-xs hidden sm:inline">Last refreshed: {new Date().toLocaleTimeString("en-IN")}</span>
        </div>
      </div>
      <div className="tricolor-strip" />

      {/* Main bar */}
      <nav className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-full px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/admin" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg,#0B3D91,#1A5BB5)" }}>
              <ShieldCheck size={20} className="text-white" />
            </div>
            <div className="hidden sm:block">
              <p style={{ fontFamily: "Rajdhani, sans-serif", fontWeight: 700, fontSize: "0.95rem", color: "#0B3D91", letterSpacing: "0.05em" }}>
                ADMIN PANEL
              </p>
              <p className="text-xs text-slate-400" style={{ fontSize: "0.65rem", letterSpacing: "0.04em" }}>Civic Grievance Management</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {adminLinks.map((link) => {
              const isActive = location.pathname === link.to || location.pathname.startsWith(link.to + "/");
              const Icon = link.icon;
              return (
                <Link key={link.to} to={link.to}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive ? "bg-blue-50 text-blue-900" : "text-slate-600 hover:bg-slate-50 hover:text-blue-900"
                  }`}
                >
                  <Icon size={15} /> {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            {/* Notification bell */}
            <div ref={notifRef} className="relative hidden sm:block">
              <button onClick={() => setNotifOpen(!notifOpen)}
                className="relative w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors">
                <Bell size={16} />
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 border border-white" />
              </button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 animate-slide-down z-50">
                  <div className="px-4 py-3 bg-blue-900 rounded-t-xl">
                    <p className="text-sm font-semibold text-white">Admin Notifications</p>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {[
                      { label: "⚠️ Urgent Issue Reported", desc: "Public safety issue pending review", time: "5 min ago", color: "#dc2626" },
                      { label: "📊 Daily Report Ready", desc: "Today's statistics available", time: "2 hrs ago", color: "#D97706" },
                      { label: "✅ Issue Resolved", desc: "Water issue #4521 closed", time: "1 day ago", color: "#138808" },
                    ].map((n) => (
                      <div key={n.label} className="px-4 py-3 hover:bg-slate-50 cursor-pointer" style={{ borderLeft: `3px solid ${n.color}` }}>
                        <p className="text-sm font-semibold text-slate-800">{n.label}</p>
                        <p className="text-xs text-slate-500">{n.desc}</p>
                        <p className="text-xs text-slate-400 mt-1">{n.time}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User badge */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-50 border border-blue-200">
              <div className="w-7 h-7 rounded-full bg-blue-900 text-white flex items-center justify-center text-xs font-bold">
                {user?.name?.[0]?.toUpperCase() || "A"}
              </div>
              <div className="hidden md:block">
                <p className="text-xs font-semibold text-slate-800">{user?.name || "Admin"}</p>
                <p className="text-xs text-slate-400" style={{ fontSize: "0.65rem" }}>Administrator</p>
              </div>
            </div>

            <button onClick={handleLogout}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-red-600 hover:bg-red-50 border border-red-200 transition-colors text-xs font-semibold">
              <LogOut size={13} /> Logout
            </button>

            {/* Mobile toggle */}
            <button onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 shadow-md animate-slide-down">
            <div className="px-4 py-3 flex flex-col gap-1">
              {adminLinks.map((link) => {
                const isActive = location.pathname === link.to || location.pathname.startsWith(link.to + "/");
                const Icon = link.icon;
                return (
                  <Link key={link.to} to={link.to} onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      isActive ? "bg-blue-50 text-blue-900" : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <Icon size={16} /> {link.label}
                  </Link>
                );
              })}
              <button onClick={handleLogout}
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors border-t border-slate-100 mt-1">
                <LogOut size={16} /> Logout
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
