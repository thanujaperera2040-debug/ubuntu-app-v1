import { motion } from 'framer-motion';
import { Layers, Package, Gauge, CheckCircle2, ShieldCheck } from 'lucide-react';
import { CAPABILITIES } from '../data/packagingData';

const ICON_MAP = {
  Layers,
  Package,
  Gauge,
};

function CapabilityCard({ cap, index }) {
  const Icon = ICON_MAP[cap.iconName] || Layers;

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: index * 0.1 }}
      className="flex"
    >
      <article
        style={{ '--tilt-deg': `${cap.tiltAngle}deg` }}
        className="tilted-ribbon-card group relative flex w-full flex-col justify-between overflow-visible rounded-2xl border border-slate-600/60 bg-slate-900/90 p-5 pt-10 shadow-[0_22px_50px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:border-amber-300/60"
      >
        {/* Tilted Yellow-to-Orange Ribbon Badge that Snaps Straight on Hover */}
        <div className="tilted-ribbon-badge absolute -top-4 left-4 right-4 z-20 flex items-center justify-center rounded-xl border border-amber-200/70 bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500 px-3 py-2 text-center shadow-[0_6px_0_#92400e,0_12px_24px_rgba(245,158,11,0.3)]">
          <span className="font-display text-xs font-extrabold tracking-wide text-slate-950 sm:text-[13px]">
            {cap.badgeTitle}
          </span>
        </div>

        <div>
          {/* Real Plant Photography Header */}
          <div className="relative mt-2 h-40 w-full overflow-hidden rounded-xl border border-slate-700/80 bg-slate-950">
            <img
              src={cap.image}
              alt={cap.subtitle}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
            <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between gap-2">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-slate-950/85 backdrop-blur"
                style={{ color: cap.accentColor }}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="rounded-lg border border-white/15 bg-slate-950/85 px-2.5 py-1 text-right backdrop-blur">
                <div className="font-mono text-[9px] uppercase tracking-wider text-slate-400">
                  {cap.metricLabel}
                </div>
                <div className="font-display text-sm font-bold" style={{ color: cap.accentColor }}>
                  {cap.metricValue}
                </div>
              </div>
            </div>
          </div>

          <h3 className="mt-4 font-display text-lg font-bold text-white sm:text-xl">
            {cap.subtitle}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{cap.description}</p>

          <ul className="mt-4 space-y-2">
            {cap.highlights.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2 text-xs text-slate-200 sm:text-sm">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: cap.accentColor }}
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-3 font-mono text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5 text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            ISO 12647 VERIFIED
          </span>
          <span>STATIONS 01–08</span>
        </div>
      </article>
    </motion.div>
  );
}

export default function CapabilitiesSection() {
  return (
    <section id="capabilities" className="relative z-20 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-4 py-1 font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">
            Manufacturing Capabilities
          </span>
          <h2 className="headline-industrial mt-3 text-3xl font-bold text-white sm:text-5xl">
            Commercial Converting at Industrial Scale
          </h2>
          <p className="mt-3 text-base text-slate-300 sm:text-lg">
            Precision cylinder engraving, multi-layer flexible lamination, and 100% camera-verified
            carton &amp; pouch finishing on one integrated plant floor.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-7">
          {CAPABILITIES.map((cap, idx) => (
            <CapabilityCard key={cap.id} cap={cap} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
