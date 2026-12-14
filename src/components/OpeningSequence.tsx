import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

interface OpeningSequenceProps {
  onEnter: () => void;
}

type IntroPhase = 'original' | 'title' | 'portrait';

export function OpeningSequence({ onEnter }: OpeningSequenceProps) {
  const [phase, setPhase] = useState<IntroPhase>('original');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setPhase('portrait');
      return;
    }

    const t1 = window.setTimeout(() => setPhase('title'), 800);
    const t2 = window.setTimeout(() => setPhase('portrait'), 1650);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === 'Escape' || e.key === ' ') {
        e.preventDefault();
        onEnter();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onEnter]);

  const showTitle = phase === 'title' || phase === 'portrait';
  const showPortrait = phase === 'portrait';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#06070a] px-6 text-center"
    >
      {/* Top-right compact SKIP INTRO pill */}
      <button
        type="button"
        onClick={onEnter}
        className="absolute right-5 top-5 z-30 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 font-mono-code text-[10px] font-medium uppercase tracking-[0.2em] text-slate-300 backdrop-blur-md transition hover:border-white/35 hover:bg-white/10 hover:text-white sm:right-8 sm:top-7"
      >
        SKIP INTRO
      </button>

      {/* Phase 1: A YANAMALA ORIGINAL */}
      <motion.div
        initial={{ opacity: 0, letterSpacing: '0.5em' }}
        animate={{
          opacity: phase === 'original' ? 1 : 0,
          letterSpacing: phase === 'original' ? '0.38em' : '0.48em',
          scale: phase === 'original' ? 1 : 1.05,
        }}
        transition={{ duration: 0.65 }}
        className="pointer-events-none absolute z-10 flex items-center gap-3 font-mono-code text-xs uppercase text-slate-300 sm:text-sm"
      >
        <span className="h-2 w-2 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)]" />
        <span>A YANAMALA ORIGINAL</span>
      </motion.div>

      {/* Phase 2 & 3: POORNITHA / THE SERIES + Upper-Body Cutout + Overlaid Subtitle & PLAY */}
      <div className="relative z-20 flex w-full max-w-4xl flex-col items-center justify-center">
        {/* Bold White Condensed Wordmark + Red THE SERIES */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{
            opacity: showTitle ? 1 : 0,
            scale: showTitle ? 1 : 0.92,
            y: showPortrait ? 0 : 12,
          }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex flex-col items-center"
        >
          <h1 className="font-display select-none text-[clamp(4.25rem,14vw,9.25rem)] leading-[0.86] tracking-[0.06em] text-white drop-shadow-[0_0_28px_rgba(255,255,255,0.3)]">
            {PERSONAL_INFO.displayBrand}
          </h1>
          <p className="mt-2 font-mono-code text-[11px] font-bold uppercase tracking-[0.52em] text-[#e50914] sm:text-xs">
            THE SERIES
          </p>
        </motion.div>

        {/* Portrait Cutout Framed Head-and-Shoulders Directly Below Title */}
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.96 }}
          animate={{
            opacity: showPortrait ? 1 : 0,
            y: showPortrait ? 0 : 36,
            scale: showPortrait ? 1 : 0.96,
          }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative -mt-4 flex flex-col items-center"
        >
          <div className="relative h-[300px] w-[320px] sm:h-[360px] sm:w-[420px]">
            <img
              src={PERSONAL_INFO.profileImageUrl}
              alt={PERSONAL_INFO.fullName}
              style={{
                maskImage:
                  'radial-gradient(ellipse 60% 70% at 50% 42%, black 42%, transparent 90%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 60% 70% at 50% 42%, black 42%, transparent 90%)',
              }}
              className="h-full w-full object-cover object-[50%_14%]"
            />
          </div>

          {/* Subtitle + White PLAY Pill Sitting Cleanly Over Lower Portrait Fade */}
          <div className="relative z-20 -mt-20 flex flex-col items-center gap-3.5 sm:-mt-24">
            <p className="font-mono-code text-[10px] font-medium uppercase tracking-[0.28em] text-slate-200/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] sm:text-xs">
              FULL-STACK DEVELOPER • AI / ML • DSA
            </p>

            <button
              type="button"
              onClick={onEnter}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-2.5 text-xs font-extrabold uppercase tracking-[0.16em] text-black shadow-[0_0_32px_rgba(255,255,255,0.35)] transition duration-300 hover:scale-[1.05] hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-8 sm:py-3"
            >
              <Play className="h-3.5 w-3.5 fill-black text-black transition-transform group-hover:scale-110" />
              <span>PLAY</span>
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
