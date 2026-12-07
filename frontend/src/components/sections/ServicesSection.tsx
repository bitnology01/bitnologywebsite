import { motion, useReducedMotion } from 'framer-motion';
import {
  Building2,
  Check,
  Cpu,
  Globe,
  Workflow,
} from 'lucide-react';

const PROCESS_STEPS = [
  {
    step: '01',
    title: '01. Understand Your Goal',
    desc: 'Free 20-min discovery call',
  },
  {
    step: '02',
    title: '02. Clear Plan & Quote',
    desc: 'Fixed timeline & transparent pricing',
  },
  {
    step: '03',
    title: '03. Rapid Build & Demos',
    desc: 'See working progress every week',
  },
  {
    step: '04',
    title: '04. Launch & Long-Term Support',
    desc: 'Team training & 24/7 maintenance',
  },
];

export function ServicesSection() {
  const reducedMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: reducedMotion ? undefined : { opacity: 0, y: 30 },
    whileInView: reducedMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 } as const,
    transition: {
      duration: 0.8,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <section
      id="services"
      className="scroll-mt-24 py-24 bg-[#F8FAFC] dark:bg-[var(--bg-0)] transition-colors duration-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          {...reveal(0)}
          className="text-center max-w-3xl mx-auto space-y-4 mb-14"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-500/15 dark:text-blue-400 dark:border-blue-500/25 px-3.5 py-1.5 text-xs font-semibold">
            ⚡ What We Build
          </span>
          <h2 className="text-section text-slate-900 dark:text-white">
            From idea to working software—for any real-world problem.
          </h2>
          <p className="text-subhead text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Whether you want to launch a new digital product, automate daily
            operations, or solve a complex challenge with AI, we build custom
            systems tailored to your goal.
          </p>
        </motion.div>

        {/* 2x2 Versatile Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Custom Web & Mobile Products */}
          <motion.div
            {...reveal(0)}
            className="bg-white dark:bg-[var(--bg-1)] border border-slate-200/80 dark:border-[var(--border-subtle)] rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-blue-50 text-blue-700 border border-blue-200/80 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-500/25 px-3 py-1 text-xs font-semibold">
                  Launch Your Product
                </span>
                <Globe size={18} className="text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                Custom Web &amp; Mobile Products
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Turn your business idea or service into a fast, intuitive app or
                platform built to attract users and generate revenue.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>Customer booking &amp; service apps</span>
                <span aria-hidden="true">•</span>
                <span>Marketplaces &amp; SaaS products</span>
                <span aria-hidden="true">•</span>
                <span>Modern web platforms</span>
              </div>
            </div>

            {/* Mini Visual Preview 1 */}
            <div className="rounded-xl border border-slate-200/70 dark:border-[var(--border-subtle)] bg-slate-50/80 dark:bg-[var(--bg-0)] p-3 flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-lg bg-white dark:bg-[var(--bg-1)] border border-slate-200 dark:border-[var(--border-subtle)] px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                User App
              </span>
              <span className="rounded-lg bg-white dark:bg-[var(--bg-1)] border border-slate-200 dark:border-[var(--border-subtle)] px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                Live Payments
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg bg-blue-50 dark:bg-blue-500/15 border border-blue-200 dark:border-blue-500/25 px-2.5 py-1.5 text-xs font-semibold text-blue-700 dark:text-blue-300">
                Admin Control <Check size={12} strokeWidth={3} />
              </span>
            </div>
          </motion.div>

          {/* Card 2: End-to-End Business Automation */}
          <motion.div
            {...reveal(0.16)}
            className="bg-white dark:bg-[var(--bg-1)] border border-slate-200/80 dark:border-[var(--border-subtle)] rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/25 px-3 py-1 text-xs font-semibold">
                  Save 15+ Hrs/Week
                </span>
                <Workflow size={18} className="text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                End-to-End Business Automation
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Eliminate repetitive manual tasks and connect your daily
                operations so your team moves faster with zero bottlenecks.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>Automated billing &amp; order flows</span>
                <span aria-hidden="true">•</span>
                <span>Instant WhatsApp/email updates</span>
                <span aria-hidden="true">•</span>
                <span>Connected business tools</span>
              </div>
            </div>

            {/* Mini Visual Preview 2 */}
            <div className="rounded-xl border border-slate-200/70 dark:border-[var(--border-subtle)] bg-slate-50/80 dark:bg-[var(--bg-0)] p-3 flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-lg bg-white dark:bg-[var(--bg-1)] border border-slate-200 dark:border-[var(--border-subtle)] px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                Manual Task
              </span>

              <div className="flex items-center gap-1.5 flex-1 justify-center min-w-[48px]">
                <span className="h-px flex-1 bg-blue-200 dark:bg-blue-800" />
                <motion.span
                  animate={{ x: [-6, 6, -6] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-2.5 w-2.5 rounded-full bg-blue-600 shadow-[0_0_8px_rgba(37,99,235,0.65)]"
                />
                <span className="h-px flex-1 bg-blue-200 dark:bg-blue-800" />
              </div>

              <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/25 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                100% Automated <Check size={12} strokeWidth={3} />
              </span>
            </div>
          </motion.div>

          {/* Card 3: Applied AI & Smart Systems */}
          <motion.div
            {...reveal(0.32)}
            className="bg-white dark:bg-[var(--bg-1)] border border-slate-200/80 dark:border-[var(--border-subtle)] rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-purple-50 text-purple-700 border border-purple-200/80 dark:bg-purple-500/15 dark:text-purple-300 dark:border-purple-500/25 px-3 py-1 text-xs font-semibold">
                  Intelligent &amp; Accurate
                </span>
                <Cpu size={18} className="text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                Applied AI &amp; Smart Systems
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Solve complex real-world problems using smart software—from
                visual camera inspection and document reading to custom AI
                assistants.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>Smart camera &amp; vision detection</span>
                <span aria-hidden="true">•</span>
                <span>Instant document &amp; data extraction</span>
                <span aria-hidden="true">•</span>
                <span>Custom AI trained on your data</span>
              </div>
            </div>

            {/* Mini Visual Preview 3 */}
            <div className="rounded-xl border border-slate-200/70 dark:border-[var(--border-subtle)] bg-slate-50/80 dark:bg-[var(--bg-0)] p-3 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-700 dark:text-purple-300">
                <span className="h-2 w-2 rounded-full bg-purple-500 animate-pulse" />
                AI Vision &amp; Data Active
              </span>
              <span className="rounded-lg bg-purple-50 dark:bg-purple-500/15 border border-purple-200 dark:border-purple-500/25 px-2.5 py-1 text-xs font-semibold text-purple-700 dark:text-purple-300">
                99.4% Accuracy
              </span>
            </div>
          </motion.div>

          {/* Card 4: Institutional & Enterprise Portals */}
          <motion.div
            {...reveal(0.48)}
            className="bg-white dark:bg-[var(--bg-1)] border border-slate-200/80 dark:border-[var(--border-subtle)] rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-amber-50 text-amber-700 border border-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/25 px-3 py-1 text-xs font-semibold">
                  Built to Scale
                </span>
                <Building2 size={18} className="text-amber-600 dark:text-amber-400" />
              </div>
              <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                Institutional &amp; Enterprise Portals
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Reliable, all-in-one management platforms designed for schools,
                clinics, factories, and growing organizations.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>Campus, clinic &amp; facility portals</span>
                <span aria-hidden="true">•</span>
                <span>Staff &amp; operations dashboards</span>
                <span aria-hidden="true">•</span>
                <span>Real-time analytics &amp; reporting</span>
              </div>
            </div>

            {/* Mini Visual Preview 4 */}
            <div className="rounded-xl border border-slate-200/70 dark:border-[var(--border-subtle)] bg-slate-50/80 dark:bg-[var(--bg-0)] p-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <span>Multi-Role Access</span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">•</span>
              <span>Live Reports</span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">•</span>
              <span className="text-emerald-600 dark:text-emerald-400">24/7 Uptime</span>
            </div>
          </motion.div>
        </div>

        {/* Compact "How We Work" Horizontal Process Strip */}
        <motion.div
          {...reveal(0.2)}
          className="bg-slate-50/90 dark:bg-[var(--bg-1)] border border-slate-200 dark:border-[var(--border-subtle)] rounded-2xl p-6 mt-10"
        >
          <div className="mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <h3 className="text-base font-display font-bold text-slate-900 dark:text-white">
              How We Turn Your Problem Into a Working Solution
            </h3>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Clear pricing &amp; weekly demos from day one
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl bg-white dark:bg-[var(--bg-0)] border border-slate-200/80 dark:border-[var(--border-subtle)] p-4"
              >
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {item.title}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
