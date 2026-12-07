interface BrandLogoProps {
  height?: number;
  className?: string;
}

/**
 * Renders the official transparent Bitnology Solutions logo (/assets/bitnology-logo.png).
 */
export function BrandLogo({ height = 44, className = '' }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center bg-transparent select-none ${className}`}>
      <img
        src="/assets/bitnology-logo.png"
        alt="Bitnology Solutions"
        style={{ height: `${height}px`, width: 'auto' }}
        className="block bg-transparent select-none object-contain dark:bg-white/95 dark:px-2.5 dark:py-1 dark:rounded-xl"
      />
    </span>
  );
}
