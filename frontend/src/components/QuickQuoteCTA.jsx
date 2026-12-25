import { motion } from 'framer-motion';
import { ArrowRight, Zap, ShieldCheck, Clock, Palette } from 'lucide-react';

function StarburstBadge() {
  return (
    <div className="badge-pulse relative flex h-28 w-28 shrink-0 items-center justify-center sm:h-32 sm:w-32">
      <svg viewBox="0 0 140 140" className="relative h-full w-full drop-shadow-[0_10px_22px_rgba(245,158,11,0.35)]">
        <defs>
          <linearGradient id="starburstGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EC4899" />
            <stop offset="55%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#FACC15" />
          </linearGradient>
        </defs>
        <path
          d="M70 4 L83 24 L106 13 L106 37 L131 40 L118 61 L137 76 L115 88 L124 111 L100 109 L94 133 L74 119 L55 135 L48 111 L24 117 L29 93 L7 84 L23 66 L9 44 L33 41 L31 17 L55 25 Z"
          fill="url(#starburstGrad)"
          stroke="#0F172A"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-none">
        <Zap className="mb-0.5 h-4 w-4 text-yellow-100 drop-shadow" />
        <span className="font-display text-xs font-extrabold tracking-tight text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.6)] sm:text-sm">
          FAST
        </span>
        <span className="font-mono text-[9px] font-extrabold uppercase tracking-wider text-yellow-100 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
          TURNAROUND
        </span>
      </div>
    </div>
  );
}

export default function QuickQuoteCTA({ onOpenQuote }) {
  return (
    <section id="quote" className="relative z-20 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-3xl border border-slate-600/70 bg-slate-900/90 p-7 shadow-[0_28px_70px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-11"
        >
          {/* Subtle real plant photo right bleed */}
          <img
            src="/images/press-yg.webp"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.14]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080d1b]/95 via-[#0b1328]/88 to-[#080d1b]/80"
          />

          <div className="relative flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
              <StarburstBadge />
              <div>
                <span className="inline-block rounded-md border border-cyan-400/35 bg-cyan-500/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-cyan-300">
                  Press Allocation &amp; Tooling
                </span>
                <h2 className="headline-industrial mt-2 text-3xl font-bold text-white sm:text-4xl">
                  Schedule Your 8-Color Run
                </h2>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
                  Lock in cylinder engraving, barrier lamination, and slitting capacity for your
                  next pouch, lidding, or folding carton production batch.
                </p>

                <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs font-medium text-amber-200 sm:justify-start">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" /> 7–10 Day Production
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Palette className="h-3.5 w-3.5" /> Free 8-Color Prepress Audit
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5" /> Food-Contact Certified Inks
                  </span>
                </div>
              </div>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={onOpenQuote}
                className="btn-press-primary inline-flex items-center gap-3 rounded-2xl bg-gradient-to-b from-amber-300 via-amber-400 to-orange-500 px-8 py-4 font-display text-lg font-extrabold tracking-wide text-slate-950 cursor-pointer sm:text-xl"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="h-5 w-5 stroke-[2.8]" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
