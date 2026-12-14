import { Download, ExternalLink, Eye, FileCheck2 } from 'lucide-react';
import { EDUCATION_LIST, PERSONAL_INFO } from '../data/portfolio';

interface ResumeSectionProps {
  onOpenResumeModal: () => void;
}

export function ResumeSection({ onOpenResumeModal }: ResumeSectionProps) {
  return (
    <section id="resume" className="relative py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel flex flex-col justify-between gap-8 rounded-3xl p-6 sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.25em] text-blue-400">
              <FileCheck2 className="h-4 w-4" />
              <span>CURRICULUM VITAE</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Resume Preview &amp; Download
            </h2>
            <div className="mt-4 flex flex-wrap gap-3">
              <span className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono-code text-xs text-slate-200">
                CGPA {EDUCATION_LIST[0].scoreValue}
              </span>
              <span className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono-code text-xs text-slate-200">
                Solved 1100+ Problems
              </span>
              <span className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono-code text-xs text-orange-300">
                NIT Goa Intern
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PERSONAL_INFO.resumePdfPath}
              download={PERSONAL_INFO.resumeDownloadName}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950 shadow-lg transition hover:bg-blue-50"
            >
              <Download className="h-4 w-4" />
              <span>Download PDF</span>
            </a>

            <a
              href={PERSONAL_INFO.resumePdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs font-semibold text-white transition hover:border-orange-400/50 hover:bg-white/10"
            >
              <ExternalLink className="h-4 w-4 text-orange-400" />
              <span>Open Tab</span>
            </a>

            <button
              type="button"
              onClick={onOpenResumeModal}
              className="inline-flex items-center gap-2 rounded-xl border border-blue-500/35 bg-blue-600/20 px-4 py-3 text-xs font-semibold text-white transition hover:bg-blue-600/35"
            >
              <Eye className="h-4 w-4 text-blue-300" />
              <span>Inline Preview</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
