import { useEffect, useState } from 'react';
import {
  Activity,
  Gauge,
  Thermometer,
  Power,
  Eye,
  Sliders,
  Camera,
  Cpu,
} from 'lucide-react';
import {
  GRAVURE_STATIONS,
  PRESS_SPEED_MODES,
  REAL_MACHINE_GALLERY,
} from '../data/packagingData';

const CONSOLE_START_X = 128;
const CONSOLE_GAP = 118;
const CONSOLE_NIP_Y = 205;
const CONSOLE_CYL_Y = 232;
const CONSOLE_IMP_Y = 183;
const CONSOLE_HOOD_TOP_Y = 58;
const CONSOLE_GUIDE_Y = 216;

function buildConsoleWeb() {
  const lead = `M 52 186 L 80 218 L ${CONSOLE_START_X} ${CONSOLE_NIP_Y}`;
  const segments = [];

  for (let i = 0; i < GRAVURE_STATIONS.length; i += 1) {
    const cx = CONSOLE_START_X + i * CONSOLE_GAP;
    const nextCx = CONSOLE_START_X + (i + 1) * CONSOLE_GAP;
    const guideX = cx + CONSOLE_GAP / 2;

    if (i < GRAVURE_STATIONS.length - 1) {
      segments.push({
        stationIndex: i,
        d: [
          `M ${cx} ${CONSOLE_NIP_Y}`,
          `L ${cx - 14} ${CONSOLE_HOOD_TOP_Y + 14}`,
          `Q ${cx - 14} ${CONSOLE_HOOD_TOP_Y} ${cx} ${CONSOLE_HOOD_TOP_Y}`,
          `Q ${cx + 14} ${CONSOLE_HOOD_TOP_Y} ${cx + 14} ${CONSOLE_HOOD_TOP_Y + 14}`,
          `L ${guideX} ${CONSOLE_GUIDE_Y}`,
          `L ${nextCx} ${CONSOLE_NIP_Y}`,
        ].join(' '),
      });
    } else {
      segments.push({
        stationIndex: i,
        d: [
          `M ${cx} ${CONSOLE_NIP_Y}`,
          `L ${cx - 14} ${CONSOLE_HOOD_TOP_Y + 14}`,
          `Q ${cx - 14} ${CONSOLE_HOOD_TOP_Y} ${cx} ${CONSOLE_HOOD_TOP_Y}`,
          `Q ${cx + 14} ${CONSOLE_HOOD_TOP_Y} ${cx + 14} ${CONSOLE_HOOD_TOP_Y + 14}`,
          `L 1030 ${CONSOLE_GUIDE_Y}`,
          `L 1068 182`,
          `L 1126 190`,
        ].join(' '),
      });
    }
  }

  const fullPath = [lead, ...segments.map((s) => s.d.replace(/^M [^L]+/, ''))].join(' ');
  return { segments, fullPath };
}

const CONSOLE_WEB = buildConsoleWeb();

