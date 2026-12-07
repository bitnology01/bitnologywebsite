import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  FileSpreadsheet,
  FileText,
  MessageSquare,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

const BEFORE_INPUTS = [
  {
    id: 0,
    label: 'Paper Bills & PDFs',
    icon: FileText,
  },
  {
    id: 1,
    label: 'Excel Sheets',
    icon: FileSpreadsheet,
  },
  {
    id: 2,
    label: 'WhatsApp Orders',
    icon: MessageSquare,
  },
];

const AFTER_OUTPUTS = [
  {
    id: 0,
    label: 'Instant Invoices Sent',
  },
  {
    id: 1,
    label: 'Stock & Accounts Updated',
  },
  {
    id: 2,
    label: 'Daily Profit Report on Phone',
  },
];

export function HeroSystemVisual({
  mouseOffset = { x: 0, y: 0 },
}: {
  mouseOffset?: { x: number; y: number };
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeSeq, setActiveSeq] = useState(0);

  // Sequentially light up the 3 automated outputs in a calm 4-second cycle
  useEffect(() => {
    if (hoveredIndex !== null) return;
    const timer = setInterval(() => {
      setActiveSeq((prev) => (prev + 1) % AFTER_OUTPUTS.length);
    }, 1333);
    return () => clearInterval(timer);
  }, [hoveredIndex]);

  const highlightedIndex = hoveredIndex !== null ? hoveredIndex : activeSeq;

  return (
    <motion.div
      initial={{ opacity: 0, x: 24, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      transition={{ duration: 1.0, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-xl select-none"
      style={{
        transform: `perspective(1000px) rotateX(${mouseOffset.y * -2.5}deg) rotateY(${mouseOffset.x * 2.5}deg)`,
        transition: 'transform 180ms ease-out',
      }}
    >
      {/* Subtle radial glow behind showcase */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-3xl bg-[radial-gradient(circle_at_50%_45%,rgba(29,78,216,0.16),transparent_70%)] blur-2xl"
      />

      {/* Floating Showcase Card */}
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="relative rounded-2xl border border-slate-200/80 dark:border-[var(--border-subtle)] bg-white/90 dark:bg-[var(--bg-1)]/95 backdrop-blur-md p-6 shadow-xl shadow-slate-200/60 dark:shadow-black/25 transition-colors duration-200"
      >
        {/* STAGE 1: BEFORE — MANUAL & SLOW */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              Before: Manual &amp; Slow
            </span>
            <span className="rounded-full bg-amber-50 dark:bg-amber-500/15 border border-amber-200/80 dark:border-amber-500/25 px-2.5 py-0.5 text-[11px] font-medium text-amber-700 dark:text-amber-300">
              4+ hrs/day wasted
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {BEFORE_INPUTS.map((item, idx) => {
              const Icon = item.icon;
              const isHighlighted = highlightedIndex === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2.5 text-center transition-all cursor-pointer ${
                    isHighlighted
                      ? 'border-blue-400 bg-blue-50/90 dark:bg-blue-500/15 text-blue-800 dark:text-blue-200 shadow-sm'
                      : 'border-amber-200/70 dark:border-amber-500/20 bg-amber-50/60 dark:bg-amber-500/5 text-slate-700 dark:text-slate-300 hover:border-blue-300'
                  }`}
                >
                  <Icon
                    size={15}
                    className={`shrink-0 ${
                      isHighlighted
                        ? 'text-blue-600 dark:text-blue-400'
                        : 'text-amber-600 dark:text-amber-400'
                    }`}
                  />
                  <span className="text-[11px] font-medium leading-tight">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* STAGE 2: ANIMATED CONNECTOR & BITNOLOGY SMART HUB */}
        <div className="relative my-2 flex flex-col items-center justify-center">
          <svg
            viewBox="0 0 360 72"
            className="w-full h-16 overflow-visible"
            aria-hidden="true"
          >
            {/* 3 Converging Paths from Stage 1 to Center Hub */}
            <path
              d="M60,0 C60,26 180,14 180,36"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-slate-200 dark:text-slate-700"
            />
            <path
              d="M180,0 L180,36"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-slate-200 dark:text-slate-700"
            />
            <path
              d="M300,0 C300,26 180,14 180,36"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-slate-200 dark:text-slate-700"
            />

            {/* Downward Line from Hub to Stage 3 */}
            <path
              d="M180,36 L180,72"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              className="text-blue-300 dark:text-blue-700"
            />

            {/* Glowing Blue Light Pulses Traveling Along Paths (2.8s Loop) */}
            <motion.circle
              r="3.8"
              fill="#2563EB"
              initial={{ cx: 60, cy: 0, opacity: 0 }}
              animate={{
                cx: [60, 110, 180, 180],
                cy: [0, 18, 36, 72],
                opacity: [0, 1, 1, 0],
              }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.circle
              r="3.8"
              fill="#2563EB"
              initial={{ cx: 180, cy: 0, opacity: 0 }}
              animate={{
                cx: [180, 180, 180],
                cy: [0, 36, 72],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2.8,
                delay: 0.93,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.circle
              r="3.8"
              fill="#2563EB"
              initial={{ cx: 300, cy: 0, opacity: 0 }}
              animate={{
                cx: [300, 250, 180, 180],
                cy: [0, 18, 36, 72],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: 2.8,
                delay: 1.86,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </svg>

          {/* Central Bitnology Smart Hub */}
          <div className="absolute top-1/2 -translate-y-1/2 flex items-center justify-center">
            <motion.span
              animate={{ scale: [1, 1.35, 1], opacity: [0.45, 0, 0.45] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute h-12 w-12 rounded-full bg-blue-500/35"
            />
            <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-500/30">
              <Sparkles size={18} />
            </div>
          </div>
        </div>

        {/* STAGE 3: AFTER — AUTOMATED & DONE */}
        <div className="rounded-2xl border border-blue-100 dark:border-blue-500/20 bg-gradient-to-br from-blue-50/70 via-white to-emerald-50/40 dark:from-blue-950/30 dark:via-[var(--bg-0)] dark:to-emerald-950/20 p-4 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">
              After: Automated &amp; Done
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              <TrendingUp size={13} />
              +15 hrs/wk saved
            </span>
          </div>

          {/* Mini Animated Upward Revenue / Progress Chart */}
          <div className="rounded-xl border border-slate-200/70 dark:border-[var(--border-subtle)] bg-white/90 dark:bg-[var(--bg-1)] px-3.5 py-2.5 flex items-center justify-between gap-4">
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Daily Business Efficiency
              </div>
              <div className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
                80% Faster Operations
              </div>
            </div>
            <svg viewBox="0 0 120 38" className="w-28 h-9 shrink-0 overflow-visible">
              <defs>
                <linearGradient id="miniChartFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M2,34 L26,28 L52,22 L78,14 L118,4 L118,38 L2,38 Z"
                fill="url(#miniChartFill)"
              />
              <motion.path
                d="M2,34 L26,28 L52,22 L78,14 L118,4"
                fill="none"
                stroke="#1D4ED8"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="140"
                initial={{ strokeDashoffset: 140 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 1.2, delay: 1.1, ease: 'easeOut' }}
              />
              <circle cx="118" cy="4" r="3.5" fill="#10B981" />
            </svg>
          </div>

          {/* 3 Clean Status Badges Lighting Up in Sequence */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {AFTER_OUTPUTS.map((out, idx) => {
              const isLit = highlightedIndex === idx;
              return (
                <div
                  key={out.id}
                  className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-2 transition-all duration-300 ${
                    isLit
                      ? 'border-emerald-300 dark:border-emerald-500/40 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 shadow-sm scale-[1.02]'
                      : 'border-slate-200/80 dark:border-[var(--border-subtle)] bg-white/80 dark:bg-[var(--bg-1)] text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <span
                    className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                      isLit
                        ? 'bg-emerald-500 text-white'
                        : 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                    }`}
                  >
                    <Check size={10} strokeWidth={3} />
                  </span>
                  <span className="text-[11px] font-semibold leading-tight">
                    {out.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
