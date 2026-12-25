import { Printer, Mail, Phone, MapPin } from 'lucide-react';
import { GRAVURE_STATIONS } from '../data/packagingData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onOpenQuote }) {
  return (
    <footer className="relative z-20 border-t border-slate-800 bg-[#050811]/95 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-300/40 bg-gradient-to-br from-amber-300 to-orange-500 text-slate-950">
                <Printer className="h-5 w-5" />
              </div>
              <span className="font-display text-lg font-bold text-white sm:text-xl">
                ANIMATION FUN <span className="text-cyan-300">Print &amp; Pack</span>
              </span>
            </div>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-400 sm:text-sm">
              Commercial 8-Color Rotogravure Flexible Packaging, Folding Cartons &amp; Multi-Layer
              Barrier Converting.
            </p>
            <div className="mt-3 flex items-center gap-1.5">
              {GRAVURE_STATIONS.map((s) => (
                <span
                  key={s.id}
                  title={s.shortName}
                  className="inline-flex h-5 w-5 items-center justify-center rounded font-mono text-[9px] font-bold"
                  style={{
                    backgroundColor: s.hex,
                    color: s.id === 'black' ? '#F8FAFC' : '#0F172A',
                  }}
                >
                  {s.code}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2 text-xs text-slate-300 sm:text-sm">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-cyan-300" />
              <span>estimating@animationfunpack.example</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-emerald-300" />
              <span>+1 (800) 555-0198 • 24/7 Converting Floor</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-amber-300" />
              <span>8-Station Precision Rotogravure Plant</span>
            </div>
          </div>

          <div>
            <button
              type="button"
              onClick={onOpenQuote}
              className="rounded-xl border border-cyan-400/50 bg-cyan-500/15 px-5 py-2.5 font-display text-sm font-bold text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-500/25 cursor-pointer"
            >
              Request Press Estimate →
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5 font-mono text-[11px] text-slate-500">
          <span>© {CURRENT_YEAR} ANIMATION FUN Print &amp; Pack</span>
          <span>8-COLOR ELS ROTOGRAVURE • CMYK + O / G / V / W-Au</span>
        </div>
      </div>
    </footer>
  );
}