export default function ProductionPressConsole({
  speedMode,
  onChangeSpeedMode,
  engagedUnits,
  onToggleUnit,
  onResetAllUnits,
}) {
  const [viewMode, setViewMode] = useState('photo');
  const [selectedGalleryId, setSelectedGalleryId] = useState('bobst-8c');
  const [metersPrinted, setMetersPrinted] = useState(14280);

  const currentSpeed = PRESS_SPEED_MODES.find((m) => m.id === speedMode) || PRESS_SPEED_MODES[2];
  const activeStationCount = Object.values(engagedUnits).filter(Boolean).length;
  const activeSlide =
    REAL_MACHINE_GALLERY.find((g) => g.id === selectedGalleryId) || REAL_MACHINE_GALLERY[0];

  useEffect(() => {
    if (currentSpeed.mpm === 0) return undefined;
    const perHalfSecond = currentSpeed.mpm / 120;
    const timer = window.setInterval(() => {
      setMetersPrinted((prev) => prev + perHalfSecond);
    }, 500);
    return () => window.clearInterval(timer);
  }, [currentSpeed.mpm]);

  return (
    <section
      id="production-line"
      aria-label="Live 8-Color Rotogravure Production Machine Console"
      className="relative z-20 mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="overflow-hidden rounded-3xl border border-slate-600/50 bg-[#080d1b]/95 shadow-[0_30px_80px_rgba(0,0,0,0.75)] backdrop-blur-xl">
        {/* Top Industrial Machine HMI Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-700/70 bg-slate-900/90 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <span
              className="flex h-3 w-3 rounded-full shadow-[0_0_12px_currentColor]"
              style={{
                backgroundColor: currentSpeed.badgeColor,
                color: currentSpeed.badgeColor,
              }}
            />
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-bold tracking-wider text-white sm:text-sm">
                <span>PRESS LINE 01 // 8-COLOR ELS ROTOGRAVURE</span>
                <span className="rounded border border-cyan-400/35 bg-cyan-500/15 px-2 py-0.5 text-[10px] text-cyan-300">
                  REAL MACHINE FLOOR
                </span>
              </div>
              <p className="font-mono text-[11px] text-slate-400">
                SUBSTRATE: BOPP 25µm + MET-PET • TENSION: {currentSpeed.mpm > 0 ? '148 N' : '42 N (HOLD)'} • AUTO-REG: ±0.03 mm
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Real Photo vs Digital Twin Toggle */}
            <div className="inline-flex rounded-xl border border-slate-700 bg-slate-950 p-1">
              <button
                type="button"
                onClick={() => setViewMode('photo')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-[11px] font-bold transition cursor-pointer ${
                  viewMode === 'photo'
                    ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/50'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Camera className="h-3.5 w-3.5" />
                <span>Real Press Photos</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('schematic')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-[11px] font-bold transition cursor-pointer ${
                  viewMode === 'schematic'
                    ? 'bg-amber-500/20 text-amber-200 ring-1 ring-amber-400/50'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Cpu className="h-3.5 w-3.5" />
                <span>Web Schematic</span>
              </button>
            </div>

            {/* Drive Speed Mode Controls */}
            <div className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-700 bg-slate-950/90 p-1">
              {PRESS_SPEED_MODES.map((mode) => {
                const active = speedMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => onChangeSpeedMode(mode.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-[10px] font-bold transition cursor-pointer ${
                      active
                        ? 'bg-slate-800 text-white shadow ring-1 ring-white/30'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: mode.badgeColor }}
                    />
                    <span>{mode.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Telemetry Bar */}
        <div className="grid grid-cols-2 gap-px border-b border-slate-700/60 bg-slate-700/40 sm:grid-cols-4">
          <div className="flex items-center gap-2.5 bg-[#090e20] px-4 py-2.5">
            <Gauge className="h-4 w-4 shrink-0 text-cyan-400" />
            <div>
              <div className="font-mono text-[10px] uppercase text-slate-400">Web Speed</div>
              <div className="font-mono text-sm font-extrabold text-white">
                {currentSpeed.mpm} <span className="text-xs font-normal text-cyan-300">m/min</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 bg-[#090e20] px-4 py-2.5">
            <Activity className="h-4 w-4 shrink-0 text-emerald-400" />
            <div>
              <div className="font-mono text-[10px] uppercase text-slate-400">Linear Output</div>
              <div className="font-mono text-sm font-extrabold text-emerald-300">
                {Math.floor(metersPrinted).toLocaleString()} <span className="text-xs font-normal">m</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 bg-[#090e20] px-4 py-2.5">
            <Thermometer className="h-4 w-4 shrink-0 text-amber-400" />
            <div>
              <div className="font-mono text-[10px] uppercase text-slate-400">Dryer Plenum</div>
              <div className="font-mono text-sm font-extrabold text-amber-300">
                68–84 °C <span className="text-xs font-normal text-slate-400">HEATED</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 bg-[#090e20] px-4 py-2.5">
            <Eye className="h-4 w-4 shrink-0 text-pink-400" />
            <div>
              <div className="font-mono text-[10px] uppercase text-slate-400">Stations Engaged</div>
              <div className="font-mono text-sm font-extrabold text-pink-300">
                {activeStationCount} / 8 <span className="text-xs font-normal text-slate-400">UNITS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Machine View: Real Press Photography with Hotspots OR Live Schematic */}
        {viewMode === 'photo' ? (
          <div className="bg-[#050914] p-4 sm:p-6">
            {/* Real Photo Stage */}
            <div
              className={`relative mx-auto overflow-hidden rounded-2xl border border-slate-700/80 shadow-2xl ${
                activeSlide.lightBackdrop ? 'bg-slate-100' : 'bg-slate-950'
              }`}
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src={activeSlide.image}
                  alt={activeSlide.title}
                  className="h-full w-full object-cover object-center"
                />

                {/* Subtle industrial bottom gradient scrim for caption legibility */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent" />

                {/* Interactive Station Hotspots + Overhead Web Stream on the 8-Station Press Photo */}
                {activeSlide.hasHotspots && (
                  <>
                    {/* Animated live film web passing along the overhead drying bridge */}
                    <svg
                      viewBox="0 0 1000 562"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                    >
                      <path
                        d="M 290 220 L 890 198"
                        fill="none"
                        stroke="rgba(0, 212, 255, 0.55)"
                        strokeWidth="4"
                        strokeDasharray="16 12"
                        className="gravure-web-flow"
                      />
                    </svg>

                    {GRAVURE_STATIONS.map((station) => {
                      const engaged = engagedUnits[station.id];
                      const accent = station.accentHex || station.hex;
                      return (
                        <button
                          key={`hotspot-${station.id}`}
                          type="button"
                          onClick={() => onToggleUnit(station.id)}
                          title={`${station.shortName} (Unit 0${station.index}) — Click to toggle impression`}
                          style={{
                            left: `${station.hotspotX}%`,
                            top: `${station.hotspotY}%`,
                          }}
                          className={`group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform hover:scale-125 ${
                            engaged ? 'opacity-100' : 'opacity-45'
                          }`}
                        >
                          <span
                            className={`flex h-6 w-6 items-center justify-center rounded-full border-2 border-slate-950 font-mono text-[9px] font-extrabold shadow-[0_0_16px_rgba(0,0,0,0.65)] sm:h-7 sm:w-7 sm:text-[10px] ${
                              engaged && currentSpeed.mpm > 0 ? 'badge-pulse' : ''
                            }`}
                            style={{
                              backgroundColor: station.hex,
                              color: station.id === 'black' ? '#F8FAFC' : '#0F172A',
                            }}
                          >
                            {station.code}
                          </span>
                          <span
                            className="pointer-events-none absolute -bottom-5 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded bg-slate-950/90 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white shadow group-hover:block"
                            style={{ borderColor: accent }}
                          >
                            U0{station.index} {station.name} ({engaged ? 'ON' : 'OFF'})
                          </span>
                        </button>
                      );
                    })}
                  </>
                )}

                {/* Top-Left Live Status Overlay */}
                <div className="absolute left-3 top-3 flex items-center gap-2 rounded-lg border border-white/15 bg-slate-950/80 px-3 py-1.5 font-mono text-[11px] font-semibold text-white backdrop-blur-md">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: currentSpeed.badgeColor }}
                  />
                  <span>
                    {currentSpeed.mpm > 0 ? `LIVE • ${currentSpeed.mpm} m/min` : 'STANDBY HOLD'}
                  </span>
                </div>

                {/* Bottom Caption Bar */}
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-2 p-4 text-white">
                  <div>
                    <h3 className="font-display text-base font-bold sm:text-xl">
                      {activeSlide.title}
                    </h3>
                    <p className="text-xs text-slate-300 sm:text-sm">{activeSlide.subtitle}</p>
                  </div>
                  <span className="rounded-lg border border-white/15 bg-slate-950/80 px-3 py-1 font-mono text-[11px] text-cyan-300 backdrop-blur-sm">
                    {activeSlide.specs}
                  </span>
                </div>
              </div>
            </div>

            {/* Real Machine Gallery Thumbnail Strip */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {REAL_MACHINE_GALLERY.map((slide) => {
                const selected = slide.id === activeSlide.id;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setSelectedGalleryId(slide.id)}
                    className={`group overflow-hidden rounded-xl border text-left transition cursor-pointer ${
                      selected
                        ? 'border-cyan-400 bg-cyan-500/15 ring-1 ring-cyan-400/40'
                        : 'border-slate-700/80 bg-slate-900/70 hover:border-slate-500'
                    }`}
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden bg-slate-950">
                      <img
                        src={slide.image}
                        alt={slide.title}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="px-2.5 py-2">
                      <div className="truncate font-display text-xs font-bold text-white">
                        {slide.title}
                      </div>
                      <div className="truncate font-mono text-[10px] text-slate-400">
                        {slide.hasHotspots ? '8 Interactive Units' : 'Factory Close-Up'}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="relative overflow-x-auto bg-[#060a17] px-2 py-4 sm:px-4">
            <svg
              viewBox="0 0 1180 315"
              className="mx-auto h-auto min-w-[760px] w-full select-none"
              role="img"
              aria-label="Live 8-color rotogravure printing machine elevation diagram"
            >
              <defs>
                <linearGradient id="consoleChromeCyl" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F8FAFC" />
                  <stop offset="35%" stopColor="#94A3B8" />
                  <stop offset="70%" stopColor="#E2E8F0" />
                  <stop offset="100%" stopColor="#475569" />
                </linearGradient>
                <linearGradient id="consoleCopperRing" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#B45309" />
                  <stop offset="50%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#78350F" />
                </linearGradient>
                <linearGradient id="consoleSpectrum" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00D4FF" />
                  <stop offset="15%" stopColor="#FF2A85" />
                  <stop offset="30%" stopColor="#FFE600" />
                  <stop offset="45%" stopColor="#94A3B8" />
                  <stop offset="60%" stopColor="#FF6B00" />
                  <stop offset="74%" stopColor="#10E88A" />
                  <stop offset="88%" stopColor="#9D4EDD" />
                  <stop offset="100%" stopColor="#FBBF24" />
                </linearGradient>
                <linearGradient id="consoleHoodHeat" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="rgba(15, 23, 42, 0.25)" />
                  <stop offset="60%" stopColor="rgba(251, 146, 60, 0.14)" />
                  <stop offset="100%" stopColor="rgba(244, 63, 94, 0.08)" />
                </linearGradient>
              </defs>

              <rect x="14" y="274" width="1152" height="22" rx="4" fill="#111827" stroke="#334155" strokeWidth="1.5" />
              <line x1="14" y1="284" x2="1166" y2="284" stroke="#475569" strokeDasharray="12 8" strokeWidth="1" />
              <rect x="88" y="18" width="942" height="22" rx="4" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
              <text x="558" y="33" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                SOLVENT RECOVERY EXHAUST PLENUM &amp; HEATED IMPINGEMENT AIR MANIFOLD
              </text>

              <g transform="translate(48, 206)">
                <rect x="-8" y="0" width="16" height="68" fill="#334155" stroke="#64748B" />
                <line x1="0" y1="6" x2="-22" y2="44" stroke="#475569" strokeWidth="4" />
                <circle cx="-22" cy="44" r="15" fill="#0F172A" stroke="#64748B" strokeDasharray="4 3" strokeWidth="1.5" />
                <g className="gravure-spin-cw" style={{ '--spin-dur': '5.2s' }}>
                  <circle cx="0" cy="0" r="28" fill="#1E293B" stroke="#E2E8F0" strokeWidth="2.5" />
                  <circle cx="0" cy="0" r="19" fill="none" stroke="#64748B" strokeDasharray="5 4" strokeWidth="1.5" />
                  <circle cx="0" cy="0" r="7" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
                  <line x1="-19" y1="0" x2="19" y2="0" stroke="#94A3B8" strokeWidth="1.4" />
                </g>
                <text x="0" y="-36" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                  UNWIND Ø940
                </text>
                <circle cx="32" cy="12" r="6" fill="#475569" stroke="#CBD5E1" strokeWidth="1.5" />
              </g>

              {GRAVURE_STATIONS.map((station, i) => {
                const cx = CONSOLE_START_X + i * CONSOLE_GAP;
                const guideX = cx + CONSOLE_GAP / 2;
                const inkColor = station.accentHex || station.hex;
                const isEngaged = engagedUnits[station.id];

                return (
                  <g
                    key={station.id}
                    onClick={() => onToggleUnit(station.id)}
                    className="cursor-pointer"
                    opacity={isEngaged ? 1 : 0.42}
                  >
                    <rect
                      x={cx - 40}
                      y="148"
                      width="80"
                      height="126"
                      rx="6"
                      fill="#0F172A"
                      stroke={isEngaged ? '#475569' : '#334155'}
                      strokeWidth="1.5"
                    />
                    <rect x={cx - 12} y="40" width="24" height="14" fill="#334155" stroke="#475569" />
                    <rect
                      x={cx - 28}
                      y="54"
                      width="56"
                      height="94"
                      rx="4"
                      fill="url(#consoleHoodHeat)"
                      stroke="#64748B"
                      strokeWidth="1.4"
                    />
                    <rect x={cx - 24} y="58" width="48" height="16" rx="3" fill="#090E20" stroke={inkColor} strokeWidth="1.2" />
                    <text
                      x={cx}
                      y="69"
                      textAnchor="middle"
                      fill={inkColor}
                      fontSize="8.5"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="700"
                    >
                      U{station.index}:{station.code} {station.dryerTempC}°C
                    </text>

                    <g stroke={inkColor} strokeWidth="1.3" strokeDasharray="6 8" fill="none" opacity="0.75">
                      <path d={`M ${cx - 16} 142 L ${cx - 16} 80`} className="gravure-airflow-line" />
                      <path
                        d={`M ${cx} 144 L ${cx} 76`}
                        className="gravure-airflow-line"
                        style={{ animationDelay: '-0.5s' }}
                      />
                      <path
                        d={`M ${cx + 16} 142 L ${cx + 16} 80`}
                        className="gravure-airflow-line"
                        style={{ animationDelay: '-0.9s' }}
                      />
                    </g>

                    <circle cx={cx - 11} cy={CONSOLE_HOOD_TOP_Y + 18} r="4.5" fill="#475569" stroke="#CBD5E1" strokeWidth="1.2" />
                    <circle cx={cx + 11} cy={CONSOLE_HOOD_TOP_Y + 18} r="4.5" fill="#475569" stroke="#CBD5E1" strokeWidth="1.2" />

                    <rect x={cx + 25} y="156" width="8" height="10" rx="1.5" fill="#1E293B" stroke="#64748B" />
                    <circle
                      cx={cx + 29}
                      cy="161"
                      r="2.5"
                      fill={isEngaged ? '#10E88A' : '#EF4444'}
                      className={isEngaged ? 'gravure-strobe-led' : ''}
                    />

                    <path
                      d={`M ${cx - 28} 242 L ${cx + 28} 242 L ${cx + 22} 266 L ${cx - 22} 266 Z`}
                      fill="#020617"
                      stroke="#64748B"
                      strokeWidth="1.4"
                    />
                    <path
                      d={`M ${cx - 25} 248 Q ${cx - 10} 245 ${cx} 248 T ${cx + 25} 248 L ${cx + 20} 264 L ${cx - 20} 264 Z`}
                      fill={station.hex}
                      opacity="0.92"
                      className="gravure-ink-wave"
                    />

                    <g transform={`translate(${cx}, ${CONSOLE_CYL_Y})`}>
                      <g className="gravure-spin-cw" style={{ '--spin-dur': station.cylinderRpm }}>
                        <circle cx="0" cy="0" r="20" fill="url(#consoleCopperRing)" />
                        <circle cx="0" cy="0" r="17.5" fill="url(#consoleChromeCyl)" stroke={inkColor} strokeWidth="1.6" />
                        <line x1="-15" y1="0" x2="15" y2="0" stroke="#1E293B" strokeWidth="1.4" />
                        <line x1="0" y1="-15" x2="0" y2="15" stroke="#1E293B" strokeWidth="1.4" />
                        <circle cx="0" cy="0" r="5" fill="#0F172A" stroke="#F8FAFC" strokeWidth="1.4" />
                      </g>
                    </g>

                    <g className="gravure-doctor-osc" stroke="#E2E8F0" strokeWidth="1.8" strokeLinecap="round">
                      <line x1={cx - 29} y1={CONSOLE_CYL_Y - 14} x2={cx - 16} y2={CONSOLE_CYL_Y - 6} />
                      <rect x={cx - 33} y={CONSOLE_CYL_Y - 18} width="7" height="5" rx="1" fill="#94A3B8" stroke="none" />
                    </g>

                    <g transform={`translate(${cx}, ${isEngaged ? CONSOLE_IMP_Y : CONSOLE_IMP_Y - 8})`}>
                      <g className="gravure-spin-ccw" style={{ '--spin-dur': '2.3s' }}>
                        <circle cx="0" cy="0" r="14" fill="#334155" stroke="#F1F5F9" strokeWidth="1.6" />
                        <line x1="-10" y1="0" x2="10" y2="0" stroke="#94A3B8" strokeWidth="1.4" />
                        <circle cx="0" cy="0" r="4" fill="#090E20" stroke="#CBD5E1" strokeWidth="1.2" />
                      </g>
                    </g>

                    {i < GRAVURE_STATIONS.length - 1 && (
                      <g transform={`translate(${guideX}, ${CONSOLE_GUIDE_Y})`}>
                        <g className="gravure-spin-cw" style={{ '--spin-dur': '1.8s' }}>
                          <circle cx="0" cy="0" r="6.5" fill="#1E293B" stroke="#CBD5E1" strokeWidth="1.5" />
                          <line x1="-4" y1="0" x2="4" y2="0" stroke="#F8FAFC" strokeWidth="1.2" />
                        </g>
                      </g>
                    )}
                  </g>
                );
              })}

              <g transform="translate(1068, 182)">
                <g className="gravure-spin-ccw" style={{ '--spin-dur': '2.2s' }}>
                  <circle cx="0" cy="0" r="12" fill="#0284C7" fillOpacity="0.35" stroke="#7DD3FC" strokeWidth="2" />
                  <line x1="-8" y1="0" x2="8" y2="0" stroke="#E0F2FE" strokeWidth="1.5" />
                </g>
                <text x="0" y="-18" textAnchor="middle" fill="#7DD3FC" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  CHILL
                </text>
              </g>
              <g transform="translate(1126, 206)">
                <rect x="-8" y="0" width="16" height="68" fill="#334155" stroke="#64748B" />
                <g className="gravure-spin-cw" style={{ '--spin-dur': '5.2s' }}>
                  <circle cx="0" cy="0" r="28" fill="url(#consoleSpectrum)" fillOpacity="0.3" stroke="url(#consoleSpectrum)" strokeWidth="3" />
                  <circle cx="0" cy="0" r="19" fill="none" stroke="rgba(255,255,255,0.45)" strokeDasharray="5 4" strokeWidth="1.5" />
                  <circle cx="0" cy="0" r="7" fill="#0F172A" stroke="#FBBF24" strokeWidth="2" />
                  <line x1="-19" y1="0" x2="19" y2="0" stroke="#FDE68A" strokeWidth="1.4" />
                </g>
                <text x="0" y="-36" textAnchor="middle" fill="#FBBF24" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                  REWIND Ø780
                </text>
              </g>

              <path
                d={CONSOLE_WEB.fullPath}
                fill="none"
                stroke="rgba(226, 232, 240, 0.45)"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {CONSOLE_WEB.segments.map(({ stationIndex, d }) => {
                const station = GRAVURE_STATIONS[stationIndex];
                if (!engagedUnits[station.id]) return null;
                const leadColor = station.accentHex || station.hex;
                return (
                  <path
                    key={`c-web-${station.id}`}
                    d={d}
                    fill="none"
                    stroke={stationIndex >= 6 ? 'url(#consoleSpectrum)' : leadColor}
                    strokeWidth={2 + stationIndex * 0.35}
                    strokeDasharray="12 10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="gravure-web-flow"
                    opacity="0.92"
                  />
                );
              })}

              <path
                d={CONSOLE_WEB.fullPath}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.4"
                strokeDasharray="3 20"
                strokeLinecap="round"
                className="gravure-web-pulse"
                opacity="0.85"
              />
            </svg>
          </div>
        )}

        {/* Bottom Interactive 8-Station Operator Deck */}
        <div className="border-t border-slate-700/70 bg-[#080d1e] px-4 py-3.5 sm:px-6">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-300">
              <Sliders className="h-3.5 w-3.5 text-cyan-300" />
              Click any unit (01–08) to Engage / Bypass cylinder impression (synced live with 3D Proof Lab)
            </span>
            <button
              type="button"
              onClick={onResetAllUnits}
              className="rounded-lg border border-cyan-400/35 bg-cyan-500/15 px-2.5 py-1 font-mono text-[10px] font-bold text-cyan-200 transition hover:bg-cyan-500/25 cursor-pointer"
            >
              ENGAGE ALL 8 UNITS
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
            {GRAVURE_STATIONS.map((station) => {
              const engaged = engagedUnits[station.id];
              const accent = station.accentHex || station.hex;
              return (
                <button
                  key={`deck-${station.id}`}
                  type="button"
                  onClick={() => onToggleUnit(station.id)}
                  className={`flex flex-col rounded-xl border p-2.5 text-left transition cursor-pointer ${
                    engaged
                      ? 'border-slate-500/70 bg-slate-900/90 shadow-inner hover:border-white/50'
                      : 'border-slate-800 bg-slate-950/60 opacity-55 hover:opacity-85'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className="inline-flex h-5 w-8 items-center justify-center rounded font-mono text-[10px] font-extrabold"
                      style={{
                        backgroundColor: station.hex,
                        color: station.id === 'black' ? '#F8FAFC' : '#0F172A',
                      }}
                    >
                      0{station.index}{station.code}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[9px] font-bold ${
                        engaged ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      <Power className="h-2.5 w-2.5" />
                      {engaged ? 'IMP ON' : 'BYPASS'}
                    </span>
                  </div>

                  <div className="mt-1.5 font-display text-xs font-bold text-white">
                    {station.name}
                  </div>
                  <div className="mt-0.5 font-mono text-[9px] text-slate-400">
                    {station.lpi} LPI • {station.cellDepthUm}µm
                  </div>
                  <div className="mt-1 flex items-center justify-between border-t border-slate-800 pt-1 font-mono text-[9px]">
                    <span style={{ color: accent }}>{station.dryerTempC}°C</span>
                    <span className="text-slate-400">{station.nipBar} bar</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
