import UserNavbar from "./UserNavbar";
import { Link } from "react-router-dom";
import { Mail, Phone, Globe, MapPin } from "lucide-react";

function GovFooter() {
  const year = new Date().getFullYear();
  const today = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

  return (
    <footer style={{ background: "#0B3D91" }}>
      {/* Main footer grid */}
      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center text-xl">⚖️</div>
              <div>
                <p style={{ fontFamily: "Rajdhani, sans-serif", fontWeight: 700, letterSpacing: "0.05em", color: "white", fontSize: "0.95rem" }}>
                  CIVIC PORTAL
                </p>
                <p style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.55)", letterSpacing: "0.04em" }}>
                  Govt. of India
                </p>
              </div>
            </div>
            <p className="text-sm text-blue-100/70 leading-relaxed mb-4">
              Official platform for citizen-centric grievance management under the Ministry of Urban Development.
            </p>
            <div className="flex gap-2">
              <div className="w-2 h-2 rounded-full bg-orange-400" />
              <div className="w-2 h-2 rounded-full bg-white/40" />
              <div className="w-2 h-2 rounded-full bg-green-400" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontFamily: "Rajdhani, sans-serif", fontWeight: 700, color: "white", letterSpacing: "0.05em", marginBottom: "1rem", fontSize: "0.85rem", textTransform: "uppercase" }}>
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Dashboard", to: "/" },
                { label: "Report an Issue", to: "/report" },
                { label: "Browse Issues", to: "/issues" },
                { label: "Track Status", to: "/my-issues" },
                { label: "Map View", to: "/map" },
              ].map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-blue-200/80 hover:text-white transition-colors flex items-center gap-1.5">
                    <span className="text-orange-400">›</span> {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 style={{ fontFamily: "Rajdhani, sans-serif", fontWeight: 700, color: "white", letterSpacing: "0.05em", marginBottom: "1rem", fontSize: "0.85rem", textTransform: "uppercase" }}>
              Policies
            </h4>
            <ul className="space-y-2.5">
              {["Privacy Policy", "Terms of Use", "Accessibility", "RTI Information", "Disclaimer"].map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-blue-200/80 hover:text-white transition-colors flex items-center gap-1.5">
                    <span className="text-green-400">›</span> {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: "Rajdhani, sans-serif", fontWeight: 700, color: "white", letterSpacing: "0.05em", marginBottom: "1rem", fontSize: "0.85rem", textTransform: "uppercase" }}>
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-blue-200/80">
                <Phone size={15} className="text-orange-300 mt-0.5 shrink-0" />
                <div>
                  <p className="text-white font-medium">1800-CIVIC-GOV</p>
                  <p className="text-xs mt-0.5">Toll-free helpline</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-blue-200/80">
                <Mail size={15} className="text-orange-300 mt-0.5 shrink-0" />
                <div>
                  <p className="text-white font-medium">support@civic.gov.in</p>
                  <p className="text-xs mt-0.5">Mon–Sat, 9 AM – 6 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-blue-200/80">
                <Globe size={15} className="text-orange-300 mt-0.5 shrink-0" />
                <div>
                  <p className="text-white font-medium">www.civic.gov.in</p>
                  <p className="text-xs mt-0.5">Official Portal</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Tricolor divider */}
      <div className="tricolor-strip" />

      {/* Bottom bar */}
      <div style={{ background: "#072C6E" }}>
        <div className="section-container py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-blue-200/60">
          <p>© {year} Civic Grievance Portal · Government of India · All rights reserved.</p>
          <p>Last Updated: {today} | 🔒 Secured by NIC</p>
        </div>
      </div>
    </footer>
  );
}

export default function UserLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#F8FAFC" }}>
      <UserNavbar />
      <main className="flex-1 section-container py-8">{children}</main>
      <GovFooter />
    </div>
  );
}
