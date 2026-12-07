export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-[var(--bg-2)] ${className}`}
      aria-hidden="true"
    />
  );
}
