import { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
} from 'framer-motion';
import {
  Sparkles,
  Check,
  RotateCcw,
  Layers,
  Eye,
  Box,
  ShoppingBag,
} from 'lucide-react';
import { GRAVURE_STATIONS, FINISH_MODES } from '../data/packagingData';

export default function ColorFinishPreviewer({
  channels,
  onToggleChannel,
  onApplyPreset,
  onOpenQuoteWithFinish,
}) {
  const cardRef = useRef(null);
  const [activeFinish, setActiveFinish] = useState('foil');
  const [packShape, setPackShape] = useState('pouch');

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 20 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [14, -14]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const glareX = useTransform(smoothX, [-0.5, 0.5], ['10%', '90%']);
  const glareY = useTransform(smoothY, [-0.5, 0.5], ['10%', '90%']);

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const activeCount = Object.values(channels).filter(Boolean).length;
  const currentFinishMeta = FINISH_MODES.find((f) => f.id === activeFinish);
  const isKraft = activeFinish === 'eco-kraft';
  const isMatte = activeFinish === 'matte';
  const isFoil = activeFinish === 'foil';
  const isSpotUV = activeFinish === 'spot-uv';

  return (
    <section id="previewer" className="relative z-20 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-4 py-1 font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">
            <Layers className="h-3.5 w-3.5" />
            Prepress Color Separation &amp; Finish Lab
          </span>
          <h2 className="headline-industrial mt-3 text-3xl font-bold text-white sm:text-5xl">
            8-Color &amp; Finish Proofing Station
          </h2>
          <p className="mt-3 text-base text-slate-300 sm:text-lg">
            Tilt the live packaging proof in 3D, isolate CMYK + 4 Spot ink separations synced with
            the press line, and inspect coatings under simulated inspection lighting.
          </p>
        </motion.div>

        {/* Main Interactive Grid */}
        <div className="mt-12 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: 3D Tilt Packaging Proof Card */}
          <div className="flex flex-col items-center lg:col-span-6">
            <div className="mb-4 inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 p-1 backdrop-blur-md">
              <button
                type="button"
                onClick={() => setPackShape('pouch')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 font-mono text-xs font-bold transition cursor-pointer ${
                  packShape === 'pouch'
                    ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/50'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                Stand-Up Pouch
              </button>
              <button
                type="button"
                onClick={() => setPackShape('box')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 font-mono text-xs font-bold transition cursor-pointer ${
                  packShape === 'box'
                    ? 'bg-amber-500/20 text-amber-200 ring-1 ring-amber-400/50'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Box className="h-3.5 w-3.5" />
                Folding Carton
              </button>
            </div>

            <div style={{ perspective: 1200 }} className="flex w-full max-w-md justify-center py-2">
              <motion.div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: 'preserve-3d',
                }}
                whileHover={{ scale: 1.02 }}
                className="relative w-full overflow-hidden rounded-3xl border border-slate-600/80 bg-[#0b1122]/95 p-5 shadow-[0_28px_65px_rgba(0,0,0,0.65)] backdrop-blur-xl"
              >
                {/* Dynamic Specular Glare Overlay */}
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-30 rounded-3xl transition-opacity duration-300"
                  style={{
                    opacity: isMatte ? 0.12 : isSpotUV ? 0.56 : isFoil ? 0.5 : 0.25,
                    background: useTransform(
                      [glareX, glareY],
                      ([gx, gy]) =>
                        `radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.12) 28%, transparent 64%)`
                    ),
                    mixBlendMode: isMatte ? 'soft-light' : 'screen',
                  }}
                />

                {isFoil && (
                  <div
                    aria-hidden="true"
                    className="foil-sweep-bar pointer-events-none absolute inset-y-0 left-0 z-20 w-28 bg-gradient-to-r from-transparent via-amber-200/45 to-transparent blur-sm"
                  />
                )}

                {/* Card Top Proof Telemetry */}
                <div className="relative z-10 mb-3 flex items-center justify-between font-mono text-[11px] text-slate-300">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950/90 px-2.5 py-1 text-cyan-300">
                    <Eye className="h-3.5 w-3.5" />
                    {activeCount}/8 CYLINDERS
                  </span>
                  <span className="rounded-lg border border-slate-700 bg-slate-950/90 px-2.5 py-1 text-emerald-300">
                    ΔE ≤ 0.7 • {currentFinishMeta?.badge}
                  </span>
                </div>

                {/* Live Simulated Packaging Surface */}
                <div
                  className={`relative z-10 mx-auto overflow-hidden border-2 border-slate-700 shadow-2xl transition-all duration-300 ${
                    packShape === 'pouch' ? 'rounded-[1.5rem] rounded-t-lg' : 'rounded-lg'
                  } ${isKraft ? 'eco-kraft-texture' : 'bg-slate-50'} ${
                    isMatte ? 'saturate-90 contrast-95' : 'saturate-110'
                  }`}
                >
                  {packShape === 'pouch' ? (
                    <div className="relative flex h-8 items-center justify-between border-b-2 border-dashed border-slate-900/30 bg-white/30 px-4">
                      <span className="h-1.5 w-3 rounded-r-full bg-slate-900/50" />
                      <span className="font-mono text-[9px] font-bold tracking-[0.22em] text-slate-900/65">
                        PRESS-TO-CLOSE ZIPPER • 160×230mm
                      </span>
                      <span className="h-1.5 w-3 rounded-l-full bg-slate-900/50" />
                    </div>
                  ) : (
                    <div className="flex h-7 items-center justify-between border-b-2 border-slate-900/35 bg-black/10 px-4">
                      <span className="font-mono text-[9px] font-bold tracking-widest text-slate-900/65">
                        SBS FOLDING CARTON // 350 GSM DIE-LINE
                      </span>
                      <span className="h-2.5 w-2.5 rounded-full border border-slate-900/40" />
                    </div>
                  )}

                  {isMatte && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20 opacity-35"
                      style={{
                        backgroundImage:
                          'radial-gradient(rgba(255,255,255,0.4) 0.6px, transparent 0.6px)',
                        backgroundSize: '4px 4px',
                      }}
                    />
                  )}

                  {/* Commercial 8-Channel Separation Proof SVG */}
                  <svg
                    viewBox="0 0 340 370"
                    className="relative z-10 block h-auto w-full"
                    role="img"
                    aria-label="Interactive 8-color gravure packaging proof"
                  >
                    <defs>
                      <linearGradient id="foilGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFF7CC" />
                        <stop offset="35%" stopColor="#FBBF24" />
                        <stop offset="70%" stopColor="#FDE047" />
                        <stop offset="100%" stopColor="#D97706" />
                      </linearGradient>
                      <linearGradient id="spotUvGloss" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(255,255,255,0.62)" />
                        <stop offset="50%" stopColor="rgba(255,255,255,0.08)" />
                        <stop offset="100%" stopColor="rgba(255,255,255,0.48)" />
                      </linearGradient>
                    </defs>

                    {/* Unit 08 (part 1): High-Opacity White Flood Underbase */}
                    {channels.gold && (
                      <g opacity={isKraft ? 0.92 : 0.45}>
                        <rect x="26" y="40" width="288" height="290" rx="18" fill="#FFFFFF" />
                      </g>
                    )}

                    {/* Unit 07: Spot Violet Deep Graphic Bands */}
                    {channels.violet && (
                      <g>
                        <path
                          d="M0 0 H340 V175 Q245 140 170 170 Q90 200 0 160 Z"
                          fill="#9D4EDD"
                          opacity={isKraft ? 0.85 : 0.92}
                        />
                        <circle cx="62" cy="68" r="34" fill="#6D28D9" opacity="0.5" />
                      </g>
                    )}

                    {/* Unit 01: Process Cyan Wave Band */}
                    {channels.cyan && (
                      <g>
                        <path
                          d="M0 145 Q90 105 175 145 T340 130 V248 H0 Z"
                          fill="#00D4FF"
                          opacity={isKraft ? 0.82 : 0.88}
                        />
                        <circle cx="282" cy="76" r="24" fill="#00D4FF" opacity="0.82" />
                      </g>
                    )}

                    {/* Unit 02: Process Magenta Accent Arc */}
                    {channels.magenta && (
                      <g>
                        <path
                          d="M0 212 Q120 256 215 204 Q285 170 340 208 V325 H0 Z"
                          fill="#FF2A85"
                          opacity={isKraft ? 0.82 : 0.9}
                        />
                        <ellipse cx="170" cy="166" rx="92" ry="64" fill="#FF2A85" opacity="0.85" />
                      </g>
                    )}

                    {/* Unit 03: Process Yellow Center Crest */}
                    {channels.yellow && (
                      <g>
                        <circle cx="170" cy="165" r="72" fill="#FFE600" />
                        <polygon points="170,66 180,92 160,92" fill="#FFE600" />
                        <polygon points="170,264 180,238 160,238" fill="#FFE600" />
                      </g>
                    )}

                    {/* Unit 05: Spot Orange Seal & Spec Bar */}
                    {channels.orange && (
                      <g>
                        <circle cx="258" cy="122" r="26" fill="#FF6B00" />
                        <rect x="30" y="286" width="114" height="34" rx="8" fill="#FF6B00" />
                      </g>
                    )}

                    {/* Unit 06: Spot Green Freshness & Barrier Band */}
                    {channels.green && (
                      <g>
                        <path
                          d="M168 278 Q250 264 310 286 V320 H168 Z"
                          fill="#10E88A"
                        />
                        <circle cx="72" cy="112" r="13" fill="#10E88A" />
                      </g>
                    )}

                    {/* Unit 08 (part 2): Metallic Gold Foil Seal & Trim */}
                    {channels.gold && (
                      <g>
                        <rect
                          x="14"
                          y="14"
                          width="312"
                          height="342"
                          rx="16"
                          fill="none"
                          stroke={isFoil ? 'url(#foilGoldGrad)' : '#FBBF24'}
                          strokeWidth={isFoil ? '5.5' : '3.5'}
                        />
                        <circle
                          cx="258"
                          cy="122"
                          r="17"
                          fill={isFoil ? 'url(#foilGoldGrad)' : '#FDE047'}
                        />
                      </g>
                    )}

                    {/* Unit 04: Key Black 200 LPI Typography, Crop Marks & Barcode */}
                    {channels.black && (
                      <g>
                        <circle
                          cx="170"
                          cy="165"
                          r="72"
                          fill="none"
                          stroke="#0F172A"
                          strokeWidth="4"
                        />
                        <text
                          x="170"
                          y="156"
                          textAnchor="middle"
                          fontFamily="Space Grotesk, sans-serif"
                          fontWeight="700"
                          fontSize="26"
                          fill="#0F172A"
                        >
                          SOLARIS
                        </text>
                        <text
                          x="170"
                          y="186"
                          textAnchor="middle"
                          fontFamily="Space Grotesk, sans-serif"
                          fontWeight="700"
                          fontSize="20"
                          fill="#0F172A"
                        >
                          CRUNCH
                        </text>
                        <text
                          x="258"
                          y="126"
                          textAnchor="middle"
                          fontFamily="JetBrains Mono, monospace"
                          fontWeight="700"
                          fontSize="9.5"
                          fill="#0F172A"
                        >
                          8-CLR
                        </text>
                        <text
                          x="87"
                          y="307"
                          textAnchor="middle"
                          fontFamily="JetBrains Mono, monospace"
                          fontWeight="700"
                          fontSize="11"
                          fill="#FFFFFF"
                        >
                          HIGH-BARRIER
                        </text>
                        <text
                          x="239"
                          y="304"
                          textAnchor="middle"
                          fontFamily="JetBrains Mono, monospace"
                          fontWeight="700"
                          fontSize="10"
                          fill="#0F172A"
                        >
                          NET 250g • 25µm
                        </text>
                        {/* Corner optical register target */}
                        <g stroke="#0F172A" strokeWidth="1.4" fill="none">
                          <circle cx="32" cy="32" r="6" />
                          <line x1="23" y1="32" x2="41" y2="32" />
                          <line x1="32" y1="23" x2="32" y2="41" />
                        </g>
                      </g>
                    )}

                    {/* Spot UV Raised Gloss Lacquer Overlay */}
                    {isSpotUV && (
                      <g pointerEvents="none">
                        <circle
                          cx="170"
                          cy="165"
                          r="73"
                          fill="url(#spotUvGloss)"
                          stroke="rgba(255,255,255,0.85)"
                          strokeWidth="2.5"
                        />
                        <circle
                          cx="258"
                          cy="122"
                          r="26"
                          fill="url(#spotUvGloss)"
                          stroke="rgba(255,255,255,0.8)"
                          strokeWidth="1.5"
                        />
                      </g>
                    )}
                  </svg>
                </div>

                {/* Card Bottom Separation Color Bar */}
                <div className="relative z-10 mt-3.5 flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/85 px-3 py-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Press Color Bar
                  </span>
                  <div className="flex items-center gap-1.5">
                    {GRAVURE_STATIONS.map((s) => {
                      const on = channels[s.id];
                      return (
                        <span
                          key={`chip-${s.id}`}
                          className={`h-3.5 w-3.5 rounded-sm border transition-all ${
                            on
                              ? 'scale-100 border-white/60 opacity-100 shadow-sm'
                              : 'scale-75 border-white/15 opacity-20'
                          }`}
                          style={{ backgroundColor: s.hex }}
                          title={`${s.shortName}: ${on ? 'ON' : 'OFF'}`}
                        />
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right: Interactive 8-Color Cylinder Matrix & Finish Controls */}
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-2xl border border-slate-700/80 bg-[#0a1020]/90 p-5 shadow-2xl backdrop-blur-xl sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                    1. Ink Station Separations (CMYK + 4 Spots)
                  </h3>
                  <p className="text-xs text-slate-400 sm:text-sm">
                    Isolate individual engraved cylinders—synced live with Line 01 press stations.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onApplyPreset('all')}
                    className="rounded-lg border border-slate-600 bg-slate-800 px-2.5 py-1 font-mono text-[11px] font-bold text-white transition hover:bg-slate-700 cursor-pointer"
                  >
                    All 8
                  </button>
                  <button
                    type="button"
                    onClick={() => onApplyPreset('cmyk')}
                    className="rounded-lg border border-cyan-400/30 bg-cyan-500/15 px-2.5 py-1 font-mono text-[11px] font-bold text-cyan-200 transition hover:bg-cyan-500/25 cursor-pointer"
                  >
                    CMYK Only
                  </button>
                  <button
                    type="button"
                    onClick={() => onApplyPreset('spots')}
                    className="rounded-lg border border-pink-400/30 bg-pink-500/15 px-2.5 py-1 font-mono text-[11px] font-bold text-pink-200 transition hover:bg-pink-500/25 cursor-pointer"
                  >
                    Spots + K
                  </button>
                  <button
                    type="button"
                    onClick={() => onApplyPreset('all')}
                    aria-label="Reset all color channels"
                    className="rounded-lg border border-slate-700 p-1.5 text-slate-300 transition hover:bg-slate-800 hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {GRAVURE_STATIONS.map((station) => {
                  const isOn = channels[station.id];
                  return (
                    <motion.button
                      key={station.id}
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => onToggleChannel(station.id)}
                      className={`group relative flex flex-col items-start rounded-xl border p-3 text-left transition cursor-pointer ${
                        isOn
                          ? 'border-slate-500 bg-slate-800/80 shadow'
                          : 'border-slate-800 bg-slate-950/60 opacity-50 hover:opacity-80'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span
                          className="flex h-6 w-7 items-center justify-center rounded font-mono text-xs font-extrabold"
                          style={{
                            backgroundColor: station.hex,
                            color: station.id === 'black' ? '#F8FAFC' : '#0F172A',
                          }}
                        >
                          {station.code}
                        </span>
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                            isOn
                              ? 'border-emerald-300 bg-emerald-400 text-slate-950'
                              : 'border-slate-600 bg-transparent text-transparent'
                          }`}
                        >
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                      </div>
                      <div className="mt-2 font-display text-sm font-bold text-white">
                        {station.name}
                      </div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Unit 0{station.index} • {station.type}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Panel 2: Live Printing Finishes */}
            <div className="rounded-2xl border border-slate-700/80 bg-[#0a1020]/90 p-5 shadow-2xl backdrop-blur-xl sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                    2. Coating, Foil &amp; Substrate Finish
                  </h3>
                  <p className="text-xs text-slate-400 sm:text-sm">
                    Switch tactile finishes and tilt the 3D proof to evaluate light reflectance.
                  </p>
                </div>
                <Sparkles className="hidden h-5 w-5 text-amber-300 sm:block" />
              </div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {FINISH_MODES.map((finish) => {
                  const selected = activeFinish === finish.id;
                  return (
                    <button
                      key={finish.id}
                      type="button"
                      onClick={() => setActiveFinish(finish.id)}
                      className={`rounded-xl border p-3.5 text-left transition cursor-pointer ${
                        selected
                          ? 'border-amber-300 bg-amber-500/10 shadow-[0_0_20px_rgba(251,191,36,0.12)]'
                          : 'border-slate-700/80 bg-slate-900/60 hover:border-slate-500'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-white sm:text-base">
                          {finish.name}
                        </span>
                        <span
                          className="rounded px-2 py-0.5 font-mono text-[10px] font-bold text-slate-950"
                          style={{ backgroundColor: finish.accent }}
                        >
                          {finish.badge}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                        {finish.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFinish}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300/30 bg-amber-400/10 px-4 py-3"
                >
                  <div className="font-mono text-xs text-slate-100">
                    <span className="font-bold text-amber-300">SPEC READY:</span>{' '}
                    {activeCount}-Color {packShape === 'pouch' ? 'Stand-Up Pouch' : 'Folding Carton'} •{' '}
                    <span className="font-semibold text-white">{currentFinishMeta?.name}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenQuoteWithFinish(activeFinish, activeCount, packShape)}
                    className="rounded-lg bg-gradient-to-b from-amber-300 to-orange-500 px-3.5 py-1.5 font-display text-xs font-bold text-slate-950 shadow transition hover:scale-105 cursor-pointer"
                  >
                    Quote This Spec →
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
