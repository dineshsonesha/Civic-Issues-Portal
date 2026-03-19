import { AlertCircle, AlertTriangle, Zap, AlertOctagon, RotateCw, Clock, Repeat2 } from "lucide-react";

const severityConfig = {
  low: { icon: AlertCircle, color: "blue", bgColor: "bg-blue-50", textColor: "text-blue-700", borderColor: "border-blue-200" },
  medium: { icon: AlertTriangle, color: "amber", bgColor: "bg-amber-50", textColor: "text-amber-700", borderColor: "border-amber-200" },
  high: { icon: Zap, color: "orange", bgColor: "bg-orange-50", textColor: "text-orange-700", borderColor: "border-orange-200" },
  critical: { icon: AlertOctagon, color: "red", bgColor: "bg-red-50", textColor: "text-red-700", borderColor: "border-red-200" },
};

const frequencyConfig = {
  first_time: { icon: Repeat2, label: "First Report", desc: "New issue" },
  recurring: { icon: RotateCw, label: "Recurring", desc: "Happens intermittently" },
  chronic: { icon: Clock, label: "Ongoing Issue", desc: "Persistent problem" },
};

export function IssueMetadataBadges({ severity, frequency, status }) {
  const severityInfo = severityConfig[severity] || severityConfig.low;
  const SeverityIcon = severityInfo.icon;
  
  const frequencyInfo = frequencyConfig[frequency] || frequencyConfig.first_time;
  const FrequencyIcon = frequencyInfo.icon;

  return (
    <div className="flex flex-wrap gap-3">
      {/* Severity Badge */}
      <div className={`flex items-center gap-2 rounded-lg border ${severityInfo.bgColor} ${severityInfo.borderColor} px-3 py-2`}>
        <SeverityIcon className={`h-4 w-4 ${severityInfo.textColor}`} />
        <span className={`text-sm font-medium ${severityInfo.textColor}`}>
          {severity.charAt(0).toUpperCase() + severity.slice(1)} Severity
        </span>
      </div>

      {/* Frequency Badge */}
      <div className="flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2">
        <FrequencyIcon className="h-4 w-4 text-slate-600" />
        <span className="text-sm font-medium text-slate-700">{frequencyInfo.label}</span>
      </div>

      {/* Status Badge */}
      {status && (
        <div className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${
          status === 'resolved' ? 'border border-emerald-200 bg-emerald-50 text-emerald-700' :
          status === 'in_progress' ? 'border border-blue-200 bg-blue-50 text-blue-700' :
          status === 'rejected' ? 'border border-red-200 bg-red-50 text-red-700' :
          'border border-slate-300 bg-slate-50 text-slate-700'
        }`}>
          {status.replace('_', ' ').charAt(0).toUpperCase() + status.replace('_', ' ').slice(1)}
        </div>
      )}
    </div>
  );
}

export function IssueSeverityPanel({ severity, category }) {
  const info = severityConfig[severity] || severityConfig.low;
  const Icon = info.icon;

  const sevDescriptions = {
    low: "Minor cosmetic issue or non-urgent concern",
    medium: "Affects community comfort and operations",
    high: "Notable safety hazard or service disruption",
    critical: "Immediate public safety risk",
  };

  return (
    <div className={`rounded-lg border-2 ${info.bgColor} ${info.borderColor} p-4`}>
      <div className="flex items-start gap-3">
        <Icon className={`mt-1 h-6 w-6 ${info.textColor} flex-shrink-0`} />
        <div className="flex-1">
          <h3 className={`font-semibold ${info.textColor}`}>
            {severity.charAt(0).toUpperCase() + severity.slice(1)} Priority
          </h3>
          <p className="mt-1 text-sm text-slate-700">{sevDescriptions[severity]}</p>
          <div className="mt-2 text-xs text-slate-600">
            Expected Response Time: {
              severity === 'critical' ? '4 hours' :
              severity === 'high' ? '24 hours' :
              severity === 'medium' ? '48 hours' :
              '72 hours'
            }
          </div>
        </div>
      </div>
    </div>
  );
}
