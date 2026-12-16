import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Code2, Cpu, Sparkles, Target } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

function renderBoldHighlights(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, idx) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={idx} className="font-semibold text-white">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
}

interface AboutSectionProps {
  theme?: 'dark' | 'light';
}

const HIGHLIGHTS = [
  {
    label: 'B.Tech CSE CGPA',
    value: PERSONAL_INFO.cgpa,
    sub: PERSONAL_INFO.university,
    icon: BookOpen,
    accent: 'text-blue-400',
    glow: 'hover:border-blue-500/40',
  },
  {
    label: 'Problems Solved',
    value: '1100+',
    sub: 'LeetCode, CodeChef & DSA',
    icon: Code2,
    accent: 'text-orange-400',
    glow: 'hover:border-orange-500/40',
  },
  {
    label: 'CodeChef',
    value: '2★ | 450+',
    sub: 'Competitive Programming',
    icon: Award,
    accent: 'text-[#e50914]',
    glow: 'hover:border-[#e50914]/40',
  },
  {
    label: 'Research Intern',
    value: 'NIT Goa',
    sub: 'Soft Computing & ML',
    icon: Cpu,
    accent: 'text-sky-400',
    glow: 'hover:border-sky-400/40',
  },
];

export function AboutSection({ theme: _theme = 'dark' }: AboutSectionProps) {
  return (
    <section id="about" className="relative py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex items-center gap-2.5 font-mono-code text-xs uppercase tracking-[0.25em] text-[#e50914]">
            <span className="h-[1px] w-8 bg-[#e50914]" />
            <span>BEHIND THE CODE</span>
          </div>
          <h2 className="mt-2 font-display text-4xl tracking-[0.06em] text-white sm:text-5xl">
            ABOUT ME
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {/* Left: Editorial Synopsis Card */}
          <div className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono-code text-[11px] text-slate-300">
                <Sparkles className="h-3.5 w-3.5 text-orange-400" />
                <span>{PERSONAL_INFO.fullName} • {PERSONAL_INFO.location}</span>
              </div>

              <blockquote className="mt-6 border-l-2 border-[#e50914] pl-5 text-base font-medium leading-relaxed text-slate-100 sm:text-lg">
                {renderBoldHighlights(PERSONAL_INFO.aboutParagraphs[0])}
              </blockquote>

              <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                {PERSONAL_INFO.aboutParagraphs.slice(1).map((paragraph, idx) => (
                  <p key={idx}>{renderBoldHighlights(paragraph)}</p>
                ))}
              </div>
            </div>

            <div className="mt-7 space-y-4 border-t border-white/10 pt-6">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-400">
                  <Target className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono-code text-[10px] uppercase tracking-wider text-slate-400">
                    Focus &amp; Goal
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-200">
                    {PERSONAL_INFO.professionalGoal}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {PERSONAL_INFO.interests.slice(0, 4).map((interest) => (
                  <span
                    key={interest}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono-code text-[11px] text-slate-300"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: 2x2 Bento Highlight Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className={`glass-card group flex flex-col justify-between rounded-2xl p-5 transition duration-300 hover:-translate-y-1 ${item.glow}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code text-[10px] uppercase tracking-wider text-slate-400">
                      0{idx + 1}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                      <Icon className={`h-4 w-4 ${item.accent} transition-transform group-hover:scale-110`} />
                    </span>
                  </div>

                  <div className="mt-6">
                    <p className="font-display text-4xl tracking-wide text-white">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-slate-200">{item.label}</p>
                    <p className="mt-0.5 text-[11px] text-slate-400">{item.sub}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
