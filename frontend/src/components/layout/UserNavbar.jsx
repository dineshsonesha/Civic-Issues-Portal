import { Bell, ChevronDown, LogOut, Menu, MapPin, Plus, Home, FileText, Clock, X, Shield, ClipboardList } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import api from "../../api/axios";

const publicItems = [
  { label: "Home",          to: "/",             icon: Home },
  { label: "Explore Issues",to: "/issues",       icon: FileText },
  { label: "Map View",      to: "/map",          icon: MapPin },
  { label: "Updates",       to: "/notifications",icon: Clock },
];

const privateItems = [
  { label: "Dashboard",     to: "/",             icon: Home },
  { label: "Explore Issues",to: "/issues",       icon: FileText },
  { label: "Map View",      to: "/map",          icon: MapPin },
  { label: "My Complaints", to: "/my-issues",    icon: ClipboardList },
];

function GovEmblem() {
  return (
    <div className="flex items-center gap-3">
      <div
        className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full text-2xl"
        style={{ background: "linear-gradient(135deg, #0B3D91, #1A5BB5)", boxShadow: "0 2px 8px rgba(11,61,145,0.3)" }}
        aria-label="Government Emblem"
      >
        ⚖️
      </div>
      <div className="hidden sm:flex flex-col leading-tight">
        <span style={{ fontFamily: "Rajdhani, sans-serif", fontWeight: 700, fontSize: "1.05rem", color: "#0B3D91", letterSpacing: "0.04em" }}>
          CIVIC GRIEVANCE PORTAL
        </span>
        <span style={{ fontSize: "0.68rem", color: "#64748b", letterSpacing: "0.05em", fontWeight: 500 }}>
          Ministry of Urban Development, Govt. of India
        </span>
      </div>
    </div>
  );
}

