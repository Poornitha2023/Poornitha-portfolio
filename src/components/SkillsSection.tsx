import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Atom,
  BarChart3,
  Brain,
  Code,
  Code2,
  Coffee,
  Cpu,
  Database,
  FileSpreadsheet,
  Gauge,
  GitBranch,
  Github,
  Globe,
  HardDrive,
  Layers,
  Layout,
  Network,
  Palette,
  Server,
  Sparkles,
  Table,
  Terminal,
  Users,
  Workflow,
} from 'lucide-react';
import { SKILL_CATEGORIES, SOFT_SKILLS } from '../data/portfolio';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  terminal: Terminal,
  cpu: Cpu,
  coffee: Coffee,
  code: Code,
  layout: Layout,
  palette: Palette,
  sparkles: Sparkles,
  atom: Atom,
  globe: Globe,
  server: Server,
  workflow: Workflow,
  layers: Layers,
  database: Database,
  harddrive: HardDrive,
  table: Table,
  gitbranch: GitBranch,
  github: Github,
  code2: Code2,
  barchart: BarChart3,
  spreadsheet: FileSpreadsheet,
  brain: Brain,
  gauge: Gauge,
  network: Network,
};

export function SkillsSection() {
  const [activeId, setActiveId] = useState<string>(SKILL_CATEGORIES[0].id);

  const isSoft = activeId === 'soft';
  const activeCategory =
    SKILL_CATEGORIES.find((c) => c.id === activeId) ?? SKILL_CATEGORIES[0];

  const accentBadge = {
    blue: 'text-blue-400 bg-blue-500/10 border-blue-500/25',
    orange: 'text-orange-400 bg-orange-500/10 border-orange-500/25',
    red: 'text-[#e50914] bg-[#e50914]/10 border-[#e50914]/30',
  };

  return (
    <section id="skills" className="relative py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.25em] text-[#e50914]">
            <span className="h-[1px] w-8 bg-[#e50914]" />
            <span>UNIVERSE</span>
          </div>
          <h2 className="mt-2 font-display text-4xl tracking-[0.06em] text-white sm:text-5xl">
            MY SKILL UNIVERSE
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Category Selector List (matching video 00:12–00:14) */}
          <div
            role="tablist"
            aria-label="Skill categories"
            className="flex flex-col gap-2 lg:col-span-4"
          >
            {SKILL_CATEGORIES.map((cat) => {
              const selected = activeId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(cat.id)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition duration-200 ${
                    selected
                      ? 'border-white/30 bg-white/[0.08] text-white shadow-[0_0_24px_rgba(255,255,255,0.06)]'
                      : 'border-white/5 bg-white/[0.02] text-slate-400 hover:border-white/15 hover:bg-white/[0.04] hover:text-slate-200'
                  }`}
                >
                  <div>
                    <p className="font-display text-lg tracking-[0.08em] uppercase">
                      {cat.title}
                    </p>
                    <p className="font-mono-code text-[10px] text-slate-400">
                      {cat.items.length} skills
                    </p>
                  </div>
                  <span
                    className={`h-2 w-2 rounded-full transition ${
                      selected ? 'bg-[#e50914] shadow-[0_0_8px_#e50914]' : 'bg-white/15'
                    }`}
                  />
                </button>
              );
            })}

            <button
              type="button"
              role="tab"
              aria-selected={isSoft}
              onClick={() => setActiveId('soft')}
              className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition duration-200 ${
                isSoft
                  ? 'border-white/30 bg-white/[0.08] text-white shadow-[0_0_24px_rgba(255,255,255,0.06)]'
                  : 'border-white/5 bg-white/[0.02] text-slate-400 hover:border-white/15 hover:bg-white/[0.04] hover:text-slate-200'
              }`}
            >
              <div>
                <p className="font-display text-lg tracking-[0.08em] uppercase">Soft Skills</p>
                <p className="font-mono-code text-[10px] text-slate-400">
                  {SOFT_SKILLS.length} strengths
                </p>
              </div>
              <span
                className={`h-2 w-2 rounded-full transition ${
                  isSoft ? 'bg-[#e50914] shadow-[0_0_8px_#e50914]' : 'bg-white/15'
                }`}
              />
            </button>
          </div>

          {/* Right Active Category Cards */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {!isSoft ? (
                <motion.div
                  key={activeCategory.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="glass-panel rounded-2xl p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <h3 className="font-display text-2xl tracking-[0.08em] text-white">
                      {activeCategory.title.toUpperCase()}
                    </h3>
                    <span className="font-mono-code text-xs text-slate-400">
                      {activeCategory.items.length} TOOLS
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3">
                    {activeCategory.items.map((skill) => {
                      const Icon = ICON_MAP[skill.iconKey] ?? Code2;
                      return (
                        <div
                          key={skill.name}
                          className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-white/25 hover:bg-white/[0.07]"
                        >
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${accentBadge[activeCategory.accent]}`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-white">
                              {skill.name}
                            </p>
                            {skill.note && (
                              <p className="truncate font-mono-code text-[10px] text-slate-400">
                                {skill.note}
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="soft-skills"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="glass-panel rounded-2xl p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <h3 className="font-display text-2xl tracking-[0.08em] text-white">
                      SOFT SKILLS
                    </h3>
                    <span className="font-mono-code text-xs text-slate-400">
                      {SOFT_SKILLS.length} STRENGTHS
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3">
                    {SOFT_SKILLS.map((skill) => (
                      <div
                        key={skill}
                        className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-white/25 hover:bg-white/[0.07]"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-orange-500/30 bg-orange-500/10 text-orange-400">
                          <Users className="h-4 w-4" />
                        </span>
                        <p className="text-sm font-semibold text-white">{skill}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
