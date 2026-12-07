import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface HeroSystemVisualProps {
  mouseOffset: { x: number; y: number };
}

const FASTAPI_SNIPPET = `@app.get("/api/v1/health")
async def health():
    return {"status": "ok"}`;

export function HeroSystemVisual({ mouseOffset }: HeroSystemVisualProps) {
  const reducedMotion = useReducedMotion();
  const [typedLength, setTypedLength] = useState(
    reducedMotion ? FASTAPI_SNIPPET.length : 0
  );

  useEffect(() => {
    if (reducedMotion) {
      setTypedLength(FASTAPI_SNIPPET.length);
      return;
    }

    let index = 0;
    const interval = setInterval(() => {
      index += 1;
      if (index <= FASTAPI_SNIPPET.length) {
        setTypedLength(index);
      } else {
        clearInterval(interval);
      }
    }, 36);

    return () => clearInterval(interval);
  }, [reducedMotion]);

  const px = (depth: number) =>
    reducedMotion ? 0 : mouseOffset.x * depth;
  const py = (depth: number) =>
    reducedMotion ? 0 : mouseOffset.y * depth;

  return (
    <div
      className="hidden lg:block relative w-full max-w-[560px] h-[470px] mx-auto select-none"
      aria-hidden="true"
    >
      {/* SVG Circuit Line connecting top dark dot -> browser -> bottom blue dot with 6s glowing pulse */}
      <svg
        viewBox="0 0 560 470"
        className="pointer-events-none absolute inset-0 h-full w-full z-20 overflow-visible"
        fill="none"
      >
        <defs>
          <filter id="circuitGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <path
            id="bitnologyCircuitPath"
            d="M 108 42 L 108 92 Q 108 112 128 112 L 430 112 Q 450 112 450 132 L 450 356 Q 450 376 430 376 L 372 376 L 372 426"
          />
        </defs>

        {/* Base subtle circuit trace */}
        <use
          href="#bitnologyCircuitPath"
          stroke="currentColor"
          className="text-[#001EFF]/25 dark:text-[#4d6bff]/30"
          strokeWidth="1.75"
          strokeLinecap="round"
        />

        {/* Top small dark dot */}
        <circle
          cx="108"
          cy="42"
          r="5"
          className="fill-[#0f172a] dark:fill-[#cbd5e1] stroke-[var(--bg-0)]"
          strokeWidth="2"
        />

        {/* Bottom blue dot */}
        <circle cx="372" cy="426" r="5.5" fill="#001EFF" />

        {/* Ripple at bottom blue dot every ~6s */}
        {!reducedMotion && (
          <circle
            cx="372"
            cy="426"
            r="6"
            stroke="#001EFF"
            strokeWidth="2"
            fill="none"
          >
            <animate
              attributeName="r"
              values="5;18;5"
              keyTimes="0;0.25;1"
              dur="6s"
              begin="3.4s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.9;0;0"
              keyTimes="0;0.25;1"
              dur="6s"
              begin="3.4s"
              repeatCount="indefinite"
            />
          </circle>
        )}

        {/* Glowing blue pulse traveling along the circuit every ~6s */}
        {!reducedMotion && (
          <circle r="4.5" fill="#4d6bff" filter="url(#circuitGlow)">
            <animateMotion
              dur="6s"
              repeatCount="indefinite"
              keyPoints="0;1;1"
              keyTimes="0;0.58;1"
              calcMode="linear"
            >
              <mpath href="#bitnologyCircuitPath" />
            </animateMotion>
            <animate
              attributeName="opacity"
              values="0;1;1;0;0"
              keyTimes="0;0.05;0.55;0.6;1"
              dur="6s"
              repeatCount="indefinite"
            />
          </circle>
        )}
      </svg>

      {/* CENTER: Glass Browser-Window Mockup (layer 1: ~8px parallax) */}
      <motion.div
        style={{
          transform: `translate3d(${px(8)}px, ${py(8)}px, 0)`,
        }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] rounded-2xl border border-[var(--border-strong)] bg-[var(--glass)] backdrop-blur-xl shadow-[0_28px_60px_-15px_rgba(0,0,0,0.38)] overflow-hidden z-10 transition-transform duration-150 ease-out"
      >
        {/* Browser Chrome */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--border-subtle)] bg-[var(--bg-2)]/70">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-1)] px-3 py-0.5 text-[10px] font-mono-label text-[var(--text-2)]">
            portal.bitnology.dev
          </span>
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
        </div>

        {/* Mini Portal UI */}
        <div className="p-4 space-y-3.5">
          {/* Mini Nav */}
          <div className="flex items-center justify-between">
            <div className="h-2.5 w-16 rounded-full bg-[#001EFF]/75" />
            <div className="flex gap-2">
              <div className="h-2 w-8 rounded-full bg-[var(--border-strong)]" />
              <div className="h-2 w-8 rounded-full bg-[var(--border-strong)]" />
              <div className="h-2 w-8 rounded-full bg-[var(--border-strong)]" />
            </div>
          </div>

          {/* Hero Skeleton / [WIT_SCREENSHOT] slot */}
          <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-0)]/80 p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono-label text-[#4d6bff]">
                [WIT_SCREENSHOT]
              </span>
              <span className="text-[9px] font-mono-label text-[var(--text-2)]">
                16:9 preview
              </span>
            </div>
            <div className="h-3 w-3/4 rounded bg-[var(--bg-2)]" />
            <div className="h-2 w-1/2 rounded bg-[var(--bg-2)]/70" />
            <div className="pt-1 flex gap-2">
              <div className="h-5 w-16 rounded-md bg-[#001EFF]/85" />
              <div className="h-5 w-14 rounded-md border border-[var(--border-strong)]" />
            </div>
          </div>

          {/* 3 Mini Cards */}
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-1)]/85 p-2.5 space-y-1.5"
              >
                <div className="h-2 w-5 rounded bg-[#001EFF]/40" />
                <div className="h-2 w-full rounded bg-[var(--bg-2)]" />
                <div className="h-1.5 w-2/3 rounded bg-[var(--bg-2)]/70" />
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* FLOATING CARD A: KPI Card ("99.9% uptime" + animated sparkline) */}
      <motion.div
        style={{
          transform: `translate3d(${px(-11)}px, ${py(-11)}px, 0)`,
        }}
        animate={reducedMotion ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-0 top-6 w-48 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-1)]/95 backdrop-blur-md p-3.5 shadow-xl z-30"
      >
        <div className="text-[10px] font-mono-label uppercase tracking-wider text-[var(--text-2)]">
          System Reliability
        </div>
        <div className="mt-1 flex items-baseline justify-between">
          <span className="text-lg font-display font-bold text-[var(--text-0)]">
            99.9% uptime
          </span>
        </div>
        <svg viewBox="0 0 140 32" className="mt-2 h-7 w-full" fill="none">
          <path
            d="M2 24 L22 20 L40 22 L62 12 L84 15 L106 8 L138 5"
            stroke="#10B981"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="180"
            strokeDashoffset={reducedMotion ? 0 : 180}
          >
            {!reducedMotion && (
              <animate
                attributeName="stroke-dashoffset"
                values="180;0;0;180"
                keyTimes="0;0.45;0.85;1"
                dur="4s"
                repeatCount="indefinite"
              />
            )}
          </path>
        </svg>
      </motion.div>

      {/* FLOATING CARD B: Code Card (FastAPI typing snippet) */}
      <motion.div
        style={{
          transform: `translate3d(${px(12)}px, ${py(-9)}px, 0)`,
        }}
        animate={reducedMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-0 top-12 w-60 rounded-2xl border border-[var(--border-strong)] bg-[#0b1120] text-slate-100 p-3.5 shadow-2xl z-30"
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-mono-label text-sky-400">main.py</span>
          <span className="text-[9px] font-mono-label text-slate-400">FastAPI</span>
        </div>
        <pre className="font-mono-label text-[11px] leading-relaxed text-slate-200 whitespace-pre-wrap">
          {FASTAPI_SNIPPET.slice(0, typedLength)}
          {!reducedMotion && typedLength < FASTAPI_SNIPPET.length && (
            <span className="inline-block w-1.5 h-3.5 bg-[#4d6bff] ml-0.5 align-middle animate-pulse" />
          )}
        </pre>
      </motion.div>

      {/* FLOATING CARD C: Status Chip ("Deployed" + green pulsing dot) */}
      <motion.div
        style={{
          transform: `translate3d(${px(-10)}px, ${py(10)}px, 0)`,
        }}
        animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-6 bottom-12 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-[var(--bg-1)]/95 backdrop-blur-md px-4 py-2 shadow-lg z-30"
      >
        <span className="relative flex h-2.5 w-2.5">
          {!reducedMotion && (
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          )}
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
        </span>
        <span className="text-xs font-mono-label font-semibold text-[var(--text-0)]">
          Deployed
        </span>
      </motion.div>

      {/* FLOATING CARD D: Tech Chips (React, Python, PostgreSQL) */}
      <motion.div
        style={{
          transform: `translate3d(${px(10)}px, ${py(11)}px, 0)`,
        }}
        animate={reducedMotion ? undefined : { y: [0, 7, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-2 bottom-6 flex items-center gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-1)]/95 backdrop-blur-md px-3.5 py-2.5 shadow-xl z-30"
      >
        {['React', 'Python', 'PostgreSQL'].map((tech) => (
          <span
            key={tech}
            className="rounded-lg bg-[var(--bg-2)] px-2.5 py-1 text-[11px] font-mono-label font-medium text-[var(--text-0)] border border-[var(--border-subtle)]"
          >
            {tech}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
