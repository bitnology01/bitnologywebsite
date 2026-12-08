import { useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';

type Category =
  | 'All'
  | 'Institutional Portals'
  | 'Business Automation'
  | 'AI & Smart Systems'
  | 'Web & Mobile Apps';

const CATEGORIES: Category[] = [
  'All',
  'Institutional Portals',
  'Business Automation',
  'AI & Smart Systems',
  'Web & Mobile Apps',
];

interface CaseStudy {
  id: string;
  category: Exclude<Category, 'All'>;
  statusLabel: string;
  title: string;
  description: string;
  outcomes: string[];
  challenge: string;
  solution: string;
  results: string[];
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'wit-solapur',
    category: 'Institutional Portals',
    statusLabel: 'Live Deployment',
    title: 'Walchand Institute of Technology, Solapur — Official Portal',
    description:
      'Upgraded the official web platform for an autonomous engineering institute (est. 1983), organizing 7 engineering departments, student resources, and instant campus-wide announcements on any device.',
    outcomes: [
      '7 Departments Unified',
      'Mobile-First Experience',
      'Instant Updates',
    ],
    challenge:
      'Important notices, department updates, and student resources were scattered across static pages that were hard to update and slow to browse on mobile phones.',
    solution:
      'We designed a clean, unified campus portal where staff can publish announcements in seconds and students can find department schedules, notices, and resources from any device.',
    results: [
      'Unified 7 engineering departments under one fast, easy-to-navigate portal',
      'Cut notice publishing time from hours to under 2 minutes',
      'Smooth mobile experience for thousands of students and parents',
    ],
  },
  {
    id: 'padmashali-matrimony',
    category: 'Web & Mobile Apps',
    statusLabel: 'Live Platform',
    title: 'Padmashali Matrimony — Community Matchmaking Platform',
    description:
      'Designed and built a full-stack community matrimony platform with a member portal, dedicated admin moderation console, and secure backend API for verified matchmaking.',
    outcomes: [
      'Client & Admin Portals',
      'Verified Profiles',
      'Smart Match Filters',
    ],
    challenge:
      'Community members needed a trustworthy, privacy-focused digital space to discover compatible matches without relying on scattered WhatsApp groups or unverified spreadsheets.',
    solution:
      'We engineered a three-part platform—member web app, admin verification console, and RESTful backend—featuring structured profile onboarding, preference-based search, and admin-approved visibility.',
    results: [
      'Separated member experience and admin moderation into dedicated apps for cleaner operations',
      'Structured profile verification and privacy controls to protect member contact details',
      'Fast, mobile-responsive matchmaking flow with multi-criteria partner filtering',
    ],
  },
];

export function WorkSection() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);

  const filtered =
    selectedCategory === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.category === selectedCategory);

  const handleBuildSimilar = () => {
    setActiveStudy(null);
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  };

  return (
    <section
      id="work"
      className="pt-28 pb-24 scroll-mt-20 border-t border-slate-200/80 dark:border-[var(--border-subtle)] bg-white dark:bg-[var(--bg-0)] transition-colors duration-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl space-y-4 mb-10">
          <span className="inline-flex items-center rounded-full bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-500/15 dark:text-blue-400 dark:border-blue-500/25 px-3.5 py-1.5 text-xs font-semibold">
            Work &amp; Case Studies
          </span>
          <h2 className="text-section text-slate-900 dark:text-white">
            Proof over promises.
          </h2>
          <p className="text-subhead text-slate-600 dark:text-slate-300 max-w-2xl">
            Real problems solved across institutions, healthcare, finance, and
            daily business operations.
          </p>
        </div>

        {/* Single-Row Filter Pill Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#1D4ED8] text-white shadow-sm shadow-blue-600/25'
                    : 'bg-slate-100 dark:bg-[var(--bg-1)] text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-[var(--bg-2)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* 2x2 Project Case Study Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((study) => (
              <motion.div
                key={study.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white dark:bg-[var(--bg-1)] border border-slate-200/80 dark:border-[var(--border-subtle)] rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-blue-50 text-blue-700 border border-blue-200/80 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-500/25 px-3 py-1 text-xs font-semibold">
                      {study.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {study.statusLabel}
                    </span>
                  </div>

                  <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                    {study.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {study.description}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-[var(--border-subtle)]">
                  <div className="flex flex-wrap gap-2">
                    {study.outcomes.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-slate-100/90 dark:bg-[var(--bg-0)] border border-slate-200/70 dark:border-[var(--border-subtle)] px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveStudy(study)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] dark:text-[#60a5fa] hover:gap-2.5 transition-all cursor-pointer"
                  >
                    View Case Study <ArrowRight size={15} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Case Study Modal (portaled to body above navbar) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeStudy && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveStudy(null)}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4"
              >
                <motion.div
                  data-lenis-prevent
                  initial={{ opacity: 0, scale: 0.95, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 16 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-2xl rounded-3xl border border-slate-200 dark:border-[var(--border-subtle)] bg-white dark:bg-[var(--bg-1)] p-6 sm:p-8 shadow-2xl space-y-6 max-h-[85vh] overflow-y-auto overscroll-contain"
                >
              <button
                type="button"
                onClick={() => setActiveStudy(null)}
                aria-label="Close case study"
                className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-[var(--border-subtle)] text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X size={18} />
              </button>

              <div className="space-y-2 pr-10">
                <span className="inline-flex items-center rounded-full bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-500/15 dark:text-blue-400 dark:border-blue-500/25 px-3 py-1 text-xs font-semibold">
                  {activeStudy.category}
                </span>
                <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
                  {activeStudy.title}
                </h3>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl bg-amber-50/60 dark:bg-amber-500/10 border border-amber-200/70 dark:border-amber-500/20 p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
                    The Challenge
                  </h4>
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    {activeStudy.challenge}
                  </p>
                </div>

                <div className="rounded-2xl bg-blue-50/60 dark:bg-blue-500/10 border border-blue-200/70 dark:border-blue-500/20 p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-blue-800 dark:text-blue-300 mb-1">
                    The Solution
                  </h4>
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    {activeStudy.solution}
                  </p>
                </div>

                <div className="rounded-2xl bg-emerald-50/60 dark:bg-emerald-500/10 border border-emerald-200/70 dark:border-emerald-500/20 p-4 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                    Key Results
                  </h4>
                  <ul className="space-y-1.5">
                    {activeStudy.results.map((res) => (
                      <li
                        key={res}
                        className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                        />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={handleBuildSimilar}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] hover:bg-[#1e40af] text-white font-semibold px-5 py-3 text-sm shadow-lg shadow-blue-600/25 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  Build Something Similar
                  <ArrowRight size={16} />
                </button>
              </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
