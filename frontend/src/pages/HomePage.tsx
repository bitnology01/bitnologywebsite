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

        {/* Soft cursor-following radial accent glow (no solid tiles) */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: glowPos.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${glowPos.x}% ${glowPos.y}%, rgba(0, 30, 255, 0.14), transparent 72%)`,
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <motion.div
              initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6 space-y-6"
            >
              <Badge variant="accent">From bits to impact</Badge>

              <h1 className="text-hero text-[var(--text-0)]">
                Small digital units.{' '}
                <span className="shimmer-text">
                  Real, useful systems.
                </span>
              </h1>

              <p className="text-subhead text-[var(--text-1)] max-w-xl">
                Bitnology Solutions is an IT engineering studio building fast
                web platforms, custom software, and institutional portals in
                React and Python.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link to="/contact">
                  <Button variant="primary" size="lg">
                    Start a project
                    <ArrowRight size={18} />
                  </Button>
                </Link>
                <Link to="/work" className="group">
                  <Button
                    variant="outline"
                    size="lg"
                    className="group-hover:border-[#001EFF] group-hover:bg-[var(--accent-soft)] transition-all"
                  >
                    See our work
                    <ArrowRight
                      size={17}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </Button>
                </Link>
              </div>

              {/* Slim Stats Row under CTAs */}
              <div className="pt-6 border-t border-[var(--border-subtle)] grid grid-cols-3 gap-6 max-w-md">
                {HERO_STATS.map((item) => (
                  <div key={item.label} className="flex flex-col">
                    <span className="text-2xl font-display font-bold text-[var(--text-0)]">
                      <CountUp target={item.value} suffix={item.suffix} />
                    </span>
                    <span className="text-[11px] font-mono-label text-[var(--text-2)] mt-0.5">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Live System Visual (~560px desktop, hidden < 1024px) */}
            <div className="lg:col-span-6">
              <HeroSystemVisual mouseOffset={mouseOffset} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHAT WE DO — BENTO GRID */}
      <section className="py-24 bg-[var(--bg-0)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-14">
            <Badge variant="neutral">What we do</Badge>
            <h2 className="text-section text-[var(--text-0)]">
              Engineering across the full stack
            </h2>
            <p className="text-subhead text-[var(--text-1)]">
              Focused capabilities designed to take products from initial
              architecture to reliable production.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES_DATA.map((service, idx) => {
              const Icon = ICON_MAP[service.iconName] || Code2;
              return (
                <motion.div
                  key={service.id}
                  initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.05, duration: 0.4 }}
                  className="group relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#001EFF]/50 flex flex-col justify-between"
                >
                  <div>
                    <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[#4d6bff]">
                      <Icon size={22} />
                    </div>
                    <h3 className="text-xl font-display font-bold text-[var(--text-0)] mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[var(--text-1)] leading-relaxed">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[var(--border-subtle)]">
                    <div className="flex flex-wrap gap-1.5 mb-4 opacity-80 group-hover:opacity-100 transition-opacity">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-mono-label px-2.5 py-0.5 rounded-md bg-[var(--bg-2)] text-[var(--text-1)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={`/services#${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4d6bff] group-hover:gap-2.5 transition-all"
                    >
                      Learn more <ArrowRight size={15} />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. HOW WE WORK — HORIZONTAL TIMELINE */}
      <section className="py-24 bg-[var(--bg-0)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-14">
            <Badge variant="neutral">How we work</Badge>
            <h2 className="text-section text-[var(--text-0)]">
              Five deliberate stages from idea to scale
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {TIMELINE_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.08, duration: 0.4 }}
                className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono-label text-2xl font-bold text-[#4d6bff]">
                    {item.step}
                  </span>
                  {idx < TIMELINE_STEPS.length - 1 && (
                    <ArrowRight
                      size={16}
                      className="hidden lg:block text-[var(--text-2)]"
                    />
                  )}
                </div>
                <h3 className="text-lg font-display font-bold text-[var(--text-0)] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--text-1)]">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TECH STACK MARQUEE */}
      <section className="py-14 border-y border-[var(--border-subtle)] bg-[var(--bg-1)] overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-6 flex items-center justify-between">
          <span className="text-xs font-mono-label uppercase tracking-wider text-[var(--text-2)]">
            Technologies we ship with
          </span>
        </div>

        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[var(--bg-1)] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[var(--bg-1)] to-transparent z-10" />

          <div className="animate-marquee gap-4 px-4">
            {[...TECH_ITEMS, ...TECH_ITEMS].map((tech, idx) => (
              <div
                key={`${tech.name}-${idx}`}
                className="inline-flex items-center gap-3 px-5 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-0)] text-sm font-mono-label font-medium text-[var(--text-0)] whitespace-nowrap shrink-0"
              >
                {tech.icon}
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS & IMPACT */}
      <section className="py-24 bg-[var(--bg-0)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="space-y-3">
              <Badge variant="neutral">Testimonials &amp; Impact</Badge>
              <h2 className="text-section text-[var(--text-0)]">
                What partners say about working with us
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setCarouselPaused((p) => !p)}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-1)] px-3.5 py-2 text-xs font-mono-label text-[var(--text-1)] hover:text-[var(--text-0)] cursor-pointer self-start"
            >
              {carouselPaused ? <Play size={14} /> : <Pause size={14} />}
              {carouselPaused ? 'Resume' : 'Pause'}
            </button>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            onMouseEnter={() => setCarouselPaused(true)}
            onMouseLeave={() => setCarouselPaused(false)}
          >
            {TESTIMONIALS_DATA.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-7 flex flex-col justify-between"
              >
                <div>
                  <Quote size={20} className="text-[#4d6bff] mb-4" />
                  <p className="text-sm text-[var(--text-1)] leading-relaxed mb-6">
                    “{item.quote}”
                  </p>
                </div>
                <div className="pt-4 border-t border-[var(--border-subtle)]">
                  <div className="text-sm font-semibold text-[var(--text-0)]">
                    {item.author}
                  </div>
                  <div className="text-xs font-mono-label text-[var(--text-2)]">
                    {item.role} • {item.company}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CLOSING CTA BAND */}
      <section className="relative py-24 border-t border-[var(--border-subtle)] bg-[var(--bg-1)] overflow-hidden">
        <div
          className="hero-dot-grid pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <Badge variant="accent">Ready when you are</Badge>
          <h2 className="text-section text-[var(--text-0)]">
            Have a system to build or a site to modernize?
          </h2>
          <p className="text-subhead text-[var(--text-1)] max-w-2xl mx-auto">
            Tell us what you are aiming for. We will respond within one
            business day with a clear technical plan.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <Button variant="primary" size="lg">
                Start a project
                <ArrowRight size={18} />
              </Button>
            </Link>
            <Link to="/work">
              <Button variant="outline" size="lg">
                Explore case studies
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
