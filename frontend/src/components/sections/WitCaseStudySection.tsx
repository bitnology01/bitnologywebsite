import { motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Quote,
  ArrowUpRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { CountUp } from '@/components/ui/CountUp';

const WIT_PROGRAMS = [
  'Civil Engineering',
  'Artificial Intelligence & Machine Learning (New 2025)',
  'Computer Science & Engineering',
  'Electronics & Computer Engineering',
  'Electronics & Telecommunication Engineering',
  'Information Technology',
  'Mechanical & Automation Engineering',
];

const CONTRIBUTION_CHECKLIST = [
  { label: 'Delivered Scope', detail: '[WHAT_WE_BUILT]' },
  { label: 'Our Role', detail: '[OUR_ROLE]' },
  { label: 'Technology Stack', detail: '[TECH_USED]' },
  { label: 'Engagement Window', detail: '[DURATION_AND_TEAM]' },
  { label: 'Measured Outcomes', detail: '[RESULTS]' },
];

export function WitCaseStudySection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="wit-case-study"
      className="relative py-24 border-y border-[var(--border-subtle)] bg-[var(--bg-1)] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cinematic Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-3xl space-y-4">
            <Badge variant="accent">
              <GraduationCap size={14} />
              Flagship Case Study
            </Badge>
            <h2 className="text-section text-[var(--text-0)]">
              Walchand Institute of Technology, Solapur
            </h2>
            <p className="text-subhead text-[var(--text-1)]">
              S. A. P. D. Jain Pathshala’s Walchand Institute of Technology,
              Solapur—an autonomous institute established in 1983 and run by the
              SAPDJ Pathshala Trust (est. 1885). Bitnology Solutions contributed
              to its official web presence at{' '}
              <span className="font-mono-label text-[var(--text-0)]">
                witsolapur.org
              </span>
              .
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="https://witsolapur.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="primary" size="md">
                <ExternalLink size={16} />
                Live site
              </Button>
            </a>
          </div>
        </div>

        {/* Main 12-column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Browser-frame mockup with parallax preview */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-0)] overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-2)]/60">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                </div>
                <div className="rounded-full bg-[var(--bg-1)] border border-[var(--border-subtle)] px-4 py-1 text-xs font-mono-label text-[var(--text-1)]">
                  https://witsolapur.org/
                </div>
                <Badge variant="success">Live</Badge>
              </div>

              {/* Neutral preview frame (uses /assets/wit/* if supplied, otherwise structured institutional preview) */}
              <motion.div
                initial={reducedMotion ? undefined : { y: 12, opacity: 0.9 }}
                whileInView={reducedMotion ? undefined : { y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
                className="p-6 sm:p-8 space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
                  <div>
                    <div className="text-xs font-mono-label uppercase tracking-wider text-[var(--text-2)]">
                      Autonomous Institute • Est. 1983
                    </div>
                    <div className="text-xl font-display font-bold text-[var(--text-0)] mt-1">
                      Walchand Institute of Technology, Solapur
                    </div>
                  </div>
                  <span className="text-xs font-mono-label px-3 py-1.5 rounded-lg bg-[var(--bg-1)] border border-[var(--border-subtle)] text-[var(--text-1)]">
                    SAPDJ Pathshala Trust (1885)
                  </span>
                </div>

                {/* Verified Site Sections Preview */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-4">
                    <div className="text-xs font-mono-label text-[#4d6bff] mb-1">
                      HERO &amp; RECOGNITION
                    </div>
                    <p className="text-sm text-[var(--text-1)]">
                      Accreditation &amp; recognition, hero image slider (awards,
                      SIH events, India Today ranking), and “Why choose WIT”.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-4">
                    <div className="text-xs font-mono-label text-[var(--success)] mb-1">
                      NEWS &amp; EVENTS
                    </div>
                    <p className="text-sm text-[var(--text-1)]">
                      Education news, campus announcements, and admissions
                      pathways for students and parents.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-4">
                  <div className="text-xs font-mono-label text-[var(--text-2)] mb-3">
                    7 ACADEMIC PROGRAMS PRESENTED ON THE SITE
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {WIT_PROGRAMS.map((prog) => (
                      <span
                        key={prog}
                        className="text-xs px-2.5 py-1 rounded-md bg-[var(--bg-2)] text-[var(--text-1)] border border-[var(--border-subtle)]"
                      >
                        {prog}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="text-xs font-mono-label text-[var(--text-2)] flex items-center justify-between pt-1">
                  <span>[WIT_SCREENSHOT_PLACEHOLDER: /assets/wit/preview-1.png]</span>
                  <Link
                    to="/work/wit-solapur-official-website"
                    className="text-[#4d6bff] hover:underline inline-flex items-center gap-1"
                  >
                    Full case study <ArrowUpRight size={13} />
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right: "What we contributed" checklist + quote */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-0)] p-6 sm:p-7">
              <h3 className="text-lg font-display font-bold text-[var(--text-0)] mb-5">
                What we contributed
              </h3>

              <ul className="space-y-4">
                {CONTRIBUTION_CHECKLIST.map((item, index) => (
                  <motion.li
                    key={item.label}
                    initial={reducedMotion ? undefined : { opacity: 0, x: -10 }}
                    whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08, duration: 0.35 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={18}
                      className="text-[var(--success)] shrink-0 mt-0.5"
                    />
                    <div>
                      <div className="text-xs font-mono-label uppercase tracking-wider text-[var(--text-2)]">
                        {item.label}
                      </div>
                      <div className="text-sm font-medium text-[var(--text-0)]">
                        {item.detail}
                      </div>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Client Quote Placeholder */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-0)] p-6">
              <Quote size={20} className="text-[#4d6bff] mb-3" />
              <p className="text-sm text-[var(--text-1)] italic leading-relaxed mb-4">
                “[CLIENT_QUOTE: Placeholder for an official statement or quote
                from the Walchand Institute of Technology team once confirmed.]”
              </p>
              <div className="text-xs font-mono-label text-[var(--text-2)]">
                — [CLIENT_REPRESENTATIVE_NAME], [CLIENT_REPRESENTATIVE_ROLE]
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Row with Count-Up */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-0)] p-6">
            <div className="text-3xl font-display font-bold text-[var(--text-0)]">
              <CountUp target={7} />
            </div>
            <div className="text-xs font-mono-label text-[var(--text-2)] mt-1">
              Engineering Programs
            </div>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-0)] p-6">
            <div className="text-3xl font-display font-bold text-[var(--text-0)]">
              <CountUp target={1983} />
            </div>
            <div className="text-xs font-mono-label text-[var(--text-2)] mt-1">
              Institute Established
            </div>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-0)] p-6">
            <div className="text-3xl font-display font-bold text-[var(--success)]">
              [METRIC_VALUE]
            </div>
            <div className="text-xs font-mono-label text-[var(--text-2)] mt-1">
              [METRIC_LABEL_E_G_PAGE_SPEED]
            </div>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-0)] p-6">
            <div className="text-3xl font-display font-bold text-[#4d6bff]">
              [METRIC_VALUE_2]
            </div>
            <div className="text-xs font-mono-label text-[var(--text-2)] mt-1">
              [METRIC_LABEL_E_G_MOBILE_SCORE]
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
