function FilmstripTile({ item }) {
  return (
    <div className="group mx-2.5 w-64 shrink-0 overflow-hidden rounded-xl border border-slate-600/60 bg-slate-900/90 shadow-[0_14px_30px_rgba(0,0,0,0.5)] backdrop-blur-md transition-transform duration-300 ease-out hover:-translate-y-1.5 hover:border-cyan-400/60 sm:w-72">
      {/* Real Photography Frame */}
      <div className="relative h-36 w-full overflow-hidden bg-slate-950">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent" />

        {/* Corner Print Spec Badge */}
        <span className="absolute right-2.5 top-2.5 rounded border border-amber-300/40 bg-amber-400 px-2 py-0.5 font-mono text-[10px] font-extrabold text-slate-950 shadow">
          {item.badge}
        </span>

        {/* Bottom Category Tag */}
        <span className="absolute bottom-2 left-2.5 rounded bg-slate-950/85 px-2 py-0.5 font-mono text-[9px] font-bold tracking-wider text-cyan-300 border border-white/10">
          {item.tag}
        </span>
      </div>

      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-sm font-bold text-white transition group-hover:text-amber-300 sm:text-base">
              {item.title}
            </h3>
            <p className="text-xs font-medium text-cyan-300">{item.format}</p>
          </div>
          {/* Separation dots */}
          <div className="flex items-center gap-1 pt-1" title="Press Color Separations">
            {item.colors.map((hex, idx) => (
              <span
                key={`${item.id}-dot-${idx}`}
                className="h-2.5 w-2.5 rounded-full border border-white/35"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
        </div>

        <div className="mt-2.5 flex items-center justify-between border-t border-slate-800 pt-2 font-mono text-[10px] text-slate-400">
          <span>{item.specs}</span>
          <span className="text-emerald-400">⊕ QC PASS</span>
        </div>
      </div>
    </div>
  );
}

function SprocketRow() {
  return (
    <div className="flex w-full justify-between overflow-hidden px-2 py-1.5 opacity-60">
      {Array.from({ length: 42 }).map((_, i) => (
        <span
          key={i}
          className="mx-1.5 h-2 w-4 shrink-0 rounded-sm border border-slate-600 bg-[#060913]"
        />
      ))}
    </div>
  );
}

export default function FilmstripCarousel({ items, direction = 'left', label }) {
  const duplicated = [...items, ...items];

  return (
    <div className="filmstrip-container relative overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950/70 shadow-[0_18px_42px_rgba(0,0,0,0.65)] backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-3">
        <span className="hidden shrink-0 font-mono text-[10px] font-bold uppercase tracking-widest text-amber-300 sm:inline">
          {label}
        </span>
        <SprocketRow />
      </div>

      <div className="py-3.5">
        <div className={direction === 'left' ? 'filmstrip-track-left' : 'filmstrip-track-right'}>
          {duplicated.map((item, idx) => (
            <FilmstripTile key={`${item.id}-${idx}`} item={item} />
          ))}
        </div>
      </div>

      <div className="border-t border-slate-800 bg-slate-900/90">
        <SprocketRow />
      </div>
    </div>
  );
}
