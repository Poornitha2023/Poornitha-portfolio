import { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  Github,
  LayoutGrid,
  Rows3,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { ProjectCategory, ProjectItem } from '../types/portfolio';
import { ProjectArtwork } from './ProjectArtwork';
import { ProjectModal } from './ProjectModal';

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'AI / ML', 'Systems & IoT'];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'carousel' | 'grid'>('carousel');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const delta = direction === 'left' ? -380 : 380;
    carouselRef.current.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <section id="projects" className="relative py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Controls */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-2.5 font-mono-code text-xs uppercase tracking-[0.25em] text-[#e50914]">
              <span className="h-2 w-2 rounded-full bg-[#e50914]" />
              <span>STREAMING ORIGINALS</span>
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              My Original Projects
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] p-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    selectedCategory === cat
                      ? 'bg-blue-600 text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Carousel vs Grid Toggle */}
            <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-1">
              <button
                type="button"
                onClick={() => setViewMode('carousel')}
                aria-label="Carousel view"
                className={`rounded-lg p-1.5 transition ${
                  viewMode === 'carousel'
                    ? 'bg-white/15 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Rows3 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`rounded-lg p-1.5 transition ${
                  viewMode === 'grid'
                    ? 'bg-white/15 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
            </div>

            {viewMode === 'carousel' && (
              <div className="hidden items-center gap-1.5 sm:flex">
                <button
                  type="button"
                  onClick={() => scrollCarousel('left')}
                  aria-label="Scroll projects left"
                  className="rounded-xl border border-white/15 bg-white/5 p-2 text-slate-300 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel('right')}
                  aria-label="Scroll projects right"
                  className="rounded-xl border border-white/15 bg-white/5 p-2 text-slate-300 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Cards Container */}
        <div
          ref={carouselRef}
          className={
            viewMode === 'carousel'
              ? 'no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4'
              : 'mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'
          }
        >
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className={`group glass-card flex flex-col overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1.5 hover:border-blue-500/40 hover:shadow-[0_18px_45px_rgba(0,0,0,0.55)] ${
                viewMode === 'carousel'
                  ? 'w-[86vw] shrink-0 snap-start sm:w-[360px] lg:w-[380px]'
                  : 'w-full'
              }`}
            >
              {/* Thumbnail */}
              <div className="relative h-48 w-full overflow-hidden">
                <ProjectArtwork
                  theme={project.artworkTheme}
                  title={project.title}
                  thumbnailUrl={project.thumbnailUrl}
                />
                <span className="absolute bottom-3 left-3.5 z-20 rounded-md border border-white/10 bg-black/70 px-2 py-0.5 font-mono-code text-[10px] text-slate-300 backdrop-blur-md">
                  {project.date}
                </span>
                <span className="absolute bottom-3 right-3.5 z-20 rounded-md border border-blue-400/30 bg-blue-500/15 px-2 py-0.5 font-mono-code text-[10px] text-blue-200 backdrop-blur-md">
                  {project.category}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-5">
                <p className="font-mono-code text-[10px] uppercase tracking-wider text-orange-400">
                  {project.seriesTag}
                </p>

                <h3 className="mt-1.5 text-lg font-bold leading-snug text-white transition group-hover:text-blue-200">
                  {project.title}
                </h3>

                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-300">
                  {project.tagline}
                </p>

                {/* Tech Stack Chips */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono-code text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono-code text-[11px] text-slate-400">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>

                {/* Buttons */}
                <div className="mt-auto flex items-center gap-2.5 pt-5">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                      <ExternalLink className="h-3 w-3 text-slate-400" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-500"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>View Details</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Top Picks Row (Netflix Top-10 Numbered Cards matching video 00:18) */}
        <div className="mt-14 border-t border-white/10 pt-10">
          <div className="mb-6">
            <p className="font-mono-code text-[11px] uppercase tracking-[0.25em] text-[#e50914]">
              TOP 5 IN THE PORTFOLIO
            </p>
            <h3 className="mt-1 font-display text-3xl tracking-[0.06em] text-white sm:text-4xl">
              POORNITHA&apos;S TOP PICKS
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PROJECTS.slice(0, 5).map((project, rank) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveProject(project)}
                className="group glass-card relative flex items-end gap-2 overflow-hidden rounded-2xl p-4 text-left transition duration-300 hover:-translate-y-1 hover:border-white/25"
              >
                <span
                  aria-hidden="true"
                  className="top-pick-rank font-display select-none text-7xl leading-[0.8] text-transparent transition group-hover:scale-105"
                  style={{ WebkitTextStroke: '2px rgba(255,255,255,0.4)' }}
                >
                  {rank + 1}
                </span>
                <div className="min-w-0 flex-1 pb-0.5">
                  <span className="font-mono-code text-[10px] uppercase tracking-wider text-orange-400">
                    {project.category}
                  </span>
                  <p className="mt-0.5 truncate text-sm font-bold text-white group-hover:text-blue-200">
                    {project.shortTitle}
                  </p>
                  <p className="mt-0.5 truncate font-mono-code text-[10px] text-slate-400">
                    {project.technologies.slice(0, 2).join(' • ')}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
