interface BrandLogoProps {
  height?: number;
  className?: string;
}

/**
 * Renders the official Bitnology Solutions logo (/assets/logo.png)
 * with high-contrast legibility for both light and dark themes.
 */
export function BrandLogo({ height = 40, className = '' }: BrandLogoProps) {
  return (
    <span
      className={`inline-flex items-center rounded-xl transition-colors dark:bg-white/95 dark:px-2.5 dark:py-1 dark:shadow-sm ${className}`}
    >
      <img
        src="/assets/logo.png"
        alt="Bitnology Solutions"
        style={{ height: `${height}px`, width: 'auto' }}
        className="block select-none object-contain"
      />
    </span>
  );
}
