import { type ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'accent' | 'neutral' | 'success' | 'warning' | 'danger';
  className?: string;
}

export function Badge({ children, variant = 'neutral', className = '' }: BadgeProps) {
  const styles = {
    accent: 'bg-[var(--accent-soft)] text-[#4d6bff] border-[#001EFF]/25',
    neutral: 'bg-[var(--bg-2)] text-[var(--text-1)] border-[var(--border-subtle)]',
    success: 'bg-[var(--success-soft)] text-[var(--success)] border-[var(--success)]/25',
    warning: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
    danger: 'bg-red-500/15 text-red-400 border-red-500/25',
  }[variant];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono-label font-medium border ${styles} ${className}`}
    >
      {children}
    </span>
  );
}
