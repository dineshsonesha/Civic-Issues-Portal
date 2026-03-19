import { 
  AlertCircle, Radio, Trash2, Droplet, Lightbulb, Wind, MoreHorizontal 
} from "lucide-react";

const CATEGORIES = [
  { value: "pothole",       label: "Road Potholes",      emoji: "🛣️",  icon: AlertCircle, description: "Potholes, cracks, surfaces",       color: "#DC2626", bg: "#FEE2E2" },
  { value: "road_damage",   label: "Road Damage",         emoji: "⚠️",  icon: Radio,       description: "Open pits, debris, markings",      color: "#7C3AED", bg: "#EDE9FE" },
  { value: "garbage",       label: "Waste & Sanitation",  emoji: "🗑️",  icon: Trash2,      description: "Garbage dumping, overflowing bins", color: "#D97706", bg: "#FEF3C7" },
  { value: "water_leakage", label: "Water Issues",        emoji: "💧",  icon: Droplet,     description: "Pipe leaks, flooding, clogged",     color: "#0B3D91", bg: "#DBEAFE" },
  { value: "streetlight",   label: "Street Lighting",     emoji: "💡",  icon: Lightbulb,   description: "Broken, dim, missing light",        color: "#FF9933", bg: "#FFF3E0" },
  { value: "drainage",      label: "Drainage System",     emoji: "🌊",  icon: Wind,        description: "Blocked drains, damaged covers",    color: "#138808", bg: "#DCFCE7" },
  { value: "other",         label: "Other Issues",        emoji: "📋",  icon: MoreHorizontal, description: "Noise, air quality, misc",       color: "#64748b", bg: "#F1F5F9" },
];

const SUBCATEGORIES = {
  pothole:       ["Small pothole (<15cm)", "Large pothole (>15cm)", "Cracked pavement", "Uneven surface"],
  road_damage:   ["Open pit/excavation", "Debris on road", "Missing barriers/markings", "Incomplete road work"],
  garbage:       ["Garbage dumping", "Litter/scattered waste", "Dirty/unhygienic area", "Overflowing bins"],
  water_leakage: ["Water pipe leak", "Waterlogging/flooding", "Clogged drain", "Sewage backup"],
  streetlight:   ["Broken/non-functional light", "Dim or flickering light", "Missing light fixture", "Light obstruction"],
  drainage:      ["Blocked drainage", "Damaged drain cover", "Poor drainage design"],
  other:         ["Noise pollution", "Air quality issue", "Miscellaneous"],
};

export function CategorySelector({ value, subcategory, onChange, error }) {
  return (
    <div className="flex flex-col gap-4">
      <label className="gov-label">
        Issue Category <span className="required">*</span>
      </label>

      {/* Grid of category cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {CATEGORIES.map((cat) => {
          const isSelected = value === cat.value;
          return (
            <button
              key={cat.value}
              type="button"
              onClick={() =>
                onChange({ category: cat.value, subcategory: SUBCATEGORIES[cat.value]?.[0] || "" })
              }
              className="relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 text-center transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              style={{
                borderColor: isSelected ? cat.color : "#e2e8f0",
                background: isSelected ? cat.bg : "#fff",
                boxShadow: isSelected ? `0 0 0 3px ${cat.color}20` : undefined,
              }}
            >
              {/* Selected tick */}
              {isSelected && (
                <div
                  className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: cat.color }}
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                style={{ background: isSelected ? `${cat.color}18` : cat.bg, border: `1.5px solid ${cat.color}30` }}
              >
                {cat.emoji}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800 leading-tight">{cat.label}</p>
                <p className="text-xs text-slate-400 mt-0.5 leading-tight">{cat.description}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Subcategory dropdown */}
      {value && SUBCATEGORIES[value]?.length > 0 && (
        <div className="animate-fade-in-up">
          <label className="gov-label">Specific Type <span className="required">*</span></label>
          <select
            value={subcategory || ""}
            onChange={(e) => onChange({ category: value, subcategory: e.target.value })}
            className="gov-input mt-1"
          >
            <option value="">-- Select specific type --</option>
            {SUBCATEGORIES[value].map((sub) => (
              <option key={sub} value={sub.toLowerCase().replace(/ /g, "_")}>{sub}</option>
            ))}
          </select>
        </div>
      )}

      {error && (
        <p className="text-xs text-red-600 bg-red-50 px-3 py-1.5 rounded-lg border border-red-200">⚠ {error}</p>
      )}
    </div>
  );
}
