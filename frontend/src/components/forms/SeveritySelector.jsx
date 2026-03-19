const LEVELS = [
  {
    value: "low",
    label: "Low",
    emoji: "🟢",
    fullLabel: "Low Priority",
    description: "Minor inconvenience, cosmetic issue, non-urgent",
    borderColor: "#2563EB",
    bg: "#EFF6FF",
    textColor: "#1D4ED8",
    badgeBg: "#DBEAFE",
  },
  {
    value: "medium",
    label: "Medium",
    emoji: "🟡",
    fullLabel: "Medium Priority",
    description: "Affects community, moderate safety concern",
    borderColor: "#D97706",
    bg: "#FFFBEB",
    textColor: "#B45309",
    badgeBg: "#FEF3C7",
  },
  {
    value: "high",
    label: "High",
    emoji: "🟠",
    fullLabel: "High Priority",
    description: "Safety hazard, critical service impact",
    borderColor: "#EA580C",
    bg: "#FFF7ED",
    textColor: "#C2410C",
    badgeBg: "#FFEDD5",
  },
  {
    value: "critical",
    label: "Critical",
    emoji: "🔴",
    fullLabel: "Critical / Emergency",
    description: "Immediate danger, requires urgent action",
    borderColor: "#DC2626",
    bg: "#FEF2F2",
    textColor: "#B91C1C",
    badgeBg: "#FEE2E2",
  },
];

export function SeveritySelector({ value, onChange, error }) {
  return (
    <div className="flex flex-col gap-4">
      <label className="gov-label">
        Impact Severity <span className="required">*</span>
      </label>

      {/* Horizontal pill row on large, 2×2 grid on small */}
      <div className="grid grid-cols-2 gap-3">
        {LEVELS.map((level) => {
          const isSelected = value === level.value;
          return (
            <button
              key={level.value}
              type="button"
              onClick={() => onChange(level.value)}
              className="relative flex flex-col gap-2 p-4 rounded-xl border-2 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              style={{
                borderColor: isSelected ? level.borderColor : "#e2e8f0",
                background: isSelected ? level.bg : "#fff",
                boxShadow: isSelected ? `0 0 0 3px ${level.borderColor}18` : undefined,
              }}
            >
              {/* Selected tick */}
              {isSelected && (
                <div
                  className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: level.borderColor }}
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}

              <div className="flex items-center gap-2">
                <span className="text-xl">{level.emoji}</span>
                <span
                  className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold"
                  style={{
                    background: isSelected ? level.badgeBg : "#F1F5F9",
                    color: isSelected ? level.textColor : "#64748B",
                  }}
                >
                  {level.label}
                </span>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">{level.fullLabel}</p>
                <p className="text-xs text-slate-500 mt-0.5 leading-snug">{level.description}</p>
              </div>
            </button>
          );
        })}
      </div>

      {error && (
        <p className="text-xs text-red-600 bg-red-50 px-3 py-1.5 rounded-lg border border-red-200">⚠ {error}</p>
      )}
    </div>
  );
}
