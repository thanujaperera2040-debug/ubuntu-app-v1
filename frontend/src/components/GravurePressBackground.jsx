import { GRAVURE_STATIONS } from '../data/packagingData';

const STATION_X_START = 185;
const STATION_GAP = 166;
const NIP_Y = 556;
const CYLINDER_Y = 600;
const IMPRESSION_Y = 524;
const HOOD_TOP_Y = 236;
const GUIDE_Y = 574;

function buildWebSegments() {
  const segments = [];
  const leadInPath = `M 72 528 L 114 584 L ${STATION_X_START} ${NIP_Y}`;

  for (let i = 0; i < GRAVURE_STATIONS.length; i += 1) {
    const cx = STATION_X_START + i * STATION_GAP;
    const nextCx = STATION_X_START + (i + 1) * STATION_GAP;
    const guideX = cx + STATION_GAP / 2;

    if (i < GRAVURE_STATIONS.length - 1) {
      const d = [
        `M ${cx} ${NIP_Y}`,
        `L ${cx - 22} ${HOOD_TOP_Y + 28}`,
        `Q ${cx - 22} ${HOOD_TOP_Y} ${cx} ${HOOD_TOP_Y}`,
        `Q ${cx + 22} ${HOOD_TOP_Y} ${cx + 22} ${HOOD_TOP_Y + 28}`,
        `L ${guideX} ${GUIDE_Y}`,
        `L ${nextCx} ${NIP_Y}`,
      ].join(' ');
      segments.push({ stationIndex: i, d });
    } else {
      const d = [
        `M ${cx} ${NIP_Y}`,
        `L ${cx - 22} ${HOOD_TOP_Y + 28}`,
        `Q ${cx - 22} ${HOOD_TOP_Y} ${cx} ${HOOD_TOP_Y}`,
        `Q ${cx + 22} ${HOOD_TOP_Y} ${cx + 22} ${HOOD_TOP_Y + 28}`,
        `L 1456 ${GUIDE_Y}`,
        `L 1490 520`,
        `L 1546 530`,
      ].join(' ');
      segments.push({ stationIndex: i, d });
    }
  }

  const fullPath = [leadInPath, ...segments.map((s) => s.d.replace(/^M [^L]+/, ''))].join(' ');
  return { segments, fullPath };
}

const WEB_DATA = buildWebSegments();

