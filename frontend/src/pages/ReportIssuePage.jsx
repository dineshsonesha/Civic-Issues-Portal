import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronRight, ChevronLeft, CheckCircle, AlertCircle, MapPin, Upload, FileText, Phone, User, Send } from "lucide-react";
import api from "../api/axios";
import toast from "react-hot-toast";
import { Input, Textarea } from "../components/forms/FormField";
import { SeveritySelector } from "../components/forms/SeveritySelector";
import { CategorySelector } from "../components/forms/CategorySelector";
import { LocationPicker } from "../components/forms/LocationPicker";
import { ImageUpload } from "../components/forms/ImageUpload";

const STEPS = [
  { num: 1, label: "Issue Details", icon: FileText },
  { num: 2, label: "Location",      icon: MapPin },
  { num: 3, label: "Contact Info",  icon: Phone },
  { num: 4, label: "Review",        icon: CheckCircle },
];

function StepHeader({ step }) {
  return (
    <div className="flex items-center justify-between mb-10 overflow-x-auto pb-2">
      {STEPS.map((s, idx) => {
        const isDone   = step > s.num;
        const isActive = step === s.num;
        const StepIcon = s.icon;

        return (
          <div key={s.num} className="flex items-center flex-1">
            <div className="flex flex-col items-center flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all ${
                  isDone   ? "bg-green-600 border-green-600" :
                  isActive ? "border-blue-900 bg-blue-900" :
                             "border-slate-200 bg-white"
                }`}
                style={{ color: (isDone || isActive) ? "white" : "#94a3b8", boxShadow: isActive ? "0 0 0 4px rgba(11,61,145,0.15)" : "none" }}
              >
                {isDone ? <CheckCircle size={17} /> : <StepIcon size={16} style={{ color: isActive ? "white" : "#94a3b8" }} />}
              </div>
              <span
                className="text-xs font-semibold mt-2 text-center whitespace-nowrap"
                style={{ color: isDone ? "#138808" : isActive ? "#0B3D91" : "#94a3b8" }}
              >
                {s.label}
              </span>
            </div>
            {idx < STEPS.length - 1 && (
              <div
                className="h-0.5 flex-1 mx-2 mb-5 transition-all"
                style={{ background: step > s.num ? "#138808" : "#e2e8f0" }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function ReportIssuePage() {
  const navigate = useNavigate();
  const [step, setStep]     = useState(1);
  const [loading, setLoading] = useState(false);
  const [image, setImage]   = useState(null);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    title: "", description: "", category: "", subcategory: "",
    severity: "medium", frequency: "first_time",
    latitude: "", longitude: "", address: "",
    contact_name: "", contact_phone: "", contact_email: "",
    consent_followup: true,
  });

  const validateStep = (stepNum) => {
    const e = {};
    if (stepNum === 1) {
      if (!form.title.trim())              e.title       = "Title is required";
      if (form.title.length > 200)         e.title       = "Max 200 characters";
      if (!form.description.trim() || form.description.length < 10) e.description = "Description must be at least 10 characters";
      if (!form.category)                  e.category    = "Category is required";
      if (!form.severity)                  e.severity    = "Severity is required";
    }
    if (stepNum === 2) {
      if (!form.latitude || !form.longitude) e.location = "Location is required — pin on map";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => { if (validateStep(step) && step < 4) setStep(step + 1); };
  const handlePrev = () => { if (step > 1) setStep(step - 1); };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.latitude || !form.longitude) { toast.error("Please select issue location"); return; }
    setLoading(true);
    try {
      const data = new FormData();
      Object.entries({
        title: form.title, description: form.description, category: form.category,
        severity: form.severity, latitude: form.latitude, longitude: form.longitude,
        address: form.address, subcategory: form.subcategory, frequency: form.frequency,
        contact_name: form.contact_name, contact_phone: form.contact_phone,
        contact_email: form.contact_email, consent_followup: form.consent_followup,
      }).forEach(([k, v]) => v !== undefined && v !== "" && data.append(k, v));
      if (image) data.append("image", image);
      const res = await api.post("/issues", data);
      toast.success("Issue reported successfully!");
      navigate(`/issue/${res.data.id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to report issue");
    } finally {
      setLoading(false);
    }
  };

  const set = (key, val) => setForm((s) => ({ ...s, [key]: val }));
  const clearErr = (key) => setErrors((e) => ({ ...e, [key]: "" }));

  return (
    <div className="max-w-3xl mx-auto">
      {/* Page Title */}
      <div className="mb-7">
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-8 h-8 rounded-lg bg-blue-900 flex items-center justify-center">
            <AlertCircle size={16} className="text-white" />
          </div>
          <h1 style={{ fontFamily: "Rajdhani", fontWeight: 700, fontSize: "1.6rem", color: "#0B3D91", letterSpacing: "0.04em", textTransform: "uppercase" }}>
            Report a Civic Issue
          </h1>
        </div>
        <p className="text-sm text-slate-500 ml-10.5">
          Provide accurate details so the authorities can verify and resolve your complaint faster.
        </p>
        <div className="tricolor-strip w-24 mt-3 rounded-full" />
      </div>

      <div className="card-gov-elevated p-6 md:p-8">
        <StepHeader step={step} />

        {/* ── Step 1: Issue Details ── */}
        {step === 1 && (
          <div className="animate-fade-in-up space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <FileText size={18} style={{ color: "#0B3D91" }} />
              <h2 className="font-semibold text-slate-800" style={{ fontFamily: "Rajdhani", fontSize: "1.15rem" }}>Describe the Issue</h2>
            </div>

            <div>
              <label className="gov-label">Issue Title <span className="required">*</span></label>
              <input
                className="gov-input"
                placeholder="E.g., Large pothole on Main Street near signal"
                value={form.title}
                onChange={(e) => { set("title", e.target.value); clearErr("title"); }}
              />
              <div className="flex items-center justify-between mt-1">
                {errors.title && <p className="gov-error">{errors.title}</p>}
                <p className="text-xs text-slate-400 ml-auto">{form.title.length}/200</p>
              </div>
            </div>

            <div>
              <label className="gov-label">Detailed Description <span className="required">*</span></label>
              <textarea
                className="gov-input resize-none"
                rows={4}
                placeholder="Describe the issue in full detail. Include any impact, duration, and additional context…"
                value={form.description}
                onChange={(e) => { set("description", e.target.value); clearErr("description"); }}
              />
              <div className="flex items-center justify-between mt-1">
                {errors.description && <p className="gov-error">{errors.description}</p>}
                <p className="text-xs text-slate-400 ml-auto">{form.description.length}/2000</p>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <CategorySelector
                value={form.category} subcategory={form.subcategory}
                onChange={(val) => { set("category", val.category); set("subcategory", val.subcategory); clearErr("category"); }}
                error={errors.category}
              />
              <div className="h-px bg-slate-100" />
              <SeveritySelector
                value={form.severity}
                onChange={(val) => { set("severity", val); clearErr("severity"); }}
                error={errors.severity}
              />
            </div>

            {/* Frequency */}
            <div>
              <label className="gov-label">How often does this occur?</label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-1">
                {[
                  { value: "first_time", label: "First Time",     desc: "New issue" },
                  { value: "recurring",  label: "Recurring",      desc: "Happens intermittently" },
                  { value: "chronic",    label: "Chronic/Ongoing", desc: "Persistent problem" },
                ].map((opt) => (
                  <button key={opt.value} type="button"
                    onClick={() => set("frequency", opt.value)}
                    className="p-3 rounded-lg border-2 text-left transition-all"
                    style={{
                      borderColor: form.frequency === opt.value ? "#0B3D91" : "#e2e8f0",
                      background:  form.frequency === opt.value ? "#E8F0FD" : "white",
                    }}
                  >
                    <p className="font-semibold text-sm text-slate-800">{opt.label}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Image Upload */}
            <ImageUpload image={image} onImageChange={setImage} error={errors.image} />
          </div>
        )}

        {/* ── Step 2: Location ── */}
        {step === 2 && (
          <div className="animate-fade-in-up">
            <div className="flex items-center gap-2 mb-5">
              <MapPin size={18} style={{ color: "#0B3D91" }} />
              <h2 className="font-semibold text-slate-800" style={{ fontFamily: "Rajdhani", fontSize: "1.15rem" }}>Pinpoint the Location</h2>
            </div>
            {errors.location && (
              <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2 mb-4">
                <AlertCircle size={14} /> {errors.location}
              </div>
            )}
            <LocationPicker
              latitude={form.latitude} longitude={form.longitude} address={form.address}
              onLocationSelect={(lat, lng) => { set("latitude", lat); set("longitude", lng); clearErr("location"); }}
              error={errors.location}
            />
          </div>
        )}

        {/* ── Step 3: Contact Info ── */}
        {step === 3 && (
          <div className="animate-fade-in-up space-y-5">
            <div className="flex items-center gap-2 mb-1">
              <Phone size={18} style={{ color: "#0B3D91" }} />
              <h2 className="font-semibold text-slate-800" style={{ fontFamily: "Rajdhani", fontSize: "1.15rem" }}>Contact Information</h2>
              <span className="text-xs text-slate-400 font-normal">(Optional)</span>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-3 text-sm text-blue-800 mb-4">
              Provide contact details so authorities can follow up or request additional information.
            </div>

            {[
              { label: "Your Name",    key: "contact_name",  type: "text",  placeholder: "Full Name", icon: User },
              { label: "Phone Number", key: "contact_phone", type: "tel",   placeholder: "+91 98765 43210", icon: Phone },
              { label: "Email Address",key: "contact_email", type: "email", placeholder: "your.email@example.com", icon: FileText },
            ].map(({ label, key, type, placeholder }) => (
              <div key={key}>
                <label className="gov-label">{label}</label>
                <input
                  type={type}
                  className="gov-input"
                  placeholder={placeholder}
                  value={form[key]}
                  onChange={(e) => set(key, e.target.value)}
                />
              </div>
            ))}

            <div className="rounded-lg bg-slate-50 border border-slate-200 p-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" checked={form.consent_followup}
                  onChange={(e) => set("consent_followup", e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-900 accent-blue-900" />
                <div>
                  <span className="text-sm font-semibold text-slate-800">Allow follow-up contact</span>
                  <p className="text-xs text-slate-500 mt-0.5">Authorities may reach out for clarification or resolution updates.</p>
                </div>
              </label>
            </div>
          </div>
        )}

        {/* ── Step 4: Review & Submit ── */}
        {step === 4 && (
          <div className="animate-fade-in-up">
            <div className="flex items-center gap-2 mb-5">
              <CheckCircle size={18} style={{ color: "#0B3D91" }} />
              <h2 className="font-semibold text-slate-800" style={{ fontFamily: "Rajdhani", fontSize: "1.15rem" }}>Review & Submit</h2>
            </div>
            <form onSubmit={onSubmit} className="space-y-5">

              {/* Issue Summary */}
              <div className="rounded-xl border border-slate-200 overflow-hidden">
                <div className="px-4 py-2.5 bg-blue-50 border-b border-blue-100">
                  <p className="text-xs font-bold text-blue-900 uppercase tracking-wide">Issue Summary</p>
                </div>
                <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                  <div><p className="text-slate-400 text-xs mb-0.5">Title</p><p className="font-semibold text-slate-800">{form.title}</p></div>
                  <div><p className="text-slate-400 text-xs mb-0.5">Category</p><p className="font-semibold text-slate-800 capitalize">{form.category?.replace(/_/g, " ")}</p></div>
                  <div><p className="text-slate-400 text-xs mb-0.5">Severity</p><p className="font-semibold text-slate-800 capitalize">{form.severity}</p></div>
                  <div><p className="text-slate-400 text-xs mb-0.5">Frequency</p><p className="font-semibold text-slate-800 capitalize">{form.frequency?.replace(/_/g, " ")}</p></div>
                  <div className="md:col-span-2"><p className="text-slate-400 text-xs mb-0.5">Description</p><p className="text-slate-700 whitespace-pre-wrap">{form.description}</p></div>
                </div>
              </div>

              {/* Location */}
              <div className="rounded-xl border border-slate-200 overflow-hidden">
                <div className="px-4 py-2.5 bg-green-50 border-b border-green-100">
                  <p className="text-xs font-bold text-green-800 uppercase tracking-wide">📍 Location</p>
                </div>
                <div className="p-4 text-sm">
                  {form.address && <p className="font-semibold text-slate-800 mb-1">{form.address}</p>}
                  <p className="text-slate-500 font-mono text-xs">
                    {parseFloat(form.latitude).toFixed(6)}, {parseFloat(form.longitude).toFixed(6)}
                  </p>
                </div>
              </div>

              {/* Contact */}
              {(form.contact_name || form.contact_phone || form.contact_email) && (
                <div className="rounded-xl border border-slate-200 overflow-hidden">
                  <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-100">
                    <p className="text-xs font-bold text-slate-600 uppercase tracking-wide">Contact Info</p>
                  </div>
                  <div className="p-4 text-sm space-y-1">
                    {form.contact_name  && <p><span className="text-slate-400">Name:</span> <span className="font-medium">{form.contact_name}</span></p>}
                    {form.contact_phone && <p><span className="text-slate-400">Phone:</span> <span className="font-medium">{form.contact_phone}</span></p>}
                    {form.contact_email && <p><span className="text-slate-400">Email:</span> <span className="font-medium">{form.contact_email}</span></p>}
                  </div>
                </div>
              )}

              {/* Image */}
              {image && (
                <div className="rounded-xl border border-slate-200 p-4 text-sm flex items-center gap-3">
                  <Upload size={16} className="text-slate-400" />
                  <div>
                    <p className="font-semibold text-slate-700">{image.name}</p>
                    <p className="text-xs text-slate-400">{(image.size / 1024).toFixed(1)} KB</p>
                  </div>
                </div>
              )}

              {/* Disclaimer */}
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-800">
                <strong>⚠️ Please note:</strong> False or misleading reports may result in action against your account. Ensure all information is accurate and truthful.
              </div>

              {/* Submit */}
              <div className="flex justify-between gap-3 pt-4 border-t border-slate-100">
                <button type="button" onClick={handlePrev} className="btn-gov-secondary" disabled={loading}>
                  <ChevronLeft size={16} /> Previous
                </button>
                <button type="submit" disabled={loading} className="btn-gov-primary px-8">
                  {loading ? (
                    <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Submitting…</span>
                  ) : (
                    <span className="flex items-center gap-2"><Send size={15} /> Submit Report</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ── Navigation (steps 1-3) ── */}
        {step < 4 && (
          <div className="flex justify-between gap-3 pt-6 mt-6 border-t border-slate-100">
            <button onClick={handlePrev} disabled={step === 1} className="btn-gov-secondary disabled:opacity-40">
              <ChevronLeft size={16} /> Previous
            </button>
            <button onClick={handleNext} className="btn-gov-primary">
              Next <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
