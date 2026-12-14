import { ArrowUpRight, Github, Mail, RotateCcw } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

interface FooterProps {
  onReplayIntro: () => void;
  onNavigateContact?: () => void;
}

export function Footer({ onReplayIntro, onNavigateContact }: FooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#040508] py-16 text-center">
      {/* Subtle Crimson Horizon Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-40 w-[520px] rounded-full bg-[#e50914]/15 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono-code text-[11px] uppercase tracking-[0.36em] text-[#e50914]">
          THE STORY CONTINUES
        </p>

        <h2 className="mt-3 font-display text-5xl tracking-[0.1em] text-white sm:text-7xl">
          TO BE CONTINUED...
        </h2>

        <p className="mt-3 text-base font-bold tracking-wide text-slate-200 sm:text-lg">
          {PERSONAL_INFO.fullName.toUpperCase()}
        </p>
        <p className="mt-0.5 font-mono-code text-xs uppercase tracking-[0.28em] text-slate-400">
          {PERSONAL_INFO.role}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {onNavigateContact ? (
            <button
              type="button"
              onClick={onNavigateContact}
              className="inline-flex items-center gap-2 rounded-lg bg-[#e50914] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_25px_rgba(229,9,20,0.4)] transition hover:bg-red-600"
            >
              <span>LET&apos;S BUILD</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#e50914] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_25px_rgba(229,9,20,0.4)] transition hover:bg-red-600"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>LET&apos;S BUILD</span>
            </a>
          )}

          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-200 transition hover:border-white/35 hover:bg-white/10 hover:text-white"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GITHUB</span>
          </a>

          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-300 transition hover:border-white/35 hover:bg-white/10 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5 text-orange-400" />
            <span>REPLAY INTRO</span>
          </button>
        </div>

        <p className="mt-10 text-xs text-slate-500">
          © {new Date().getFullYear()} {PERSONAL_INFO.fullName} — {PERSONAL_INFO.displayBrand} THE SERIES.
        </p>
      </div>
    </footer>
  );
}
