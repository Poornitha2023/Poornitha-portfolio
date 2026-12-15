import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Code2,
  Eye,
  Github,
  Linkedin,
  Mail,
  Play,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

interface HeroProps {
  onViewProjects: () => void;
  onOpenResumeModal: () => void;
  onPlaceholderNotice: (message: string) => void;
  onNavigateSection: (sectionId: string) => void;
  theme?: 'dark' | 'light';
}

const EXPLORE_CARDS = [
  {
    id: 'resume',
    eyebrow: 'CURRICULUM VITAE',
    title: 'RESUME',
    accent: 'from-[#e50914]/18 via-[#120c10] to-[#0a0c12] border-[#e50914]/30 hover:border-[#e50914]/70',
  },
  {
    id: 'projects',
    eyebrow: 'ORIGINALS',
    title: 'MY PROJECTS',
    accent: 'from-blue-600/30 via-[#0d1424] to-[#0a0c12] border-blue-500/35 hover:border-blue-400',
  },
  {
    id: 'certifications',
    eyebrow: 'TOP MOMENTS',
    title: 'ACHIEVEMENTS',
    accent: 'from-amber-500/25 via-[#1a1309] to-[#0a0c12] border-amber-500/35 hover:border-amber-400',
  },
  {
    id: 'skills',
    eyebrow: 'UNIVERSE',
    title: 'MY SKILLS',
    accent: 'from-emerald-500/25 via-[#091a14] to-[#0a0c12] border-emerald-500/35 hover:border-emerald-400',
  },
  {
    id: 'about',
    eyebrow: 'SYNOPSIS',
    title: 'ABOUT ME',
    accent: 'from-purple-500/25 via-[#150d21] to-[#0a0c12] border-purple-500/35 hover:border-purple-400',
  },
];

export function Hero({
  onViewProjects,
  onOpenResumeModal,
  onPlaceholderNotice,
  onNavigateSection,
  theme = 'dark',
}: HeroProps) {
  const [imgError, setImgError] = useState(false);

  const handleLinkedInClick = () => {
    if (PERSONAL_INFO.linkedinUrl.trim()) {
      window.open(PERSONAL_INFO.linkedinUrl, '_blank', 'noopener,noreferrer');
    } else {
      onPlaceholderNotice(
        'LinkedIn profile link coming soon — connect directly via Email or GitHub!'
      );
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left: Streaming Series Billboard */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            {/* Open to SDE Internships Badge */}
            <div className="mb-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 font-mono-code text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                <span>Open to SDE Internships</span>
              </span>
            </div>

            {/* P SERIES Badge */}
            <div className="mb-3 inline-flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded bg-[#e50914] font-display text-base leading-none text-white shadow-[0_0_16px_rgba(229,9,20,0.6)]">
                P
              </span>
              <span className="font-mono-code text-xs font-bold uppercase tracking-[0.32em] text-slate-300">
                SERIES
              </span>
            </div>

            <h1 className="font-display text-5xl leading-[0.94] tracking-[0.05em] text-white sm:text-6xl lg:text-[4.5rem]">
              POORNITHA YANAMALA
            </h1>

            <p className="mt-1 font-mono-code text-xs font-bold uppercase tracking-[0.44em] text-[#e50914] sm:text-sm">
              THE SERIES
            </p>

            {/* Streaming Metadata Row */}
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono-code text-xs text-slate-300">
              <span className="font-semibold text-emerald-400">2026</span>
              <span className="text-slate-600">•</span>
              <span className="rounded border border-white/20 px-1.5 py-0.5 text-[10px] text-slate-200">
                4 SEASONS
              </span>
              <span className="text-slate-600">•</span>
              <span>Solved 1100+ Problems</span>
              <span className="text-slate-600">•</span>
              <span className="text-orange-300">NIT Goa Research Intern</span>
            </div>

            <p className="mt-3 font-mono-code text-xs font-semibold uppercase tracking-[0.18em] text-slate-300 sm:text-sm">
              {PERSONAL_INFO.role} • AI / ML • DSA
            </p>

            {/* Primary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onViewProjects}
                className="inline-flex items-center gap-2.5 rounded-lg bg-white px-6 py-3 text-sm font-bold text-slate-950 shadow-[0_0_30px_rgba(255,255,255,0.2)] transition hover:scale-[1.02] hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Play className="h-4 w-4 fill-slate-950 text-slate-950" />
                <span>Play Projects</span>
              </button>

              <button
                type="button"
                onClick={onOpenResumeModal}
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white/35 hover:bg-white/15"
              >
                <Eye className="h-4 w-4 text-slate-200" />
                <span>View Resume</span>
              </button>
            </div>

            {/* Compact Social Row */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-slate-500">
                CONNECT:
              </span>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition hover:border-white/40 hover:bg-white/15 hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={handleLinkedInClick}
                aria-label="LinkedIn"
                title="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition hover:border-white/40 hover:bg-white/15 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </button>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Email"
                title="Email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition hover:border-white/40 hover:bg-white/15 hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL_INFO.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                title="LeetCode"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition hover:border-orange-400/50 hover:bg-white/15 hover:text-orange-300"
              >
                <Code2 className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL_INFO.codolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Total Performance on Codolio"
                title="Total Performance (Codolio)"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition hover:border-blue-400/50 hover:bg-white/15 hover:text-blue-300"
              >
                <BarChart3 className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Right: Clean Studio Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative flex w-full max-w-md items-end justify-center">
              {!imgError ? (
                <div className="relative w-full max-w-[440px]">
                  {theme === 'light' && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-blue-500/20 via-purple-400/20 to-rose-400/20 blur-[65px]"
                    />
                  )}
                  <img
                    src={
                      theme === 'light' ? '/profile-cutout.png' : PERSONAL_INFO.profileImageUrl
                    }
                    alt={PERSONAL_INFO.fullName}
                    onError={() => setImgError(true)}
                    style={
                      theme === 'dark'
                        ? {
                          maskImage:
                            'radial-gradient(ellipse 68% 78% at 50% 45%, black 52%, transparent 96%)',
                          WebkitMaskImage:
                            'radial-gradient(ellipse 68% 78% at 50% 45%, black 52%, transparent 96%)',
                        }
                        : undefined
                    }
                    className="relative z-10 mx-auto h-auto max-h-[500px] w-full object-contain object-top"
                  />
                </div>
              ) : (
                <div className="flex h-80 w-72 items-center justify-center rounded-3xl border border-white/10 bg-white/5">
                  <span className="font-display text-6xl text-white">YP</span>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Continue Exploring Row (Matching Video Bottom Strip) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22 }}
          className="relative z-20 mt-8 border-t border-white/10 pt-7"
        >
          <p className="mb-4 text-sm font-semibold text-slate-200">Continue Exploring</p>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {EXPLORE_CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => onNavigateSection(card.id)}
                className={`explore-card group relative flex flex-col justify-between overflow-hidden rounded-xl border bg-gradient-to-br p-4 text-left transition duration-300 hover:-translate-y-1 ${card.accent}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-code text-[10px] font-semibold uppercase tracking-wider text-slate-300/80">
                    {card.eyebrow}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-white/40 transition group-hover:translate-x-0.5 group-hover:text-white" />
                </div>
                <div className="mt-3">
                  <p className="font-display text-xl tracking-wide text-white">{card.title}</p>
                </div>
                <span className="mt-2 block h-[2px] w-full origin-left scale-x-0 rounded-full bg-white/60 transition-transform duration-300 group-hover:scale-x-100" />
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
