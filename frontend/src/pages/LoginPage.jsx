import { Link } from "react-router-dom";
import { SignIn } from "@clerk/react";
import { Shield, Lock } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#F8FAFC" }}>
      {/* Govt Top Strip */}
      <div className="gov-top-strip">
        <div className="section-container flex items-center justify-between">
          <span className="text-xs">🇮🇳 Government of India | Ministry of Urban Development</span>
          <span className="text-xs">🔒 Secure Citizen Portal</span>
        </div>
      </div>
      <div className="tricolor-strip" />

      <div className="flex-1 flex flex-col items-center justify-center py-10 px-4">
        {/* Logo + branding */}
        <div className="text-center mb-8">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-4"
            style={{ background: "linear-gradient(135deg,#0B3D91,#1A5BB5)", boxShadow: "0 4px 16px rgba(11,61,145,0.3)" }}
          >
            ⚖️
          </div>
          <h1 style={{ fontFamily: "Rajdhani, sans-serif", fontWeight: 700, fontSize: "1.6rem", color: "#0B3D91", textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Citizen Portal Login
          </h1>
          <p className="text-sm text-slate-500 mt-1">Civic Grievance Management · Govt. of India</p>
          <div className="tricolor-strip w-20 mx-auto mt-4 rounded-full" />
        </div>

        {/* Clerk Sign In — wide card, style matching govt theme */}
        <div className="w-full max-w-lg">
          <SignIn
            redirectUrl="/"
            appearance={{
              layout: {
                showOptionalFields: false,
              },
              elements: {
                rootBox: "w-full",
                card: "bg-white border border-slate-200 shadow-md rounded-2xl p-2",
                headerTitle: "text-blue-900 font-bold text-xl",
                headerSubtitle: "text-slate-500 text-sm",
                formButtonPrimary:
                  "bg-blue-900 hover:bg-blue-800 text-white font-semibold rounded-lg w-full py-2.5 transition-all",
                footerActionLink: "text-blue-700 hover:text-blue-800 font-medium",
                formFieldInput:
                  "bg-white border border-slate-300 text-slate-800 rounded-lg px-3 py-2 text-sm focus:border-blue-800 focus:ring-2 focus:ring-blue-800/20 w-full",
                formFieldLabel: "text-slate-700 font-semibold text-xs uppercase tracking-wide",
                dividerLine: "bg-slate-200",
                dividerText: "text-slate-400 text-xs",
                socialButtonsBlockButton:
                  "border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 transition-all font-medium",
                card__internal: "gap-4",
                identityPreviewText: "text-slate-700",
                formResendCodeLink: "text-blue-700",
                alertText: "text-red-600",
                alert__danger: "bg-red-50 border border-red-200 rounded-lg",
              },
            }}
          />
        </div>

        <p className="mt-5 text-sm text-slate-500 text-center">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-700 font-semibold hover:underline">
            Register as a Citizen
          </Link>
        </p>
        <p className="mt-2 text-xs text-slate-400 text-center">
          Admin?{" "}
          <Link to="/admin/login" className="text-slate-600 font-medium hover:underline">
            Go to Admin Login →
          </Link>
        </p>

        <div className="flex items-center gap-2 text-xs text-slate-400 mt-6">
          <Lock size={11} />
          <span>Your data is secured under India's IT Act 2000</span>
        </div>
      </div>

      <div style={{ background: "#072C6E" }} className="py-3 text-center text-xs text-blue-200/50">
        © {new Date().getFullYear()} Civic Grievance Portal · Government of India · 🔒 Secured by NIC
      </div>
    </div>
  );
}
