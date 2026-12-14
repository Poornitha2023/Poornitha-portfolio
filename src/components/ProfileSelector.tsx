import { motion } from 'framer-motion';
import { Briefcase, Code2, Compass, Moon, Play, RotateCcw, Sun } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { ViewerProfileId } from '../types/portfolio';

interface ProfileSelectorProps {
  onSelectProfile: (profileId: ViewerProfileId) => void;
  onReplayIntro?: () => void;
  theme?: 'dark' | 'light';
  onToggleTheme?: () => void;
}

interface SelectorCard {
  key: string;
  profileId: ViewerProfileId;
  title: string;
  subtitle: string;
  isMain?: boolean;
  bgClass: string;
  glowClass: string;
  badgeLetter?: string;
  icon?: 'recruiter' | 'developer' | 'curious';
}

const SELECTOR_CARDS: SelectorCard[] = [
  {
    key: 'main-poornitha',
    profileId: 'explorer',
    title: 'Poornitha',
    subtitle: 'The full series, in order',
    isMain: true,
    bgClass:
      'from-slate-800/70 via-[#121622] to-[#090b10] border-white/25 group-hover:border-white',
    glowClass: 'group-hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]',
  },
  {
    key: 'recruiter',
    profileId: 'recruiter',
    title: 'Recruiter',
    subtitle: 'Resume, research & skills first',
    bgClass:
      'from-[#0e7490] via-[#155e75] to-[#082f49] border-cyan-400/40 group-hover:border-white',
    glowClass: 'group-hover:shadow-[0_0_42px_rgba(34,211,238,0.35)]',
    badgeLetter: 'R',
    icon: 'recruiter',
  },
  {
    key: 'developer',
    profileId: 'developer',
    title: 'Developer',
    subtitle: 'Projects, stack & GitHub',
    bgClass:
      'from-[#065f46] via-[#0f172a] to-[#020617] border-emerald-400/40 group-hover:border-white',
    glowClass: 'group-hover:shadow-[0_0_42px_rgba(16,185,129,0.35)]',
    icon: 'developer',
  },
  {
    key: 'curious',
    profileId: 'explorer',
    title: 'Curious',
    subtitle: 'Explore the full journey',
    bgClass:
      'from-[#d97706] via-[#9a3412] to-[#271005] border-amber-400/40 group-hover:border-white',
    glowClass: 'group-hover:shadow-[0_0_42px_rgba(245,158,11,0.35)]',
    icon: 'curious',
  },
];

export function ProfileSelector({
  onSelectProfile,
  onReplayIntro,
  theme = 'dark',
  onToggleTheme,
}: ProfileSelectorProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35 } }}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#06070a] px-6 py-16"
    >
      {/* Top Mini Brand Header */}
      <div className="absolute inset-x-0 top-0 z-20 mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded bg-[#e50914] font-display text-lg text-white shadow-[0_0_16px_rgba(229,9,20,0.5)]">
            P
          </span>
          <span className="font-display text-lg tracking-[0.16em] text-white">
            {PERSONAL_INFO.displayBrand}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono-code text-[10px] uppercase tracking-[0.2em] text-slate-300 transition hover:border-white/35 hover:bg-white/10 hover:text-white"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3 w-3 text-amber-400" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3 w-3" />
                  <span>Dark</span>
                </>
              )}
            </button>
          )}
          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono-code text-[10px] uppercase tracking-[0.2em] text-slate-300 transition hover:border-white/35 hover:bg-white/10 hover:text-white"
            >
              <RotateCcw className="h-3 w-3 text-[#e50914]" />
              <span>Replay Intro</span>
            </button>
          )}
        </div>
      </div>

      <div className="relative z-10 w-full max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="font-mono-code text-[11px] uppercase tracking-[0.34em] text-slate-400"
        >
          SELECT VIEWER PROFILE
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl"
        >
          Who&apos;s watching?
        </motion.h1>

        {/* 4 Interactive Profile Tiles */}
        <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-7">
          {SELECTOR_CARDS.map((card, idx) => (
            <motion.button
              key={card.key}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.08 + idx * 0.07 }}
              onClick={() => onSelectProfile(card.profileId)}
              className="group flex flex-col items-center text-center focus:outline-none"
            >
              <div
                className={`relative aspect-square w-full max-w-[172px] overflow-hidden rounded-2xl border-2 bg-gradient-to-br shadow-2xl transition duration-300 group-hover:-translate-y-2 group-hover:scale-[1.04] ${card.bgClass} ${card.glowClass}`}
              >
                {card.isMain ? (
                  <>
                    <img
                      src={
                        theme === 'light' ? '/profile-cutout.png' : PERSONAL_INFO.profileImageUrl
                      }
                      alt={PERSONAL_INFO.fullName}
                      className="h-full w-full object-cover object-[50%_14%] transition duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/75 to-transparent" />
                    <span className="keep-white absolute right-2.5 top-2.5 rounded bg-[#e50914] px-1.5 py-0.5 font-mono-code text-[10px] font-bold uppercase tracking-wider text-white shadow">
                      MAIN
                    </span>
                  </>
                ) : (
                  <div className="relative flex h-full w-full items-center justify-center">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.16),transparent_60%)]" />
                    {card.icon === 'recruiter' && (
                      <div className="flex flex-col items-center gap-2">
                        <span className="font-display text-5xl text-white transition group-hover:scale-110">
                          {card.badgeLetter}
                        </span>
                        <Briefcase className="h-4 w-4 text-cyan-200/80" />
                      </div>
                    )}
                    {card.icon === 'developer' && (
                      <Code2 className="h-14 w-14 text-emerald-300 transition duration-300 group-hover:scale-110" />
                    )}
                    {card.icon === 'curious' && (
                      <Compass className="h-14 w-14 text-amber-200 transition duration-300 group-hover:scale-110" />
                    )}
                  </div>
                )}

                {/* Hover Play Pill */}
                <span className="absolute bottom-2.5 right-2.5 flex h-8 w-8 translate-y-2 items-center justify-center rounded-full bg-white text-black opacity-0 shadow-lg transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <Play className="h-3.5 w-3.5 fill-black text-black" />
                </span>
              </div>

              <h2 className="mt-4 text-base font-semibold text-slate-200 transition group-hover:text-white sm:text-lg">
                {card.title}
              </h2>
              <p className="mt-1 max-w-[164px] text-xs leading-snug text-slate-400">
                {card.subtitle}
              </p>
            </motion.button>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mx-auto mt-12 max-w-xl text-xs text-slate-500 sm:text-sm"
        >
          Every profile watches the same true story of {PERSONAL_INFO.fullName} — it only changes what plays first.
        </motion.p>
      </div>
    </motion.div>
  );
}
