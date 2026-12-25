import { motion } from 'framer-motion';
import { ShieldCheck, Palette, Gauge, Layers, ArrowRight, CheckCircle2 } from 'lucide-react';
import FilmstripCarousel from './FilmstripCarousel';
import {
  FILMSTRIP_TOP_ITEMS,
  FILMSTRIP_BOTTOM_ITEMS,
  GRAVURE_STATIONS,
} from '../data/packagingData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: 'easeOut' },
  },
};

export default function HeroSection({ onOpenQuote, pressConsole }) {
  return (
    <section id="top" className="relative z-20 overflow-hidden pb-16 pt-10 sm:pt-12 lg:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mx-auto flex max-w-5xl flex-col items-center text-center"
        >
          {/* Industrial Certification & 8-Color Ink Strip */}
          <motion.div
            variants={fadeUp}
            className="mb-5 inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-slate-600/70 bg-slate-900/80 px-4 py-1.5 shadow-lg backdrop-blur-md"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              ISO 9001 • BRCGS • 8-Color ELS Rotogravure Plant
            </span>
            <span className="hidden h-3 w-px bg-slate-700 sm:inline-block" />
            <div className="flex items-center gap-1" aria-label="8 Gravure Ink Stations">
              {GRAVURE_STATIONS.map((station) => (
                <span
                  key={station.id}
                  title={station.shortName}
                  className="flex h-5 w-5 items-center justify-center rounded font-mono text-[9px] font-extrabold shadow-sm"
                  style={{
                    backgroundColor: station.hex,
                    color: station.id === 'black' ? '#F8FAFC' : '#0F172A',
                  }}
                >
                  {station.code}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Tilted Ribbon Accent Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: -1.6 }}
            whileHover={{ rotate: 0, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 280, damping: 20 }}
            className="mb-4 inline-flex cursor-default items-center gap-2 rounded-xl border border-pink-400/50 bg-gradient-to-r from-pink-600 via-rose-600 to-purple-700 px-5 py-1.5 shadow-[0_8px_24px_rgba(236,72,153,0.3)]"
          >
            <Layers className="h-4 w-4 text-amber-300" />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-white sm:text-sm">
              CMYK + 4 Spot Cylinders • Roll-to-Roll Converting
            </span>
          </motion.div>

          {/* Crisp Architectural Industrial Display Headline */}
          <motion.h1
            variants={fadeUp}
            className="headline-industrial text-4xl font-bold leading-[1.06] text-white sm:text-6xl lg:text-[4.4rem]"
          >
            <span className="headline-gradient-accent">8-Color Precision</span>
            <span className="block text-white">Rotogravure Packaging</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            High-definition commercial printing and multi-layer flexible converting on shaftless
            electronic-line-shaft rotogravure presses. Engineered for{' '}
            <span className="font-semibold text-white">
              stand-up pouches, heat-seal lidding, folding cartons, and shrink sleeves
            </span>{' '}
            with ±0.05 mm closed-loop optical register.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={fadeUp}
            className="mt-7 flex flex-wrap items-center justify-center gap-4"
          >
            <button
              type="button"
              onClick={onOpenQuote}
              className="btn-press-primary inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-amber-300 via-amber-400 to-orange-500 px-7 py-3.5 font-display text-base font-bold tracking-wide text-slate-950 sm:text-lg cursor-pointer"
            >
              <span>Request Production Quote</span>
              <ArrowRight className="h-5 w-5 stroke-[2.6]" />
            </button>

            <a
              href="#previewer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-500/70 bg-slate-900/80 px-6 py-3.5 font-display text-base font-semibold text-white backdrop-blur-md transition hover:border-cyan-400 hover:bg-slate-800 sm:text-lg"
            >
              <Palette className="h-5 w-5 text-cyan-300" />
              <span>Open 8-Color Proof Lab</span>
            </a>
          </motion.div>

          {/* Plant Spec Bar */}
          <motion.div
            variants={fadeUp}
            className="mt-7 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-slate-300 sm:gap-5 sm:text-sm"
          >
            <div className="flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/75 px-3.5 py-2 backdrop-blur-md">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>175–200 LPI Copper Cylinders</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/75 px-3.5 py-2 backdrop-blur-md">
              <Gauge className="h-4 w-4 text-amber-300" />
              <span>420 m/min Continuous Web</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/75 px-3.5 py-2 backdrop-blur-md">
              <Layers className="h-4 w-4 text-cyan-300" />
              <span>Matte, Foil, Spot UV &amp; Eco-Kraft</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Real-Time 8-Color Rotogravure Machine Photo & HMI Console */}
      {pressConsole}

      {/* Two Infinite Scrolling Real-Photo Production Reels */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="showcase" className="mt-14 space-y-5">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-cyan-400" />
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-200">
                Production Output &amp; Converting Line Portfolio — Hover to pause
              </span>
            </div>
            <span className="hidden font-mono text-xs text-amber-300 sm:inline">
              LIVE FLOOR PHOTOGRAPHY
            </span>
          </div>

          <FilmstripCarousel
            items={FILMSTRIP_TOP_ITEMS}
            direction="left"
            label="REEL 01 // LIDDING FOILS • CARTONS • POUCH CONVERTING"
          />
          <FilmstripCarousel
            items={FILMSTRIP_BOTTOM_ITEMS}
            direction="right"
            label="REEL 02 // SPOT INKS • TURRET UNWIND • QUALITY DESK"
          />
        </div>
      </div>
    </section>
  );
}
