import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { LayoutDashboard, LogOut, ShieldCheck, Menu, X, Plus, Bell, User } from "lucide-react";
import { useState, useRef } from "react";

export function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const notifRef = useRef(null);
  const userMenuRef = useRef(null);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const citizenLinks = [
    { to: "/", label: "Home"},
    { to: "/issues", label: "Browse Issues"},
    { to: "/report", label: "Report Issue", icon: <Plus size={18} /> },
    { to: "/dashboard", label: "My Issues"},
  ];

  const adminLinks = [
    { to: "/", label: "Home"},
    { to: "/admin", label: "Dashboard"},
  ];

  const links = user?.role === "admin" ? adminLinks : citizenLinks;

  // Close dropdowns on outside click
  const handleClickOutside = (e, ref, setter) => {
    if (ref.current && !ref.current.contains(e.target)) {
      setter(false);
    }
  };

  return (
    <>
      {/* Professional Top Bar */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white text-sm py-2 px-4">
        <div className="section-container flex justify-between items-center">
          <span>🇮🇳 Official Civic Grievance Portal | 24x7 Support: 1800-CIVIC-GOV</span>
          <span>Last Updated: {new Date().toLocaleDateString()}</span>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="sticky top-0 z-40 bg-white border-b-2 border-neutral-100 shadow-sm">
        <div className="section-container flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-lg">
              <ShieldCheck size={24} className="text-white" />
            </div>
            <div className="hidden sm:block">
              <h2 className="text-xl font-bold text-gray-900">CIVIC PORTAL</h2>
              <p className="text-xs text-gray-500">Citizen Grievance Management</p>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-2">
            {links.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 flex items-center gap-2 ${
                    isActive
                      ? "bg-blue-50 text-blue-900 border-b-2 border-blue-600"
                      : "text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                  }`}
                >
                  {link.icon}
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Notifications */}
            <div ref={notifRef} className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="relative p-2 text-gray-600 hover:bg-blue-50 hover:text-blue-900 rounded-lg transition-all"
              >
                <Bell size={22} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              
              {notifOpen && (
                <div
                  className="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-xl border border-neutral-200 animate-slide-down"
                  onMouseLeave={() => setNotifOpen(false)}
                >
                  <div className="p-4 border-b border-neutral-200 font-bold text-gray-900">Notifications</div>
                  <div className="p-3 space-y-2 max-h-64 overflow-y-auto">
                    <div className="p-3 bg-blue-50 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors">
                      <p className="text-sm font-medium text-gray-900">Issue Status Updated</p>
                      <p className="text-xs text-gray-600">Your pothole report is now in progress</p>
                      <p className="text-xs text-gray-400 mt-1">2 hours ago</p>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg cursor-pointer hover:bg-green-100 transition-colors">
                      <p className="text-sm font-medium text-gray-900">Issue Resolved</p>
                      <p className="text-xs text-gray-600">Water supply issue in your area has been fixed</p>
                      <p className="text-xs text-gray-400 mt-1">1 day ago</p>
                    </div>
                  </div>
                  <div className="p-3 border-t border-neutral-200 text-center">
                    <Link to="/notifications" className="text-sm text-blue-600 hover:text-blue-900 font-medium">
                      View All →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* User Menu */}
            <div ref={userMenuRef} className="relative hidden md:block">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-neutral-100 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold text-sm">
                  {user?.name?.[0]?.toUpperCase()}
                </div>
                <div className="text-left hidden sm:block">
                  <p className="text-sm font-semibold text-gray-900">{user?.name || "User"}</p>
                  <p className="text-xs text-gray-500">{user?.role === "admin" ? "Administrator" : "Citizen"}</p>
                </div>
              </button>

              {userMenuOpen && (
                <div
                  className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-neutral-200 animate-slide-down"
                  onMouseLeave={() => setUserMenuOpen(false)}
                >
                  <div className="p-4 border-b border-neutral-200">
                    <p className="font-semibold text-gray-900">{user?.name}</p>
                    <p className="text-xs text-gray-500">
                      {user?.role === "admin" ? "🛡️ Administrator" : "👤 Citizen Account"}
                    </p>
                  </div>
                  <div className="p-2 space-y-1">
                    <Link
                      to="/profile"
                      className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-900 rounded-lg transition-colors"
                    >
                      <User size={18} />
                      Profile Settings
                    </Link>
                    {user?.role === "admin" && (
                      <Link
                        to="/admin"
                        className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-900 rounded-lg transition-colors"
                      >
                        <ShieldCheck size={18} />
                        Admin Panel
                      </Link>
                    )}
                  </div>
                  <div className="p-2 border-t border-neutral-200">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium"
                    >
                      <LogOut size={18} />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-gray-700 hover:bg-neutral-100 rounded-lg transition-colors"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t-2 border-neutral-100 shadow-lg animate-slide-down">
            <div className="section-container py-4 space-y-2">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${
                    location.pathname === link.to
                      ? "bg-blue-50 text-blue-900 border-l-4 border-blue-600"
                      : "text-gray-700 hover:bg-blue-50"
                  }`}
                >
                  {link.icon}
                  {link.label}
                </Link>
              ))}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
