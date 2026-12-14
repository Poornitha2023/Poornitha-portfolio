import { ProjectArtworkTheme } from '../types/portfolio';

interface ProjectArtworkProps {
  theme: ProjectArtworkTheme;
  title: string;
  thumbnailUrl?: string;
}

const THEME_CONFIG: Record<
  ProjectArtworkTheme,
  {
    gradient: string;
    accent: string;
    secondary: string;
    badge: string;
  }
> = {
  'sleep-ml': {
    gradient: 'from-[#091229] via-[#0f1f3d] to-[#080d1a]',
    accent: '#3b82f6',
    secondary: '#f97316',
    badge: 'ENSEMBLE ML • QUEST',
  },
  trusthire: {
    gradient: 'from-[#161024] via-[#11192e] to-[#090d16]',
    accent: '#f97316',
    secondary: '#38bdf8',
    badge: 'AI HIRING ENGINE',
  },
  classroom: {
    gradient: 'from-[#0b192c] via-[#12253e] to-[#080c14]',
    accent: '#38bdf8',
    secondary: '#fb923c',
    badge: 'CONFLICT ENGINE',
  },
  library: {
    gradient: 'from-[#18120e] via-[#1c1a24] to-[#0a0c12]',
    accent: '#fb923c',
    secondary: '#60a5fa',
    badge: 'JAVA • SWING • MYSQL',
  },
  segmentiq: {
    gradient: 'from-[#081924] via-[#0f2234] to-[#080b12]',
    accent: '#3b82f6',
    secondary: '#f97316',
    badge: 'NEXT.JS • MONGODB',
  },
  'iot-health': {
    gradient: 'from-[#1b0d11] via-[#121828] to-[#080b12]',
    accent: '#e50914',
    secondary: '#38bdf8',
    badge: 'IOT TELEMETRY',
  },
  spark: {
    gradient: 'from-[#14111d] via-[#1b1f32] to-[#090c14]',
    accent: '#f97316',
    secondary: '#e50914',
    badge: 'GITHUB REPOSITORY',
  },
};

