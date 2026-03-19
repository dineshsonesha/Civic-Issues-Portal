export function FormField({ label, error, required, children, hint }) {
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label className="text-sm font-medium text-slate-800">
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}
      {children}
      {hint && <p className="text-xs text-slate-500">{hint}</p>}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

export function Input({ label, error, required, hint, ...props }) {
  return (
    <FormField label={label} error={error} required={required} hint={hint}>
      <input
        {...props}
        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 transition placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
    </FormField>
  );
}

export function Select({ label, options, error, required, hint, ...props }) {
  return (
    <FormField label={label} error={error} required={required} hint={hint}>
      <select
        {...props}
        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 transition focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      >
        <option value="">-- Select {label?.toLowerCase()} --</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </FormField>
  );
}

export function Textarea({ label, error, required, hint, ...props }) {
  return (
    <FormField label={label} error={error} required={required} hint={hint}>
      <textarea
        {...props}
        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 transition placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
    </FormField>
  );
}
