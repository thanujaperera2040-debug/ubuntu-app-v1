import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Sparkles,
  CheckCircle2,
  Ruler,
  Package,
  Palette,
  Layers,
  Send,
} from 'lucide-react';
import { QUOTE_OPTIONS } from '../data/packagingData';

function buildInitialForm(initialPreset) {
  return {
    packagingType:
      initialPreset?.shape === 'box'
        ? 'toy-carton'
        : initialPreset?.shape === 'pouch'
          ? 'standup-pouch'
          : 'standup-pouch',
    colorCount:
      initialPreset?.colorCount <= 4
        ? '4-color'
        : initialPreset?.colorCount <= 6
          ? '6-color'
          : '8-color',
    quantity: 50000,
    finish: initialPreset?.finish || 'foil',
    widthMm: '160',
    heightMm: '230',
    depthMm: '80',
    brandName: '',
    email: '',
  };
}

function QuoteModalBody({ onClose, initialPreset }) {
  const [form, setForm] = useState(() => buildInitialForm(initialPreset));
  const [submitted, setSubmitted] = useState(false);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const leadTimeDays =
    form.quantity >= 100000 ? '12–16 business days' : '7–10 business days';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 12 }}
      transition={{ duration: 0.2 }}
      onClick={(e) => e.stopPropagation()}
      className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-600/80 bg-[#0b1122] p-6 shadow-[0_32px_90px_rgba(0,0,0,0.85)] sm:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close quote modal"
        className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-300 transition hover:border-cyan-400 hover:text-white cursor-pointer"
      >
        <X className="h-4 w-4" />
      </button>

      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center py-8 text-center"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-300/40 bg-emerald-400 text-slate-950 shadow-lg">
            <CheckCircle2 className="h-9 w-9 stroke-[2.5]" />
          </div>
          <h3 id="quote-modal-title" className="headline-industrial mt-5 text-2xl font-bold text-white sm:text-3xl">
            Production Quote Queued
          </h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
            Thank you{form.brandName ? `, ${form.brandName}` : ''}. Your{' '}
            <span className="font-semibold text-amber-300">
              {QUOTE_OPTIONS.packagingTypes.find((t) => t.id === form.packagingType)?.label}
            </span>{' '}
            RFQ ({form.quantity.toLocaleString()} units •{' '}
            {QUOTE_OPTIONS.colorCounts.find((c) => c.id === form.colorCount)?.label}) has been
            routed to our converting engineering desk.
          </p>

          <div className="mt-6 w-full max-w-md rounded-xl border border-slate-700 bg-slate-950/70 p-4 text-left font-mono text-xs text-slate-200">
            <div className="flex justify-between py-1">
              <span className="text-slate-400">Dimensions (W×H×D):</span>
              <span className="text-cyan-300">
                {form.widthMm} × {form.heightMm} × {form.depthMm} mm
              </span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-400">Finish / Substrate:</span>
              <span className="text-amber-300">
                {QUOTE_OPTIONS.finishes.find((f) => f.id === form.finish)?.name}
              </span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-400">Est. Lead Time:</span>
              <span className="text-emerald-300">{leadTimeDays}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="btn-press-primary mt-7 rounded-xl bg-gradient-to-b from-amber-300 to-orange-500 px-8 py-3 font-display text-sm font-bold text-slate-950 cursor-pointer"
          >
            Return to Production Floor
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-cyan-400/35 bg-cyan-500/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              Converting &amp; Cylinder Estimate
            </span>
            <h3 id="quote-modal-title" className="headline-industrial mt-2 text-2xl font-bold text-white sm:text-3xl">
              Request a Production Quote
            </h3>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              Specify format, cylinder color count, finish, and dimensions for tooling &amp; run pricing.
            </p>
          </div>

          {/* 1. Packaging Type */}
          <div>
            <label className="mb-2 flex items-center gap-1.5 font-display text-sm font-bold text-white">
              <Package className="h-4 w-4 text-cyan-300" />
              Packaging Format
            </label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {QUOTE_OPTIONS.packagingTypes.map((type) => {
                const active = form.packagingType === type.id;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => updateField('packagingType', type.id)}
                    className={`rounded-xl border p-2.5 text-left transition cursor-pointer ${
                      active
                        ? 'border-amber-300 bg-amber-400/15 text-white'
                        : 'border-slate-700 bg-slate-950/60 text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <div className="font-display text-xs font-bold sm:text-sm">{type.label}</div>
                    <div className="text-[10px] text-slate-400">{type.note}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Color Count + Quantity */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 flex items-center gap-1.5 font-display text-sm font-bold text-white">
                <Palette className="h-4 w-4 text-pink-400" />
                Cylinder Color Count
              </label>
              <div className="space-y-2">
                {QUOTE_OPTIONS.colorCounts.map((cc) => {
                  const active = form.colorCount === cc.id;
                  return (
                    <button
                      key={cc.id}
                      type="button"
                      onClick={() => updateField('colorCount', cc.id)}
                      className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left transition cursor-pointer ${
                        active
                          ? 'border-cyan-400 bg-cyan-500/15 text-white'
                          : 'border-slate-700 bg-slate-950/60 text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      <span className="font-display text-xs font-bold sm:text-sm">{cc.label}</span>
                      <span className="font-mono text-[10px] text-slate-400">{cc.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-2 flex items-center gap-1.5 font-display text-sm font-bold text-white">
                <Layers className="h-4 w-4 text-amber-300" />
                Run Quantity
              </label>
              <div className="grid grid-cols-2 gap-2">
                {QUOTE_OPTIONS.quantities.map((q) => {
                  const active = form.quantity === q.value;
                  return (
                    <button
                      key={q.value}
                      type="button"
                      onClick={() => updateField('quantity', q.value)}
                      className={`rounded-xl border px-2.5 py-2 font-mono text-xs font-bold transition cursor-pointer ${
                        active
                          ? 'border-pink-400 bg-pink-500/20 text-white'
                          : 'border-slate-700 bg-slate-950/60 text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      {q.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 3. Finish */}
          <div>
            <label className="mb-2 flex items-center gap-1.5 font-display text-sm font-bold text-white">
              <Sparkles className="h-4 w-4 text-emerald-300" />
              Finish &amp; Substrate
            </label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {QUOTE_OPTIONS.finishes.map((fin) => {
                const active = form.finish === fin.id;
                return (
                  <button
                    key={fin.id}
                    type="button"
                    onClick={() => updateField('finish', fin.id)}
                    className={`rounded-xl border p-2.5 text-left transition cursor-pointer ${
                      active
                        ? 'border-amber-300 bg-amber-500/15 text-white'
                        : 'border-slate-700 bg-slate-950/60 text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <div className="font-display text-xs font-bold">{fin.name}</div>
                    <div className="mt-0.5 font-mono text-[10px] text-cyan-300">{fin.badge}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Dimensions */}
          <div>
            <label className="mb-2 flex items-center gap-1.5 font-display text-sm font-bold text-white">
              <Ruler className="h-4 w-4 text-amber-300" />
              Dimensions (mm)
            </label>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <span className="mb-1 block font-mono text-[10px] text-slate-400">Width (mm)</span>
                <input
                  type="number"
                  min="20"
                  max="1500"
                  required
                  value={form.widthMm}
                  onChange={(e) => updateField('widthMm', e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/90 px-3 py-2 font-mono text-sm text-white outline-none focus:border-cyan-400"
                />
              </div>
              <div>
                <span className="mb-1 block font-mono text-[10px] text-slate-400">Height (mm)</span>
                <input
                  type="number"
                  min="20"
                  max="1500"
                  required
                  value={form.heightMm}
                  onChange={(e) => updateField('heightMm', e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/90 px-3 py-2 font-mono text-sm text-white outline-none focus:border-cyan-400"
                />
              </div>
              <div>
                <span className="mb-1 block font-mono text-[10px] text-slate-400">Gusset / Depth (mm)</span>
                <input
                  type="number"
                  min="0"
                  max="500"
                  required
                  value={form.depthMm}
                  onChange={(e) => updateField('depthMm', e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/90 px-3 py-2 font-mono text-sm text-white outline-none focus:border-cyan-400"
                />
              </div>
            </div>
          </div>

          {/* 5. Contact */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-mono text-[11px] font-semibold text-slate-300">
                Company / Brand Name
              </label>
              <input
                type="text"
                required
                placeholder="Solaris Foods Ltd."
                value={form.brandName}
                onChange={(e) => updateField('brandName', e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-cyan-400"
              />
            </div>
            <div>
              <label className="mb-1 block font-mono text-[11px] font-semibold text-slate-300">
                Work Email
              </label>
              <input
                type="email"
                required
                placeholder="procurement@company.com"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-4">
            <div className="font-mono text-xs text-slate-400">
              Est. Turnaround: <span className="font-bold text-emerald-300">{leadTimeDays}</span>
            </div>
            <button
              type="submit"
              className="btn-press-primary inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-amber-300 via-amber-400 to-orange-500 px-6 py-3 font-display text-sm font-extrabold text-slate-950 cursor-pointer sm:text-base"
            >
              <Send className="h-4 w-4" />
              <span>Submit Quote Request</span>
            </button>
          </div>
        </form>
      )}
    </motion.div>
  );
}

export default function QuoteModal({ isOpen, onClose, initialPreset }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const presetKey = initialPreset
    ? `${initialPreset.finish}-${initialPreset.colorCount}-${initialPreset.shape}`
    : 'default';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
        >
          <QuoteModalBody key={presetKey} onClose={onClose} initialPreset={initialPreset} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