export function ProjectArtwork({ theme, title, thumbnailUrl }: ProjectArtworkProps) {
  const cfg = THEME_CONFIG[theme];

  if (thumbnailUrl) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#0a0e17]">
        <img
          src={thumbnailUrl}
          alt={`${title} preview`}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080b12] via-transparent to-black/30" />
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br ${cfg.gradient}`}
    >
      {/* Subtle geometric grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Ambient radial glow */}
      <div
        className="absolute -right-8 -top-8 h-44 w-44 rounded-full blur-3xl opacity-30 transition-opacity duration-500 group-hover:opacity-55"
        style={{ backgroundColor: cfg.accent }}
      />
      <div
        className="absolute -bottom-10 -left-6 h-36 w-36 rounded-full blur-3xl opacity-20"
        style={{ backgroundColor: cfg.secondary }}
      />

      {/* Theme-specific vector motif */}
      <svg
        viewBox="0 0 320 180"
        className="relative z-10 h-full w-full opacity-90"
        aria-hidden="true"
      >
        {theme === 'sleep-ml' && (
          <g fill="none" strokeWidth="2">
            <path
              d="M24 115 Q 60 65, 96 105 T 168 85 T 240 60 T 298 92"
              stroke={cfg.accent}
              strokeOpacity="0.9"
            />
            <path
              d="M24 128 Q 72 98, 120 120 T 216 96 T 298 110"
              stroke={cfg.secondary}
              strokeOpacity="0.6"
              strokeDasharray="4 4"
            />
            <circle cx="96" cy="105" r="4.5" fill={cfg.accent} />
            <circle cx="168" cy="85" r="4.5" fill={cfg.secondary} />
            <circle cx="240" cy="60" r="5" fill="#fff" />
          </g>
        )}

        {theme === 'trusthire' && (
          <g fill="none" strokeWidth="1.8">
            <rect
              x="54"
              y="34"
              width="92"
              height="112"
              rx="10"
              stroke={cfg.secondary}
              strokeOpacity="0.55"
              fill="rgba(15,23,42,0.55)"
            />
            <line x1="70" y1="58" x2="128" y2="58" stroke="#94a3b8" strokeOpacity="0.6" />
            <line x1="70" y1="74" x2="118" y2="74" stroke="#94a3b8" strokeOpacity="0.4" />
            <line x1="70" y1="90" x2="126" y2="90" stroke="#94a3b8" strokeOpacity="0.4" />
            <circle cx="222" cy="88" r="36" stroke={cfg.accent} strokeOpacity="0.85" />
            <path d="M206 88 l11 11 l22 -24" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M146 88 H186" stroke={cfg.accent} strokeDasharray="4 3" />
          </g>
        )}

        {theme === 'classroom' && (
          <g fill="none" strokeWidth="1.6">
            {[0, 1, 2, 3].map((col) =>
              [0, 1, 2].map((row) => {
                const x = 58 + col * 52;
                const y = 38 + row * 34;
                const highlight = (col === 1 && row === 1) || (col === 2 && row === 0);
                return (
                  <rect
                    key={`${col}-${row}`}
                    x={x}
                    y={y}
                    width="44"
                    height="26"
                    rx="5"
                    stroke={highlight ? cfg.secondary : cfg.accent}
                    strokeOpacity={highlight ? 0.95 : 0.45}
                    fill={highlight ? 'rgba(249,115,22,0.18)' : 'rgba(56,189,248,0.08)'}
                  />
                );
              })
            )}
          </g>
        )}

        {theme === 'library' && (
          <g fill="none" strokeWidth="1.8">
            <rect x="64" y="42" width="26" height="94" rx="4" stroke={cfg.accent} fill="rgba(251,146,60,0.12)" />
            <rect x="98" y="34" width="30" height="102" rx="4" stroke={cfg.secondary} fill="rgba(96,165,250,0.12)" />
            <rect x="136" y="48" width="24" height="88" rx="4" stroke="#94a3b8" strokeOpacity="0.6" />
            <circle cx="222" cy="88" r="28" stroke={cfg.accent} strokeOpacity="0.85" />
            <line x1="242" y1="108" x2="262" y2="128" stroke={cfg.accent} strokeWidth="3.5" strokeLinecap="round" />
          </g>
        )}

        {theme === 'segmentiq' && (
          <g fill="none" strokeWidth="1.8">
            <circle cx="102" cy="72" r="28" stroke={cfg.accent} fill="rgba(59,130,246,0.14)" />
            <circle cx="176" cy="96" r="34" stroke={cfg.secondary} fill="rgba(249,115,22,0.12)" />
            <circle cx="226" cy="58" r="20" stroke="#38bdf8" fill="rgba(56,189,248,0.14)" />
            <line x1="126" y1="82" x2="146" y2="90" stroke="#94a3b8" strokeDasharray="3 3" />
            <line x1="198" y1="74" x2="212" y2="66" stroke="#94a3b8" strokeDasharray="3 3" />
          </g>
        )}

        {theme === 'iot-health' && (
          <g fill="none" strokeWidth="2.2">
            <path
              d="M36 96 H94 L114 54 L136 126 L156 76 L172 96 H284"
              stroke={cfg.accent}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="156" cy="76" r="28" stroke={cfg.secondary} strokeOpacity="0.35" strokeDasharray="5 5" />
          </g>
        )}

        {theme === 'spark' && (
          <g fill="none" strokeWidth="2">
            <path
              d="M160 32 L176 74 L218 88 L176 102 L160 144 L144 102 L102 88 L144 74 Z"
              stroke={cfg.accent}
              fill="rgba(249,115,22,0.14)"
            />
            <circle cx="88" cy="52" r="5" fill={cfg.secondary} />
            <circle cx="236" cy="122" r="5" fill={cfg.accent} />
          </g>
        )}
      </svg>

      {/* Top badge */}
      <div className="absolute left-3.5 top-3.5 z-20 rounded-md border border-white/15 bg-black/55 px-2.5 py-1 font-mono-code text-[10px] font-semibold tracking-wider text-slate-200 backdrop-blur-md">
        {cfg.badge}
      </div>

      {/* Bottom fade for legibility */}
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#090d16] to-transparent" />
    </div>
  );
}
