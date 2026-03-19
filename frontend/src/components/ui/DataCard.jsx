import React from 'react';
import { cn } from '../../lib/utils';

/**
 * Data Card Component - Display statistics/data metrics
 */
export function DataCard({ title, value, subtitle, icon: Icon, color = 'blue' }) {
  const colorClasses = {
    blue: 'border-blue-200 bg-blue-50',
    green: 'border-green-200 bg-green-50',
    orange: 'border-orange-200 bg-orange-50',
    red: 'border-red-200 bg-red-50',
  };

  const iconColorClasses = {
    blue: 'text-blue-600',
    green: 'text-green-600',
    orange: 'text-orange-600',
    red: 'text-red-600',
  };

  return (
    <div className={cn('card-base border-2', colorClasses[color])}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm font-medium text-neutral-600">{title}</p>
          <p className="text-3xl font-bold text-neutral-900 mt-2">{value}</p>
          {subtitle && <p className="text-xs text-neutral-600 mt-1">{subtitle}</p>}
        </div>
        {Icon && (
          <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center bg-white', iconColorClasses[color])}>
            <Icon size={24} />
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Section Header Component
 */
export function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="section-header flex items-start justify-between">
      <div>
        <h2 className="section-header-title">{title}</h2>
        {subtitle && <p className="section-header-subtitle">{subtitle}</p>}
      </div>
      {action && action}
    </div>
  );
}

/**
 * Empty State Component
 */
export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      {Icon && (
        <div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center mb-4 text-neutral-400">
          <Icon size={32} />
        </div>
      )}
      <h3 className="text-lg font-semibold text-neutral-900 mb-2">{title}</h3>
      <p className="text-neutral-600 text-center max-w-sm mb-6">{description}</p>
      {action && action}
    </div>
  );
}

/**
 * Loading Skeleton Component
 */
export function Skeleton({ className }) {
  return (
    <div className={cn('pulse-loading', className)} />
  );
}

/**
 * Table Component
 */
export function Table({ headers, rows, className }) {
  return (
    <div className={cn('overflow-x-auto card-base', className)}>
      <table className="w-full">
        <thead>
          <tr className="border-b border-neutral-200 bg-neutral-50">
            {headers.map((header, idx) => (
              <th
                key={idx}
                className="px-6 py-4 text-left text-sm font-semibold text-neutral-900"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={headers.length} className="px-6 py-8 text-center text-neutral-600">
                No data available
              </td>
            </tr>
          ) : (
            rows.map((row, rowIdx) => (
              <tr key={rowIdx} className="border-b border-neutral-200 hover:bg-neutral-50 transition-colors">
                {row.map((cell, cellIdx) => (
                  <td key={cellIdx} className="px-6 py-4 text-sm text-neutral-700">
                    {cell}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Alert Component
 */
export function Alert({ title, message, type = 'info', onClose }) {
  const typeClasses = {
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    success: 'bg-green-50 border-green-200 text-green-800',
    warning: 'bg-orange-50 border-orange-200 text-orange-800',
    error: 'bg-red-50 border-red-200 text-red-800',
  };

  return (
    <div className={cn('card-base border-2 p-4', typeClasses[type])}>
      <div className="flex items-start justify-between">
        <div>
          {title && <p className="font-semibold">{title}</p>}
          {message && <p className="text-sm mt-1">{message}</p>}
        </div>
        {onClose && (
          <button onClick={onClose} className="ml-4 text-lg font-bold opacity-50 hover:opacity-100">
            ×
          </button>
        )}
      </div>
    </div>
  );
}

/**
 * Government Portal Header with Divider
 */
export function GovHeader({ title, subtitle, children }) {
  return (
    <div className="mb-8">
      <div className="divider-gov mb-6"></div>
      <h1 className="text-4xl font-bold text-neutral-900 mb-2">{title}</h1>
      {subtitle && <p className="text-lg text-neutral-600">{subtitle}</p>}
      {children}
    </div>
  );
}
