import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'How much does a custom software or automation project cost?',
    a: 'Every project is priced around your exact goals—never bloated packages. Simple workflow automations are budget-friendly, while full custom platforms receive a clear, fixed quote after a free 20-minute call with zero hidden fees.',
  },
  {
    q: 'How long does it take to build and launch?',
    a: 'Focused automations and ready-to-launch tools typically go live in 1 to 2 weeks. Larger custom web/mobile apps or institutional portals usually take 3 to 6 weeks, with weekly live demos so you see steady progress.',
  },
  {
    q: 'Do I need to be technical to work with you?',
    a: "Not at all. Just tell us what's slowing you down or what idea you want to launch in plain English. We handle the entire build, setup, and easy training for your team.",
  },
  {
    q: 'Who owns the software and data after completion?',
    a: 'You own 100% of your custom software and business data. There is zero vendor lock-in—everything is built for your long-term independence.',
  },
  {
    q: 'Can you work with the spreadsheets or apps we already use?',
    a: 'Yes. Whether your team uses Excel, Google Sheets, WhatsApp, billing tools, or an existing website, we connect them smoothly without disrupting your daily operations.',
  },
  {
    q: 'Do you provide ongoing support and maintenance after launch?',
    a: 'Yes. Every build includes free post-launch support, plus optional, affordable monthly maintenance plans to handle updates, backups, and new features as you scale.',
  },
];

export function FaqSection() {
  const reducedMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-24 py-20 bg-slate-50/60 dark:bg-[var(--bg-0)] border-t border-slate-200/80 dark:border-[var(--border-subtle)] transition-colors duration-200"
    >
      <motion.div
        initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
        whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column (Sticky on Desktop) */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <span className="inline-flex items-center rounded-full bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-500/15 dark:text-blue-400 dark:border-blue-500/25 px-3.5 py-1 text-xs font-semibold">
              Common Questions
            </span>

            <h2 className="text-section text-slate-900 dark:text-white">
              Got questions? We&apos;ve got clear answers.
            </h2>

            <p className="text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
              Everything you need to know about working with Bitnology
              Solutions—in plain English.
            </p>

            <div className="pt-2 text-sm text-slate-600 dark:text-slate-400">
              Still have a specific question?{' '}
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById('contact')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className="inline-flex items-center gap-1 font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
              >
                Ask us directly <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* Right Column: 6 Expandable Accordion Cards */}
          <div className="lg:col-span-8 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className={`bg-white dark:bg-[var(--bg-1)] border rounded-2xl overflow-hidden transition-all duration-200 ${
                    isOpen
                      ? 'border-blue-600/40 dark:border-blue-500/40 shadow-sm'
                      : 'border-slate-200/80 dark:border-[var(--border-subtle)]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="text-base font-display font-bold text-slate-900 dark:text-white">
                      {item.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="shrink-0 text-slate-500 dark:text-slate-400"
                    >
                      <ChevronDown size={18} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
