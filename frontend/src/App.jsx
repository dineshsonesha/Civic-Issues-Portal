import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider, useAuth } from "./context/AuthContext";
import UserLayout from "./components/layout/UserLayout";
import AdminLayout from "./components/layout/AdminLayout";
import LoginPage from "./pages/LoginPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import ExploreIssuesPage from "./pages/ExploreIssuesPage";
import MapViewPage from "./pages/MapViewPage";
import ReportIssuePage from "./pages/ReportIssuePage";
import MyIssuesPage from "./pages/MyIssuesPage";
import NotificationsPage from "./pages/NotificationsPage";
import IssueDetailPage from "./pages/IssueDetailPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import AllIssuesPage from "./pages/admin/AllIssuesPage";
import AssignIssuesPage from "./pages/admin/AssignIssuesPage";
import UsersManagementPage from "./pages/admin/UsersManagementPage";
import ReportsInsightsPage from "./pages/admin/ReportsInsightsPage";
import ComplaintEscalationPage from "./pages/admin/ComplaintEscalationPage";

function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading, isAdminMode } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center" style={{background:"#F8FAFC"}}><div className="text-center"><div className="w-8 h-8 border-2 border-blue-900/25 border-t-blue-900 rounded-full animate-spin mx-auto mb-3" /><p className="text-sm text-slate-500">Loading…</p></div></div>;
  if (!user) return <Navigate to={adminOnly ? "/admin/login" : "/login"} replace />;
  if (adminOnly && !isAdminMode) return <Navigate to="/" replace />;
  return children;
}

function PublicRoute({ children }) {
  const { user, loading, isAdminMode } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center" style={{background:"#F8FAFC"}}><div className="text-center"><div className="w-8 h-8 border-2 border-blue-900/25 border-t-blue-900 rounded-full animate-spin mx-auto mb-3" /><p className="text-sm text-slate-500">Loading…</p></div></div>;
  if (user) return <Navigate to={isAdminMode ? "/admin" : "/"} replace />;
  return children;
}

function AdminLoginRoute({ children }) {
  const { user, loading, isAdminMode } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center" style={{background:"#F8FAFC"}}><div className="text-center"><div className="w-8 h-8 border-2 border-blue-900/25 border-t-blue-900 rounded-full animate-spin mx-auto mb-3" /><p className="text-sm text-slate-500">Loading…</p></div></div>;
  if (user && isAdminMode) return <Navigate to="/admin" replace />;
  return children;
}

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <UserLayout>
            <HomePage />
          </UserLayout>
        }
      />
      <Route
        path="/issues"
        element={
          <UserLayout>
            <ExploreIssuesPage />
          </UserLayout>
        }
      />
      <Route
        path="/map"
        element={
          <UserLayout>
            <MapViewPage />
          </UserLayout>
        }
      />
      <Route
        path="/about"
        element={
          <UserLayout>
            <AboutPage />
          </UserLayout>
        }
      />
      <Route
        path="/contact"
        element={
          <UserLayout>
            <ContactPage />
          </UserLayout>
        }
      />
      <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
      <Route path="/admin/login" element={<AdminLoginRoute><AdminLoginPage /></AdminLoginRoute>} />
      <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />
      <Route
        path="/report"
        element={
          <ProtectedRoute>
            <UserLayout><ReportIssuePage /></UserLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/my-issues"
        element={
          <ProtectedRoute>
            <UserLayout><MyIssuesPage /></UserLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/notifications"
        element={
          <UserLayout><NotificationsPage /></UserLayout>
        }
      />
      <Route
        path="/issue/:id"
        element={
          <UserLayout><IssueDetailPage /></UserLayout>
        }
      />
      <Route
        path="/admin"
        element={
          <ProtectedRoute adminOnly>
            <AdminLayout><AdminDashboardPage /></AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/issues"
        element={
          <ProtectedRoute adminOnly>
            <AdminLayout><AllIssuesPage /></AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/assign"
        element={
          <ProtectedRoute adminOnly>
            <AdminLayout><AssignIssuesPage /></AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute adminOnly>
            <AdminLayout><UsersManagementPage /></AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/reports"
        element={
          <ProtectedRoute adminOnly>
            <AdminLayout><ReportsInsightsPage /></AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/escalation"
        element={
          <ProtectedRoute adminOnly>
            <AdminLayout><ComplaintEscalationPage /></AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#ffffff",
              color: "#0f172a",
              border: "1px solid #e2e8f0",
              boxShadow: "0 4px 12px rgba(11,61,145,0.1)",
              fontFamily: "Inter, sans-serif",
              fontSize: "0.875rem",
            },
            success: { iconTheme: { primary: "#138808", secondary: "#fff" } },
            error: { iconTheme: { primary: "#dc2626", secondary: "#fff" } },
          }}
        />
      </BrowserRouter>
    </AuthProvider>
  );
}
