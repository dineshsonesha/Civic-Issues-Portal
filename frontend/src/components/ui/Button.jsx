import { cn } from "../../lib/utils";

const variants = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  accent: "btn-accent",
  success: "btn-success",
  danger: "btn-danger",
  outline: "border border-blue-900 text-blue-900 hover:bg-blue-50",
  ghost: "text-blue-900 hover:bg-blue-50",
};

const sizes = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2 text-sm",
  lg: "px-6 py-3 text-base font-semibold",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  loading,
  ...props
}) {
  return (
    <button
      className={cn(
        "btn-base rounded-lg",
        variants[variant] || variants.primary,
        sizes[size] || sizes.md,
        className
      )}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
        </svg>
      )}
      {children}
    </button>
  );
}

