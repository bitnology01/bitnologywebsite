import { type ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  glass?: boolean;
  hover?: boolean;
  onClick?: () => void;
}

export function Card({
  children,
  className = '',
  glass = false,
  hover = false,
  onClick,
}: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`rounded-2xl border border-[var(--border-subtle)] ${
        glass ? 'bg-[var(--glass)] backdrop-blur-md' : 'bg-[var(--bg-1)]'
      } ${
        hover
          ? 'transition-all duration-200 hover:-translate-y-1 hover:border-[#001EFF]/50 hover:shadow-[0_18px_40px_-15px_rgba(0,30,255,0.2)] cursor-pointer'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
