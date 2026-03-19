import { cn } from "../../lib/utils";

const variantMap = {
  pending: "badge-pending",
  in_progress: "badge-in-progress",
  resolved: "badge-resolved",
  rejected: "badge-rejected",
  low: "bg-blue-100 text-blue-800",
  medium: "bg-orange-100 text-orange-800",
  high: "bg-red-100 text-red-800",
  critical: "bg-red-100 text-red-800",
  emergency: "bg-red-100 text-red-800",
  normal: "badge-in-progress",
  info: "bg-blue-100 text-blue-800",
  success: "badge-resolved",
  warning: "bg-orange-100 text-orange-800",
  error: "badge-rejected",
};

export function Badge({ children, variant = "pending", className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium",
        variantMap[variant] || variantMap.pending,
        className
      )}
    >
      {children}
    </span>
  );
}

