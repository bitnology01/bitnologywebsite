import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

export function PrivacyPage() {
  return (
    <main className="py-20 bg-[var(--bg-0)]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6">
        <Badge variant="neutral">Legal</Badge>
        <h1 className="text-section text-[var(--text-0)]">Privacy Policy</h1>
        <p className="text-sm text-[var(--text-1)] leading-relaxed">
          Bitnology Solutions collects only the information you voluntarily
          submit through our contact form (name, email, phone, service
          selection, and project message) solely to respond to your inquiry.
        </p>
        <p className="text-sm text-[var(--text-1)] leading-relaxed">
          We do not sell or rent personal data to third parties. To request
          deletion of your inquiry data, contact{' '}
          <span className="font-mono-label">[PRIVACY_CONTACT_EMAIL]</span>.
        </p>
      </div>
    </main>
  );
}

export function CookiesPage() {
  return (
    <main className="py-20 bg-[var(--bg-0)]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6">
        <Badge variant="neutral">Legal</Badge>
        <h1 className="text-section text-[var(--text-0)]">Cookie Policy</h1>
        <p className="text-sm text-[var(--text-1)] leading-relaxed">
          We use minimal local storage for your theme preference (dark or light
          mode) and, for authenticated administrators, JWT session tokens in the
          admin console. No third-party ad tracking cookies are used.
        </p>
      </div>
    </main>
  );
}

export function NotFoundPage() {
  return (
    <main className="relative min-h-[72vh] flex items-center justify-center overflow-hidden bg-[var(--bg-0)]">
      <div className="hero-dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 text-center px-4 space-y-5">
        <Badge variant="accent">404</Badge>
        <h1 className="text-hero text-[var(--text-0)]">Bit not found</h1>
        <p className="text-subhead text-[var(--text-1)] max-w-md mx-auto">
          The page you requested does not exist or has moved.
        </p>
        <Link to="/">
          <Button variant="primary" size="lg">
            Return Home
          </Button>
        </Link>
      </div>
    </main>
  );
}