export default function UserNavbar() {
  const { user, clerkUser, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [notificationItems, setNotificationItems] = useState([]);
  const notificationRef = useRef(null);
  const userMenuRef = useRef(null);

  const items = user ? privateItems : publicItems;

  useEffect(() => {
    const loadUpdates = async () => {
      try {
        const res = await api.get("/issues/public", { params: { sort_by: "newest" } });
        const all = Array.isArray(res.data) ? res.data : [];
        const updates = all
          .filter((item) => item.status === "resolved" || item.status === "in_progress")
          .slice(0, 5)
          .map((item) => ({
            id: item.id,
            title: item.title,
            status: item.status,
            updatedAt: item.updated_at || item.created_at,
          }));
        setNotificationItems(updates);
      } catch {
        setNotificationItems([]);
      }
    };
    loadUpdates();
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notificationRef.current && !notificationRef.current.contains(e.target)) setShowNotifications(false);
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) setShowUserMenu(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const userDisplayName = useMemo(() => user?.name?.split(" ")?.[0] || "Citizen", [user?.name]);

  const onLogout = async () => {
    await logout();
    navigate("/");
    setShowUserMenu(false);
  };

  const statusColors = {
    pending:     "bg-amber-100 text-amber-800",
    in_progress: "bg-blue-100 text-blue-800",
    resolved:    "bg-green-100 text-green-800",
  };

  return (
    <>
      {/* ─── Government Top Strip ─────────────────────────────── */}
      <div className="gov-top-strip">
        <div className="section-container flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs">
            <span>🇮🇳 Government of India</span>
            <span className="hidden sm:inline text-white/30">|</span>
            <span className="hidden sm:inline">Ministry of Urban Development</span>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="hidden md:flex items-center gap-1">
              <Shield size={11} className="text-green-400" />
              <span>Secure Portal</span>
            </span>
            <span className="hidden sm:inline text-white/30">|</span>
            <span className="flex items-center gap-1">
              📞 <span>1800-CIVIC-GOV</span>
            </span>
          </div>
        </div>
      </div>

      {/* ─── Tricolor strip ───────────────────────────────────── */}
      <div className="tricolor-strip" />

      {/* ─── Main Navbar ──────────────────────────────────────── */}
      <header className="sticky top-0 z-40 bg-white shadow-sm border-b border-slate-200">
        <div className="section-container">
          <div className="flex items-center justify-between py-3">

            {/* Logo */}
            <Link to="/" aria-label="Home">
              <GovEmblem />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) =>
                      `group flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        isActive
                          ? "bg-blue-50 text-blue-900"
                          : "text-slate-600 hover:bg-slate-50 hover:text-blue-900"
                      }`
                    }
                  >
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>

            {/* Right Section */}
            <div className="flex items-center gap-2">

              {/* Report Issue CTA — desktop */}
              {user && (
                <Link to="/report" className="hidden md:inline-flex btn-gov-primary text-sm">
                  <Plus size={15} />
                  Report Issue
                </Link>
              )}

              {/* Notifications */}
              {user && (
                <div ref={notificationRef} className="relative">
                  <button
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="relative flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition-colors"
                    aria-label="Notifications"
                  >
                    <Bell size={17} />
                    {notificationItems.length > 0 && (
                      <span className="notif-badge">{notificationItems.length}</span>
                    )}
                  </button>

                  {showNotifications && (
                    <div className="absolute right-0 top-12 w-96 bg-white rounded-xl border border-slate-200 shadow-xl animate-slide-down z-50">
                      <div className="bg-blue-900 rounded-t-xl px-4 py-3 flex items-center justify-between">
                        <h3 className="font-semibold text-white text-sm">Recent Updates</h3>
                        <Link
                          to="/notifications"
                          onClick={() => setShowNotifications(false)}
                          className="text-xs text-blue-200 hover:text-white transition-colors"
                        >
                          View All →
                        </Link>
                      </div>
                      <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                        {notificationItems.length === 0 ? (
                          <div className="px-4 py-8 text-center text-sm text-slate-500">
                            No recent updates
                          </div>
                        ) : (
                          notificationItems.map((item) => (
                            <Link
                              key={item.id}
                              to={`/issue/${item.id}`}
                              onClick={() => setShowNotifications(false)}
                              className="block px-4 py-3 hover:bg-slate-50 transition-colors"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex-1 min-w-0">
                                  <p className="font-medium text-sm text-slate-800">Issue #{item.id}</p>
                                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{item.title}</p>
                                </div>
                                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full shrink-0 ${statusColors[item.status] || "bg-slate-100 text-slate-700"}`}>
                                  {item.status.replace(/_/g, " ")}
                                </span>
                              </div>
                            </Link>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Auth Section */}
              {!user ? (
                <div className="hidden md:flex items-center gap-2">
                  <Link to="/login" className="btn-gov-secondary text-sm">Login</Link>
                  <Link to="/register" className="btn-gov-primary text-sm">Register</Link>
                </div>
              ) : (
                <div ref={userMenuRef} className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 transition-colors"
                  >
                    {clerkUser?.imageUrl ? (
                      <img src={clerkUser.imageUrl} alt="Profile" className="w-7 h-7 rounded-full object-cover ring-2 ring-blue-900/20" />
                    ) : (
                      <div className="w-7 h-7 rounded-full bg-blue-900 text-white flex items-center justify-center text-xs font-bold">
                        {userDisplayName[0]?.toUpperCase()}
                      </div>
                    )}
                    <span className="hidden sm:inline text-sm font-medium text-slate-800">{userDisplayName}</span>
                    <ChevronDown size={14} className={`text-slate-500 transition-transform ${showUserMenu ? "rotate-180" : ""}`} />
                  </button>

                  {showUserMenu && (
                    <div className="absolute right-0 top-12 w-52 bg-white rounded-xl border border-slate-200 shadow-xl animate-slide-down z-50 overflow-hidden">
                      <div className="px-4 py-3 bg-blue-50 border-b border-blue-100">
                        <p className="text-sm font-semibold text-blue-900">{user?.name}</p>
                        <p className="text-xs text-slate-500 mt-0.5 truncate">{user?.email}</p>
                      </div>
                      <Link to="/my-issues" onClick={() => setShowUserMenu(false)}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors">
                        <FileText size={15} /> My Complaints
                      </Link>
                      <button onClick={onLogout}
                        className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors border-t border-slate-100">
                        <LogOut size={15} /> Logout
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setOpen(!open)}
                className="lg:hidden flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
                aria-label={open ? "Close menu" : "Open menu"}
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ─── Mobile Menu Overlay ──────────────────────────────── */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-30 bg-black/40" onClick={() => setOpen(false)} />
      )}
      <div
        className={`lg:hidden fixed top-0 left-0 bottom-0 z-40 w-72 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Mobile menu header */}
        <div className="bg-blue-900 px-4 py-4 flex items-center justify-between">
          <span style={{ fontFamily: "Rajdhani, sans-serif", fontWeight: 700, fontSize: "1rem", color: "white", letterSpacing: "0.04em" }}>
            CIVIC PORTAL
          </span>
          <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white">
            <X size={20} />
          </button>
        </div>
        <div className="tricolor-strip" />

        <nav className="p-4 flex flex-col gap-1">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    isActive ? "bg-blue-50 text-blue-900" : "text-slate-700 hover:bg-slate-50"
                  }`
                }
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-slate-100 p-4">
          {!user ? (
            <div className="flex flex-col gap-2">
              <Link to="/login" onClick={() => setOpen(false)} className="btn-gov-secondary text-sm w-full justify-center">Login</Link>
              <Link to="/register" onClick={() => setOpen(false)} className="btn-gov-primary text-sm w-full justify-center">Register</Link>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <Link to="/report" onClick={() => setOpen(false)} className="btn-gov-saffron text-sm w-full justify-center">
                <Plus size={15} /> Report Issue
              </Link>
              <button onClick={() => { onLogout(); setOpen(false); }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-red-600 border border-red-200 hover:bg-red-50 transition-colors">
                <LogOut size={15} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
