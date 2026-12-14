import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clapperboard, Film, PlayCircle } from 'lucide-react';
import { SEASONS } from '../data/portfolio';

export function JourneySection() {
  const [selectedSeason, setSelectedSeason] = useState<number>(1);
  const currentSeason = SEASONS.find((s) => s.seasonNumber === selectedSeason) ?? SEASONS[0];

  const accentBadge = {
    blue: 'border-blue-500/35 bg-blue-500/15 text-blue-300',
    orange: 'border-orange-500/35 bg-orange-500/15 text-orange-300',
    red: 'border-red-500/35 bg-red-500/15 text-red-300',
  };

  return (
    <section id="journey" className="relative py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.25em] text-orange-400">
              <Clapperboard className="h-4 w-4" />
              <span>SERIES GUIDE • 4 SEASONS</span>
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              My Journey — Seasons &amp; Episodes
            </h2>
          </div>
        </div>

        {/* Season Tabs */}
        <div
          role="tablist"
          aria-label="Portfolio Journey Seasons"
          className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {SEASONS.map((season) => {
            const active = season.seasonNumber === selectedSeason;
            return (
              <button
                key={season.seasonNumber}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedSeason(season.seasonNumber)}
                className={`group rounded-2xl border p-4 text-left transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                  active
                    ? 'border-blue-500/60 bg-gradient-to-br from-blue-600/20 via-[#10172a] to-[#0a0d16] shadow-[0_0_28px_rgba(37,99,235,0.2)]'
                    : 'border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.05]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-[11px] uppercase tracking-wider text-slate-400">
                    Season 0{season.seasonNumber}
                  </span>
                  <span className="font-mono-code text-[10px] text-slate-400">
                    {season.timeframe}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-bold text-white">
                  {season.title.replace(/^Season \d+:\s*/, '')}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Season Episodes */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSeason.seasonNumber}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
            className="glass-panel mt-8 rounded-3xl p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="flex items-center gap-2.5">
                  <span
                    className={`rounded-md border px-2.5 py-0.5 font-mono-code text-xs font-semibold ${
                      accentBadge[currentSeason.accent]
                    }`}
                  >
                    SEASON {currentSeason.seasonNumber}
                  </span>
                  <span className="font-mono-code text-xs text-slate-400">
                    {currentSeason.timeframe}
                  </span>
                </div>
                <h3 className="mt-2 text-2xl font-bold text-white">{currentSeason.title}</h3>
                <p className="mt-1 text-sm text-slate-300">{currentSeason.subtitle}</p>
              </div>

              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 font-mono-code text-xs text-slate-300">
                <Film className="h-4 w-4 text-orange-400" />
                <span>{currentSeason.episodes.length} Episodes</span>
              </div>
            </div>

            {/* Episodes Grid */}
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {currentSeason.episodes.map((ep) => (
                <div
                  key={ep.number}
                  className="group flex flex-col rounded-2xl border border-white/10 bg-[#0a0e18]/90 p-5 transition hover:border-blue-500/40 hover:bg-[#0e1424]"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold text-blue-400">
                      <PlayCircle className="h-4 w-4" />
                      EPISODE 0{ep.number}
                    </span>
                    <span className="rounded bg-white/5 px-2 py-0.5 font-mono-code text-[10px] text-slate-400">
                      {ep.duration}
                    </span>
                  </div>

                  <h4 className="mt-3 text-base font-bold text-white transition group-hover:text-blue-200">
                    {ep.title.replace(/^Ep \d+:\s*/, '')}
                  </h4>

                  <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-300">
                    {ep.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {ep.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono-code text-[10px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
