import { useRef, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Cloud,
  Code2,
  Cpu,
  Layers,
  Pause,
  Play,
  Quote,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { CountUp } from '@/components/ui/CountUp';
import { HeroSystemVisual } from '@/components/HeroSystemVisual';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { WorkSection } from '@/components/sections/WorkSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { ContactSection } from '@/components/sections/ContactSection';
import {
  SERVICES_DATA,
  TESTIMONIALS_DATA,
} from '@/data/siteData';
import { TECH_ITEMS } from '@/components/TechLogos';

const ICON_MAP: Record<string, typeof Code2> = {
  Code2,
  Layers,
  Cpu,
  Cloud,
  Sparkles,
  ShieldCheck,
};

const TIMELINE_STEPS = [
  {
    step: '01',
    title: 'Discover',
    desc: 'We align on business goals, user journeys, and technical constraints.',
  },
  {
    step: '02',
    title: 'Design',
    desc: 'Wireframes, design tokens, and interactive prototypes built for clarity.',
  },
  {
    step: '03',
    title: 'Build',
    desc: 'Clean React frontends and tested Python FastAPI services in agile sprints.',
  },
  {
    step: '04',
    title: 'Launch',
    desc: 'Containerized deployment, SEO checks, and Core Web Vitals tuning.',
  },
  {
    step: '05',
    title: 'Grow',
    desc: 'Telemetry, continuous iteration, and dependable long-term support.',
  },
];

const HERO_STATS = [
  { label: '[PROJECTS]', value: 1, suffix: '+' },
  { label: '[CLIENTS]', value: 1, suffix: '+' },
  { label: '[YEARS]', value: 1, suffix: '+' },
];

export default function HomePage() {
  const reducedMotion = useReducedMotion();
  const [carouselPaused, setCarouselPaused] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 45, active: false });
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const handleHeroMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = ((e.clientX - rect.left) / rect.width) * 100;
    const relY = ((e.clientY - rect.top) / rect.height) * 100;
    setGlowPos({ x: relX, y: relY, active: true });
    setMouseOffset({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  };

  const handleHeroMouseLeave = () => {
    setGlowPos((prev) => ({ ...prev, active: false }));
    setMouseOffset({ x: 0, y: 0 });
  };

  return (
    <main>
      {/* 1. HERO */}
      <section
        id="home"
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className="relative min-h-[88vh] flex items-center overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-0)]"
      >
        {/* Fine dot/hairline grid at 4-6% opacity with radial mask */}
        <div
          className="hero-dot-grid pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        {/* Soft cursor-following radial accent glow + subtle binary grid spotlight */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: glowPos.active ? 1 : 0,
            background: `radial-gradient(380px circle at ${glowPos.x}% ${glowPos.y}%, rgba(29, 78, 216, 0.16), transparent 72%)`,
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 font-mono-label text-[10px] leading-8 tracking-[1.6rem] text-[#1D4ED8]/25 dark:text-[#4d6bff]/25 select-none overflow-hidden transition-opacity duration-300"
          style={{
            opacity: glowPos.active ? 1 : 0,
            WebkitMaskImage: `radial-gradient(240px circle at ${glowPos.x}% ${glowPos.y}%, black 0%, transparent 75%)`,
            maskImage: `radial-gradient(240px circle at ${glowPos.x}% ${glowPos.y}%, black 0%, transparent 75%)`,
          }}
          aria-hidden="true"
        >
          {'0 1 0 1 1 0 0 1 0 1 1 0 1 0 0 1 '.repeat(60)}
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy (45% width on desktop) */}
            <div className="lg:col-span-5 space-y-6">
              <motion.div
                initial={reducedMotion ? undefined : { opacity: 0, y: 32 }}
                animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-500/15 dark:text-blue-400 dark:border-blue-500/25 px-3.5 py-1.5 text-xs font-semibold">
                  ⚡ Intelligent Automation &amp; Custom Software
                </span>
              </motion.div>

              <h1 className="text-hero text-slate-900 dark:text-white">
                <motion.span
                  initial={reducedMotion ? undefined : { opacity: 0, y: 32 }}
                  animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.33, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  Automate the manual work.
                </motion.span>
                <motion.span
                  initial={reducedMotion ? undefined : { opacity: 0, y: 32 }}
                  animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.51, ease: [0.22, 1, 0.36, 1] }}
                  className="block text-blue-700 dark:text-blue-400"
                >
                  Scale what matters.
                </motion.span>
              </h1>

              <motion.p
                initial={reducedMotion ? undefined : { opacity: 0, y: 32 }}
                animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.69, ease: [0.22, 1, 0.36, 1] }}
                className="text-subhead text-slate-600 dark:text-slate-300 max-w-[500px]"
              >
                Bitnology Solutions builds custom software, AI workflows, and
                connected platforms that eliminate repetitive tasks and turn
                complex operations into hands-off systems.
              </motion.p>

              <motion.div
                initial={reducedMotion ? undefined : { opacity: 0, y: 32 }}
                animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.87, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('contact')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] hover:bg-[#1e40af] text-white font-semibold px-6 py-3.5 text-sm shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  Automate Your Workflow
                  <ArrowRight size={18} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('work')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="group inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-[var(--border-strong)] bg-white dark:bg-[var(--bg-1)] hover:border-blue-600 hover:bg-blue-50/50 dark:hover:bg-blue-500/10 text-slate-800 dark:text-[var(--text-0)] font-semibold px-6 py-3.5 text-sm transition-all cursor-pointer"
                >
                  See Real Solutions
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </button>
              </motion.div>

              {/* Proof Strip with Thin Vertical Dividers */}
              <motion.div
                initial={reducedMotion ? undefined : { opacity: 0, y: 32 }}
                animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 1.02, ease: [0.22, 1, 0.36, 1] }}
                className="pt-6 border-t border-slate-200 dark:border-[var(--border-subtle)] grid grid-cols-3 divide-x divide-slate-200 dark:divide-[var(--border-subtle)] max-w-lg"
              >
                <div className="pr-4 flex flex-col">
                  <span className="text-2xl font-display font-bold text-slate-900 dark:text-white">
                    80%
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Less Manual Work
                  </span>
                </div>
                <div className="px-4 flex flex-col">
                  <span className="text-2xl font-display font-bold text-slate-900 dark:text-white">
                    24/7
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Hands-Off Execution
                  </span>
                </div>
                <div className="pl-4 flex flex-col">
                  <span className="text-2xl font-display font-bold text-slate-900 dark:text-white">
                    100%
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Built Around You
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Right Visual Showcase (55% width on desktop) */}
            <div className="lg:col-span-7">
              <HeroSystemVisual mouseOffset={mouseOffset} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHAT WE BUILD & AUTOMATE (#services) */}
      <ServicesSection />

      {/* 3. ABOUT BITNOLOGY SOLUTIONS (#about) */}
      <AboutSection />

      {/* 5. TESTIMONIALS & IMPACT */}
      <TestimonialsSection />

      {/* 6. WORK / PORTFOLIO */}
      <WorkSection />

      {/* 7. FAQ */}
      <FaqSection />

      {/* 8. CONTACT */}
      <ContactSection />
    </main>
  );
}
