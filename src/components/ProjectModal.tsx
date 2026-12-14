import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl shadow-2xl"
          >
            {/* Header Visual */}
            <div className="relative h-52 w-full sm:h-64">
              <ProjectArtwork
                theme={project.artworkTheme}
                title={project.title}
                thumbnailUrl={project.thumbnailUrl}
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-30 rounded-full border border-white/20 bg-black/70 p-2 text-slate-200 backdrop-blur-md transition hover:bg-white hover:text-slate-950"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-md bg-[#e50914]/20 px-2.5 py-1 font-mono-code text-[11px] font-semibold text-red-300">
                  {project.seriesTag}
                </span>
                <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono-code text-[11px] text-slate-300">
                  <Calendar className="h-3 w-3 text-blue-400" />
                  {project.date}
                </span>
                <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono-code text-[11px] text-orange-300">
                  {project.category}
                </span>
              </div>

              <h3 id="project-modal-title" className="mt-4 text-2xl font-bold text-white sm:text-3xl">
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {project.description}
              </p>

              {/* Key Highlights */}
              <div className="mt-6">
                <h4 className="font-mono-code text-xs uppercase tracking-wider text-slate-400">
                  Key Implementation Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mt-6">
                <h4 className="font-mono-code text-xs uppercase tracking-wider text-slate-400">
                  Technologies Used
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-blue-500/25 bg-blue-500/10 px-3 py-1 font-mono-code text-xs text-blue-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-blue-50"
                  >
                    <Github className="h-4 w-4" />
                    <span>View on GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="text-xs text-slate-400">
                    Repository link can be added in src/data/portfolio.ts
                  </span>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
