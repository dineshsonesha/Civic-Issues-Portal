import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { Lock, Mail, Shield, ArrowLeft } from "lucide-react";

export default function AdminLoginPage() {
  const { adminLogin } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await adminLogin(form.email.trim().toLowerCase(), form.password);
      toast.success(`Welcome, ${user.name}`);
      navigate("/admin");
    } catch (err) {
      toast.error(err.response?.data?.error || "Admin login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#F8FAFC" }}>
      {/* Top strip */}
      <div className="gov-top-strip">
        <div className="section-container flex items-center justify-between">
          <span className="text-xs">🇮🇳 Government of India | Ministry of Urban Development</span>
          <span className="text-xs">🔒 Secure Administration Portal</span>
        </div>
      </div>
      <div className="tricolor-strip" />

      <div className="flex-1 flex items-center justify-center p-5">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-4"
              style={{ background: "linear-gradient(135deg,#0B3D91,#1A5BB5)", boxShadow: "0 4px 16px rgba(11,61,145,0.3)" }}
            >
              🛡️
            </div>
            <h1 style={{ fontFamily: "Rajdhani, sans-serif", fontWeight: 700, fontSize: "1.5rem", color: "#0B3D91", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Administration Login
            </h1>
            <p className="text-sm text-slate-500 mt-1">Authorized government personnel only</p>
          </div>

          <div className="card-gov-elevated p-7">
            {/* Access warning */}
            <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-200 rounded-lg p-3 mb-6 text-xs text-amber-800">
              <Shield size={14} className="shrink-0 mt-0.5 text-amber-600" />
              <span>Unauthorized access is strictly prohibited and may be subject to legal action under IT Act 2000.</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="gov-label">
                  <Mail size={13} className="inline mr-1.5 text-slate-400" />
                  Admin Email Address <span className="required">*</span>
                </label>
                <input
                  type="email"
                  className="gov-input"
                  placeholder="admin@civic.gov.in"
                  value={form.email}
                  onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
                  required
                />
              </div>
              <div>
                <label className="gov-label">
                  <Lock size={13} className="inline mr-1.5 text-slate-400" />
                  Password <span className="required">*</span>
                </label>
                <input
                  type="password"
                  className="gov-input"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => setForm((s) => ({ ...s, password: e.target.value }))}
                  required
                />
              </div>

              <button type="submit" disabled={loading} className="btn-gov-primary w-full justify-center py-2.5 mt-2">
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Authenticating…
                  </span>
                ) : "Login to Admin Panel"}
              </button>
            </form>

            <div className="mt-4 text-center text-xs text-slate-400">
              Citizen portal?{" "}
              <Link to="/login" className="text-blue-700 font-medium hover:underline">
                Go to citizen login
              </Link>
            </div>
          </div>

          {/* Demo hint */}
          <div className="mt-4 card-gov p-3 text-xs text-slate-500 text-center">
            Demo: <span className="font-mono text-slate-700">admin@civic.gov</span> with your admin password
          </div>

          <Link to="/" className="flex items-center justify-center gap-1.5 text-xs text-slate-400 hover:text-slate-600 mt-5 transition-colors">
            <ArrowLeft size={13} /> Back to Citizen Portal
          </Link>
        </div>
      </div>

      {/* Footer */}
      <div style={{ background: "#072C6E" }} className="py-3 text-center text-xs text-blue-200/50">
        © {new Date().getFullYear()} Civic Grievance Portal · Government of India · 🔒 Secured by NIC
      </div>
    </div>
  );
}
