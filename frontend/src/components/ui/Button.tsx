import { type ButtonHTMLAttributes, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  magnetic?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  magnetic = true,
  ...props
}: ButtonProps) {
  const reducedMotion = useReducedMotion();

  const sizeClasses = {
    sm: 'px-3.5 py-2 text-xs rounded-lg gap-1.5',
    md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
    lg: 'px-7 py-3.5 text-base rounded-xl gap-2.5',
  }[size];

  const variantClasses = {
    primary:
      'bg-[#001EFF] hover:bg-[#0016C7] text-white shadow-[0_12px_30px_-8px_rgba(0,30,255,0.45)] border border-transparent',
    secondary:
      'bg-[var(--bg-2)] hover:bg-[var(--border-strong)] text-[var(--text-0)] border border-[var(--border-subtle)]',
    outline:
      'bg-transparent hover:bg-[var(--accent-soft)] text-[var(--text-0)] border border-[var(--border-strong)] hover:border-[#001EFF]',
    ghost:
      'bg-transparent hover:bg-[var(--bg-2)] text-[var(--text-1)] hover:text-[var(--text-0)] border border-transparent',
    danger:
      'bg-red-600 hover:bg-red-700 text-white border border-transparent',
  }[variant];

  return (
    <motion.button
      whileHover={reducedMotion || !magnetic ? undefined : { y: -2, scale: 1.01 }}
      whileTap={reducedMotion || !magnetic ? undefined : { scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 420, damping: 26 }}
      className={`inline-flex items-center justify-center font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap ${sizeClasses} ${variantClasses} ${className}`}
      {...(props as Record<string, unknown>)}
    >
      {children}
    </motion.button>
  );
}
