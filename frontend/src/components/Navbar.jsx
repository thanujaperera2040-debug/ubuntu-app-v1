import { Printer, ArrowUpRight, FileSpreadsheet } from 'lucide-react';
import { GRAVURE_STATIONS } from '../data/packagingData';

export default function Navbar({ onOpenQuote, currentSpeed }) {
  const isRunning = (currentSpeed?.mpm ?? 280) > 0;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-700/60 bg-[#060a16]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a href="#top" className="group flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-amber-300/50 bg-gradient-to-br from-amber-400 to-orange-600 shadow-lg transition-transform group-hover:scale-105">
            <span className="gravure-spin-cw flex items-center justify-center" style={{ '--spin-dur': '12s' }}>
              <Printer className="h-5 w-5 text-slate-950" strokeWidth={2.4} />
            </span>
            <span className="absolute -right-1.5 -top-1.5 flex h-4 w-5 items-center justify-center rounded bg-cyan-400 font-mono text-[9px] font-extrabold text-slate-950 shadow">
              8C
            </span>
          </div>
          <div className="leading-tight">
            <div className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
              ANIMATION FUN <span className="text-amber-300">Print &amp; Pack</span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
              <span>Rotogravure Converting</span>
              <span className="hidden items-center gap-0.5 sm:inline-flex">
                {GRAVURE_STATIONS.map((s) => (
                  <span
                    key={s.id}
                    className="inline-block h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: s.accentHex || s.hex }}
                  />
                ))}
              </span>
            </div>
          </div>
        </a>

        {/* Navigation Links */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
          <a href="#production-line" className="transition hover:text-cyan-300">
            8-Color Press
          </a>
          <a href="#showcase" className="transition hover:text-white">
            Production Reels
          </a>
          <a href="#previewer" className="transition hover:text-amber-300">
            Prepress Lab
          </a>
          <a href="#capabilities" className="transition hover:text-white">
            Capabilities
          </a>
          <a href="#quote" className="transition hover:text-amber-300">
            Estimate
          </a>
        </nav>

        {/* Live Press Speed Indicator + CTA */}
        <div className="flex items-center gap-3">
          <a
            href="#production-line"
            className="hidden items-center gap-2 rounded-full border border-slate-600/70 bg-slate-900/80 px-3 py-1.5 font-mono text-xs font-semibold text-slate-100 transition hover:border-cyan-400/60 lg:flex"
          >
            <span className="relative flex h-2 w-2">
              {isRunning && (
                <span
                  className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                  style={{ backgroundColor: currentSpeed?.badgeColor || '#10B981' }}
                />
              )}
              <span
                className="relative inline-flex h-2 w-2 rounded-full"
                style={{ backgroundColor: currentSpeed?.badgeColor || '#10B981' }}
              />
            </span>
            <span>
              {currentSpeed?.label || 'PRODUCTION'} • {currentSpeed?.mpm ?? 280} m/min
            </span>
          </a>

          <button
            type="button"
            onClick={onOpenQuote}
            className="btn-press-primary inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-b from-amber-300 via-amber-400 to-orange-500 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-slate-950 sm:px-5 sm:text-xs cursor-pointer"
          >
            <FileSpreadsheet className="h-3.5 w-3.5" />
            <span>Request Quote</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