export default function GravurePressBackground({ engagedUnits }) {
  const { segments, fullPath } = WEB_DATA;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      {/* Subtle Real Factory Floor Photography Backdrop */}
      <img
        src="/images/gravure-banner.jpg"
        alt=""
        className="h-full w-full object-cover opacity-[0.11] grayscale-[25%]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050811]/85 via-[#070d1d]/75 to-[#050811]/92" />

      {/* Animated 8-Color Rotogravure Press Overlay (17% opacity for crisp foreground legibility) */}
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-[0.17]"
      >
        <defs>
          <linearGradient id="metallicCylinderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="35%" stopColor="#94A3B8" />
            <stop offset="70%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>

          <linearGradient id="impressionRollerGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#CBD5E1" />
            <stop offset="50%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>

          <linearGradient id="fullSpectrumWeb" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00D4FF" />
            <stop offset="15%" stopColor="#FF2A85" />
            <stop offset="30%" stopColor="#FFE600" />
            <stop offset="44%" stopColor="#94A3B8" />
            <stop offset="58%" stopColor="#FF6B00" />
            <stop offset="72%" stopColor="#10E88A" />
            <stop offset="86%" stopColor="#9D4EDD" />
            <stop offset="100%" stopColor="#FBBF24" />
          </linearGradient>

          <linearGradient id="hoodGlowGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.03)" />
            <stop offset="50%" stopColor="rgba(251, 191, 36, 0.14)" />
            <stop offset="100%" stopColor="rgba(244, 114, 182, 0.05)" />
          </linearGradient>

          {GRAVURE_STATIONS.map((station) => (
            <radialGradient id={`inkGlow-${station.id}`} key={station.id} cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor={station.hex} stopOpacity="0.95" />
              <stop offset="65%" stopColor={station.panColor} stopOpacity="0.6" />
              <stop offset="100%" stopColor={station.panColor} stopOpacity="0" />
            </radialGradient>
          ))}
        </defs>

        {/* Press Structural Gantry & Base */}
        <g stroke="rgba(148, 163, 184, 0.35)" strokeWidth="1.5" fill="none">
          <rect x="115" y="138" width="1340" height="44" rx="8" fill="rgba(30, 41, 59, 0.45)" />
          <line x1="115" y1="160" x2="1455" y2="160" strokeDasharray="16 10" />
          <rect x="28" y="726" width="1544" height="34" rx="6" fill="rgba(15, 23, 42, 0.65)" />
          <line x1="28" y1="743" x2="1572" y2="743" stroke="rgba(226, 232, 240, 0.3)" />
        </g>

        {/* Turret Unwind Stand */}
        <g transform="translate(62, 560)">
          <line x1="0" y1="0" x2="0" y2="166" stroke="#94A3B8" strokeWidth="6" />
          <line x1="-22" y1="166" x2="22" y2="166" stroke="#CBD5E1" strokeWidth="6" />
          <line x1="0" y1="22" x2="-28" y2="80" stroke="#64748B" strokeWidth="4" />
          <circle cx="-28" cy="80" r="24" fill="rgba(148,163,184,0.18)" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 4" />
          <g className="gravure-spin-cw" style={{ '--spin-dur': '5.5s' }}>
            <circle cx="0" cy="0" r="46" fill="rgba(226, 232, 240, 0.2)" stroke="#E2E8F0" strokeWidth="3" />
            <circle cx="0" cy="0" r="32" fill="none" stroke="rgba(255,255,255,0.35)" strokeDasharray="8 6" strokeWidth="2" />
            <circle cx="0" cy="0" r="14" fill="#334155" stroke="#94A3B8" strokeWidth="2.5" />
            <line x1="-14" y1="0" x2="14" y2="0" stroke="#E2E8F0" strokeWidth="2" />
            <line x1="0" y1="-14" x2="0" y2="14" stroke="#E2E8F0" strokeWidth="2" />
          </g>
          <circle cx="52" cy="24" r="10" fill="#64748B" stroke="#E2E8F0" strokeWidth="2" />
        </g>

        {/* 8 In-Line Rotogravure Printing Units */}
        {GRAVURE_STATIONS.map((station, i) => {
          const cx = STATION_X_START + i * STATION_GAP;
          const guideX = cx + STATION_GAP / 2;
          const inkColor = station.accentHex || station.hex;
          const isEngaged = engagedUnits ? engagedUnits[station.id] : true;

          return (
            <g key={station.id} opacity={isEngaged ? 1 : 0.4}>
              <rect
                x={cx - 56}
                y="454"
                width="112"
                height="272"
                rx="10"
                fill="rgba(15, 23, 42, 0.35)"
                stroke="rgba(148, 163, 184, 0.45)"
                strokeWidth="2"
              />
              <rect
                x={cx - 38}
                y="186"
                width="76"
                height="24"
                rx="6"
                fill="rgba(15, 23, 42, 0.85)"
                stroke={inkColor}
                strokeWidth="1.5"
              />
              <text
                x={cx}
                y="202"
                textAnchor="middle"
                fill={inkColor}
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="700"
              >
                0{station.index} • {station.code}
              </text>

              <rect
                x={cx - 42}
                y="214"
                width="84"
                height="240"
                rx="8"
                fill="url(#hoodGlowGrad)"
                stroke="rgba(203, 213, 225, 0.4)"
                strokeWidth="1.75"
              />
              <rect
                x={cx - 20}
                y="182"
                width="40"
                height="32"
                fill="rgba(30, 41, 59, 0.55)"
                stroke="rgba(148, 163, 184, 0.45)"
                strokeWidth="1.5"
              />

              <g
                fill="none"
                stroke={inkColor}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeDasharray="10 14"
                opacity="0.72"
              >
                <path
                  d={`M ${cx - 26} 438 C ${cx - 34} 382, ${cx - 18} 318, ${cx - 26} 248`}
                  className="gravure-airflow-line"
                />
                <path
                  d={`M ${cx} 446 C ${cx + 8} 385, ${cx - 8} 315, ${cx} 230`}
                  className="gravure-airflow-line"
                  style={{ animationDelay: '-0.45s' }}
                />
                <path
                  d={`M ${cx + 26} 438 C ${cx + 34} 382, ${cx + 18} 318, ${cx + 26} 248`}
                  className="gravure-airflow-line"
                  style={{ animationDelay: '-0.9s' }}
                />
              </g>

              <circle cx={cx - 18} cy={HOOD_TOP_Y + 2} r="7.5" fill="#475569" stroke="#E2E8F0" strokeWidth="1.6" />
              <circle cx={cx + 18} cy={HOOD_TOP_Y + 2} r="7.5" fill="#475569" stroke="#E2E8F0" strokeWidth="1.6" />
              <circle cx={cx + 42} cy="474" r="4" fill="#10E88A" className="gravure-strobe-led" />

              <ellipse
                cx={cx}
                cy="655"
                rx="66"
                ry="38"
                fill={`url(#inkGlow-${station.id})`}
                opacity={isEngaged ? 0.85 : 0.25}
              />

              <path
                d={`M ${cx - 46} 636 L ${cx + 46} 636 L ${cx + 38} 682 L ${cx - 38} 682 Z`}
                fill="rgba(15, 23, 42, 0.78)"
                stroke="#94A3B8"
                strokeWidth="2"
              />
              <path
                d={`M ${cx - 42} 648 Q ${cx - 18} 643 ${cx} 648 T ${cx + 42} 648 L ${cx + 36} 678 L ${cx - 36} 678 Z`}
                fill={station.hex}
                opacity="0.88"
                className="gravure-ink-wave"
              />
              <path
                d={`M ${cx} 682 L ${cx} 714 L ${cx + 24} 714`}
                fill="none"
                stroke={inkColor}
                strokeWidth="2.5"
                opacity="0.7"
              />

              <g transform={`translate(${cx}, ${CYLINDER_Y})`}>
                <g className="gravure-spin-cw" style={{ '--spin-dur': station.cylinderRpm }}>
                  <circle
                    cx="0"
                    cy="0"
                    r="36"
                    fill="url(#metallicCylinderGrad)"
                    stroke={inkColor}
                    strokeWidth="2.4"
                  />
                  <circle
                    cx="0"
                    cy="0"
                    r="28"
                    fill="none"
                    stroke="rgba(15, 23, 42, 0.5)"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                  />
                  <line x1="-32" y1="0" x2="32" y2="0" stroke="rgba(15, 23, 42, 0.45)" strokeWidth="2" />
                  <line x1="0" y1="-32" x2="0" y2="32" stroke="rgba(15, 23, 42, 0.45)" strokeWidth="2" />
                  <circle cx="0" cy="0" r="10" fill="#1E293B" stroke="#E2E8F0" strokeWidth="2" />
                </g>
              </g>

              <g className="gravure-doctor-osc" stroke="#E2E8F0" strokeWidth="2.2" strokeLinecap="round">
                <line x1={cx - 46} y1={CYLINDER_Y - 26} x2={cx - 28} y2={CYLINDER_Y - 12} />
                <rect x={cx - 52} y={CYLINDER_Y - 32} width="10" height="8" rx="2" fill="#94A3B8" stroke="none" />
              </g>

              <g transform={`translate(${cx}, ${isEngaged ? IMPRESSION_Y : IMPRESSION_Y - 12})`}>
                <g className="gravure-spin-ccw" style={{ '--spin-dur': '2.3s' }}>
                  <circle
                    cx="0"
                    cy="0"
                    r="26"
                    fill="url(#impressionRollerGrad)"
                    stroke="#E2E8F0"
                    strokeWidth="2"
                  />
                  <circle
                    cx="0"
                    cy="0"
                    r="18"
                    fill="none"
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />
                  <line x1="-18" y1="0" x2="18" y2="0" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
                  <circle cx="0" cy="0" r="7" fill="#0F172A" stroke="#CBD5E1" strokeWidth="1.8" />
                </g>
              </g>

              {i < GRAVURE_STATIONS.length - 1 && (
                <g transform={`translate(${guideX}, ${GUIDE_Y})`}>
                  <g className="gravure-spin-cw" style={{ '--spin-dur': '1.8s' }}>
                    <circle cx="0" cy="0" r="11" fill="#334155" stroke="#CBD5E1" strokeWidth="2" />
                    <line x1="-7" y1="0" x2="7" y2="0" stroke="#E2E8F0" strokeWidth="1.6" />
                  </g>
                </g>
              )}
            </g>
          );
        })}

        {/* Chill Drums & Finished Rewind */}
        <g transform="translate(1488, 520)">
          <g className="gravure-spin-ccw" style={{ '--spin-dur': '2.2s' }}>
            <circle cx="0" cy="0" r="18" fill="#38BDF8" fillOpacity="0.25" stroke="#BAE6FD" strokeWidth="2.5" />
            <line x1="-12" y1="0" x2="12" y2="0" stroke="#E0F2FE" strokeWidth="2" />
          </g>
        </g>
        <g transform="translate(1546, 560)">
          <line x1="0" y1="0" x2="0" y2="166" stroke="#94A3B8" strokeWidth="6" />
          <line x1="-22" y1="166" x2="22" y2="166" stroke="#CBD5E1" strokeWidth="6" />
          <g className="gravure-spin-cw" style={{ '--spin-dur': '5.5s' }}>
            <circle
              cx="0"
              cy="0"
              r="46"
              fill="url(#fullSpectrumWeb)"
              fillOpacity="0.28"
              stroke="url(#fullSpectrumWeb)"
              strokeWidth="4"
            />
            <circle cx="0" cy="0" r="32" fill="none" stroke="rgba(255,255,255,0.4)" strokeDasharray="8 6" strokeWidth="2" />
            <circle cx="0" cy="0" r="14" fill="#1E293B" stroke="#FBBF24" strokeWidth="2.5" />
          </g>
        </g>

        <path
          d={fullPath}
          fill="none"
          stroke="rgba(226, 232, 240, 0.42)"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {segments.map(({ stationIndex, d }) => {
          const station = GRAVURE_STATIONS[stationIndex];
          const isEngaged = engagedUnits ? engagedUnits[station.id] : true;
          if (!isEngaged) return null;

          const strokeWidth = 2.6 + stationIndex * 0.55;
          const leadColor = station.accentHex || station.hex;

          return (
            <g key={`web-seg-${stationIndex}`}>
              <path
                d={d}
                fill="none"
                stroke={stationIndex === 7 ? 'url(#fullSpectrumWeb)' : leadColor}
                strokeWidth={strokeWidth + 2}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={0.32 + stationIndex * 0.06}
              />
              <path
                d={d}
                fill="none"
                stroke={stationIndex >= 6 ? 'url(#fullSpectrumWeb)' : leadColor}
                strokeWidth={strokeWidth}
                strokeDasharray="16 14"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="gravure-web-flow"
                opacity={0.7 + stationIndex * 0.03}
              />
            </g>
          );
        })}

        <path
          d={fullPath}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeDasharray="4 26"
          strokeLinecap="round"
          className="gravure-web-pulse"
          opacity="0.75"
        />
      </svg>
    </div>
  );
}
