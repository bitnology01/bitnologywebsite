import { motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Handshake,
  Lightbulb,
  MessageSquareText,
  ShieldCheck,
  Users,
} from 'lucide-react';

const WHY_US_CARDS = [
  {
    title: 'Problem-First Approach',
    desc: 'We focus on your business goals and ROI first, picking the smartest, simplest way to solve your problem.',
    icon: Lightbulb,
    iconBg: 'bg-blue-50 dark:bg-blue-500/15',
    iconColor: 'text-blue-600 dark:text-blue-400',
  },
  {
    title: 'Zero Jargon, Full Transparency',
    desc: 'Clear fixed timelines, weekly working previews, and plain-English updates at every step.',
    icon: MessageSquareText,
    iconBg: 'bg-emerald-50 dark:bg-emerald-500/15',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
  },
  {
    title: 'Dedicated Long-Term Support',
    desc: "We don't just hand over software and vanish—we train your staff and maintain your system as you grow.",
    icon: Handshake,
    iconBg: 'bg-purple-50 dark:bg-purple-500/15',
    iconColor: 'text-purple-600 dark:text-purple-400',
  },
];

const SECTORS = [
  'Growing Businesses & SMEs',
  'Schools & Institutions',
  'Clinics & Healthcare',
  'Retail & Operations',
  'New Startup Products',
];

export function AboutSection() {
  const reducedMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: reducedMotion ? undefined : { opacity: 0, y: 28 },
    whileInView: reducedMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 } as const,
    transition: {
      duration: 0.8,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <section
      id="about"
      className="scroll-mt-24 py-24 bg-white dark:bg-[var(--bg-0)] border-t border-slate-200/80 dark:border-[var(--border-subtle)] transition-colors duration-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column (55% width on desktop) */}
          <motion.div {...reveal(0)} className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center rounded-full bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-500/15 dark:text-blue-400 dark:border-blue-500/25 px-3.5 py-1.5 text-xs font-semibold">
              About Bitnology Solutions
            </span>

            <h2 className="text-section text-slate-900 dark:text-white">
              Practical problem-solvers building software that pays for itself.
            </h2>

            <div className="space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              <p>
                We started Bitnology Solutions with a simple belief: software
                should adapt to your business, not the other way around. Too
                many teams waste hours every day on repetitive manual tasks or
                struggle with rigid, complicated tools.
              </p>
              <p>
                We partner directly with business owners, institutions, and
                founders to solve real-world operational challenges—designing
                fast, reliable custom software that saves time, reduces errors,
                and helps your business scale effortlessly.
              </p>
            </div>

            {/* Bottom Trust Strip */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
              <div className="rounded-2xl border border-slate-200/80 dark:border-[var(--border-subtle)] bg-slate-50/70 dark:bg-[var(--bg-1)] p-4 flex items-start gap-3">
                <ShieldCheck
                  size={20}
                  className="text-blue-600 dark:text-blue-400 shrink-0 mt-0.5"
                />
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    100% Ownership
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    Your software &amp; data belong completely to you
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200/80 dark:border-[var(--border-subtle)] bg-slate-50/70 dark:bg-[var(--bg-1)] p-4 flex items-start gap-3">
                <Users
                  size={20}
                  className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                />
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    Direct Access
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    Work directly with the builders, no middlemen
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column (45% width on desktop) — 3 "Why Work With Us" Cards */}
          <div className="lg:col-span-5 space-y-4">
            {WHY_US_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  {...reveal(0.15 * (idx + 1))}
                  className="bg-white dark:bg-[var(--bg-1)] border border-slate-200/80 dark:border-[var(--border-subtle)] rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex items-start gap-4"
                >
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${card.iconBg} ${card.iconColor}`}
                  >
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3 className="text-base font-display font-bold text-slate-900 dark:text-white">
                      {card.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Strip: Who We Build For */}
        <motion.div
          {...reveal(0.25)}
          className="mt-14 pt-8 border-t border-slate-200/80 dark:border-[var(--border-subtle)] flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        >
          <span className="text-[11px] font-mono-label font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 shrink-0">
            SOLUTIONS BUILT FOR EVERY SECTOR
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {SECTORS.map((sector) => (
              <span
                key={sector}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 dark:border-[var(--border-subtle)] bg-slate-50 dark:bg-[var(--bg-1)] px-3.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200"
              >
                <CheckCircle2
                  size={12}
                  className="text-blue-600 dark:text-blue-400 shrink-0"
                />
                {sector}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
