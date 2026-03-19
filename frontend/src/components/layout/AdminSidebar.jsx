import { BarChart3, ClipboardList, LayoutDashboard, ShieldAlert, Users, LogOut, Menu } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";

const items = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/issues", label: "All Issues", icon: ClipboardList },
  { to: "/admin/assign", label: "Assign Issues", icon: ShieldAlert },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/reports", label: "Reports", icon: BarChart3 },
  { to: "/admin/escalation", label: "Escalations", icon: ShieldAlert },
];

export default function AdminSidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const onLogout = async () => {
    await logout();
    navigate("/admin/login");
  };

  const SidebarContent = () => (
    <>
      {/* Header */}
      <div className="mb-8 pb-6 border-b border-neutral-200">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-lg bg-blue-900 text-white font-bold flex items-center justify-center text-sm">
            ⚙️
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-600">Government</p>
            <p className="text-sm font-bold text-neural-900">Admin Panel</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="space-y-2 flex-1">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/admin"}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-sm transition-colors ${
                  isActive
                    ? "bg-blue-900 text-white"
                    : "text-neutral-700 hover:bg-neutral-100"
                }`
              }
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* User Info Card */}
      <div className="mt-8 pt-6 border-t border-neutral-200">
        <div className="card-base p-4 mb-4">
          <p className="font-semibold text-neutral-900 text-sm">{user?.name || "Administrator"}</p>
          <p className="text-xs text-neutral-600">{user?.email || "admin@civic.gov"}</p>
          <p className="text-xs text-green-700 font-medium mt-2 flex items-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            Online
          </p>
        </div>
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 btn-danger text-sm"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-72 flex-col border-r border-neutral-200 bg-white p-6 sticky top-0 h-screen overflow-y-auto">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="md:hidden fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-blue-900 text-white flex items-center justify-center shadow-lg"
      >
        <Menu size={24} />
      </button>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="fixed left-0 top-0 w-72 h-screen bg-white border-r border-neutral-200 p-6 overflow-y-auto flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <SidebarContent />
          </aside>
        </div>
      )}
    </>
  );
}
