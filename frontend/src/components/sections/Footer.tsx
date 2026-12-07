import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';

export function Footer() {
  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-1)] overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <BrandLogo height={42} />
            <p className="text-sm text-[var(--text-2)] max-w-sm">
              From bits to impact. Bitnology Solutions designs and builds
              dependable web platforms, custom software, and institutional
              digital systems in React and Python.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://witsolapur.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono-label text-[var(--text-1)] hover:text-[#4d6bff]"
              >
                <ExternalLink size={14} />
                WIT Solapur
              </a>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-mono-label uppercase tracking-wider text-[var(--text-2)]">
              Company
            </h3>
            <ul className="space-y-2 text-sm text-[var(--text-1)]">
              <li><Link to="/services" className="hover:text-[var(--text-0)]">Services</Link></li>
              <li><Link to="/work" className="hover:text-[var(--text-0)]">Work</Link></li>
              <li><Link to="/about" className="hover:text-[var(--text-0)]">About</Link></li>
              <li><Link to="/contact" className="hover:text-[var(--text-0)]">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-mono-label uppercase tracking-wider text-[var(--text-2)]">
              Flagship Work
            </h3>
            <ul className="space-y-2 text-sm text-[var(--text-1)]">
              <li>
                <Link to="/work/wit-solapur-official-website" className="hover:text-[var(--text-0)]">
                  WIT Solapur Case Study
                </Link>
              </li>
              <li>
                <a
                  href="https://witsolapur.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--text-0)]"
                >
                  witsolapur.org ↗
                </a>
              </li>
              <li>
                <Link to="/admin" className="text-xs text-[var(--text-2)] hover:text-[var(--text-0)]">
                  Admin Console
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-mono-label uppercase tracking-wider text-[var(--text-2)]">
              Legal
            </h3>
            <ul className="space-y-2 text-sm text-[var(--text-1)]">
              <li><Link to="/privacy" className="hover:text-[var(--text-0)]">Privacy Policy</Link></li>
              <li><Link to="/cookies" className="hover:text-[var(--text-0)]">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-2)]">
          <span>© {new Date().getFullYear()} Bitnology Solutions. All rights reserved.</span>
          <span className="font-mono-label">[COMPANY_LOCATION_CITY], India</span>
        </div>
      </div>
    </footer>
  );
}
