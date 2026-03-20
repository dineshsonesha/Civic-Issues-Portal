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
      <div className="h-20 border-b border-slate-200 flex items-center px-6 mb-8 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-blue-900 text-white font-bold flex items-center justify-center text-sm shadow-md">
            ⚙️
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500 leading-tight">Government</p>
            <p className="text-sm font-bold text-slate-900 leading-tight">Admin Panel</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto custom-scrollbar">
        {items.map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            end={item.to === "/admin"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm group ${
                isActive
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                  : "text-slate-500 hover:bg-slate-100/80 hover:text-slate-800"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon size={20} className={`shrink-0 ${isActive ? "text-white" : "text-slate-400 group-hover:text-blue-600"}`} />
                <span>{item.label}</span>
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white opacity-80" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User Profile / Logout */}
      <div className="p-4 border-t border-slate-200 shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 shrink-0 rounded-full bg-blue-100 text-blue-900 flex items-center justify-center font-bold text-sm ring-2 ring-white shadow-sm">
              {(user?.name || "A")[0].toUpperCase()}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-bold text-neutral-900 leading-tight truncate">{user?.name || "Admin"}</span>
              <span className="text-xs text-neutral-500 leading-tight truncate">{user?.email || "admin@civic.gov"}</span>
            </div>
          </div>
          <button
            onClick={onLogout}
            title="Logout"
            className="p-2 ml-2 shrink-0 text-slate-400 hover:text-red-600 hover:bg-red-50 border border-transparent hover:border-red-100 rounded-lg transition-all"
          >
            <LogOut size={18} />
          </button>
        </div>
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
