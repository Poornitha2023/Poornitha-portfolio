import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Calendar,
  Download,
  ExternalLink,
  Eye,
  FileBadge2,
  FileText,
  MapPin,
  X,
} from 'lucide-react';
import { EDUCATION_LIST, EXPERIENCE_LIST } from '../data/portfolio';

type ActiveDocument =
  | {
      kind: 'image';
      title: string;
      subtitle: string;
      src: string;
      downloadName: string;
    }
  | {
      kind: 'pdf';
      title: string;
      subtitle: string;
      src: string;
      downloadName: string;
    };

export function EducationExperienceSection() {
  const [activeDoc, setActiveDoc] = useState<ActiveDocument | null>(null);

  return (
    <section id="experience" className="relative py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.25em] text-orange-400">
          <span className="h-[1px] w-8 bg-orange-400" />
          <span>CREDENTIALS &amp; RESEARCH</span>
        </div>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Education &amp; Research Experience
        </h2>

        {/* Academic Progression Corridor */}
        <div className="glass-panel mt-7 flex flex-col items-stretch justify-between gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:px-6">
          {[...EDUCATION_LIST].reverse().map((edu, idx, arr) => {
            const isActive = edu.id === 'aditya-university';
            return (
              <div key={edu.id} className="flex flex-1 items-center gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {isActive ? (
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                      </span>
                    ) : (
                      <span className="h-2 w-2 rounded-full bg-slate-500/70" />
                    )}
                    <p className="font-mono-code text-[10px] uppercase tracking-wider text-slate-400">
                      {edu.period}
                    </p>
                    {isActive && (
                      <span className="rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2 py-0.5 font-mono-code text-[9px] font-bold uppercase tracking-wider text-emerald-400">
                        Active • B.Tech CSE
                      </span>
                    )}
                  </div>
                  <p className="mt-1 truncate text-sm font-bold text-white">{edu.institution}</p>
                  <p className="font-mono-code text-[11px] text-orange-400">
                    {edu.scoreLabel}: {edu.scoreValue}
                  </p>
                </div>
                {idx < arr.length - 1 && (
                  <div className="hidden h-[1px] flex-1 border-t border-dashed border-white/25 sm:block" />
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: NIT Goa Research Internship Experience */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="mb-4 flex items-center gap-2.5">
              <Briefcase className="h-5 w-5 text-[#e50914]" />
              <h3 className="text-xl font-bold text-white">Research Internship Experience</h3>
            </div>

            <div className="space-y-5">
              {EXPERIENCE_LIST.map((exp) => (
                <article
                  key={exp.id}
                  className="glass-card relative overflow-hidden rounded-3xl border border-red-500/25 p-6 sm:p-7"
                >
                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-[#e50914]/40 bg-[#e50914]/15 px-3 py-1 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-red-300">
                        {exp.employmentType}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono-code text-xs text-slate-300">
                        <Calendar className="h-3.5 w-3.5 text-orange-400" />
                        {exp.period}
                      </span>
                    </div>

                    <h4 className="mt-4 text-xl font-bold text-white">{exp.organization}</h4>
                    <p className="mt-1 text-sm font-semibold text-blue-300">{exp.role}</p>

                    <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-400">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{exp.location}</span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {exp.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono-code text-[11px] text-slate-200"
                        >
                          {area}
                        </span>
                      ))}
                    </div>

                    <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {exp.bullets.slice(0, 2).map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {exp.paperTitle && (
                      <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-blue-500/25 bg-blue-500/10 p-3.5">
                        <FileText className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                        <div className="text-xs">
                          <span className="font-mono-code uppercase tracking-wider text-blue-300">
                            Authored Research Paper
                          </span>
                          <p className="mt-0.5 font-semibold text-white">
                            &ldquo;{exp.paperTitle}&rdquo;
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </motion.div>

          {/* Right: NIT Goa Internship Certificate & Recommendation Letter */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="mb-4 flex items-center gap-2.5">
              <Award className="h-5 w-5 text-blue-400" />
              <h3 className="text-xl font-bold text-white">
                Internship Certificate &amp; Recommendation
              </h3>
            </div>

            <div className="space-y-4">
              {/* 1. Internship Completion Certificate */}
              <article className="glass-card overflow-hidden rounded-2xl p-5 transition hover:border-blue-500/40">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveDoc({
                        kind: 'image',
                        title: 'NIT Goa Summer Internship Certificate',
                        subtitle: 'Ref: NITG/T&P/2026/OW/220 • 20 May 2026 – 18 June 2026',
                        src: '/documents/nit-goa-internship-certificate.jpg',
                        downloadName: 'NIT_Goa_Internship_Certificate_Poornitha.jpg',
                      })
                    }
                    className="group relative h-32 w-full shrink-0 overflow-hidden rounded-xl border border-white/15 bg-white sm:w-28"
                  >
                    <img
                      src="/documents/nit-goa-internship-certificate.jpg"
                      alt="NIT Goa Summer Internship Certificate"
                      className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                    />
                  </button>

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <span className="inline-block rounded-md border border-blue-500/30 bg-blue-500/15 px-2.5 py-0.5 font-mono-code text-[10px] font-semibold uppercase tracking-wider text-blue-300">
                        Verified Certificate
                      </span>
                      <h4 className="mt-2 text-base font-bold text-white">
                        NIT Goa Summer Internship Certificate
                      </h4>
                      <p className="mt-1 text-xs text-slate-300">
                        Issued by Training &amp; Placement Cell, NIT Goa • Guided by Dr. Venkatanareshbabu Kuppili (20/05/2026 – 18/06/2026).
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveDoc({
                            kind: 'image',
                            title: 'NIT Goa Summer Internship Certificate',
                            subtitle: 'Ref: NITG/T&P/2026/OW/220 • 20 May 2026 – 18 June 2026',
                            src: '/documents/nit-goa-internship-certificate.jpg',
                            downloadName: 'NIT_Goa_Internship_Certificate_Poornitha.jpg',
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-500"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>View Certificate</span>
                      </button>

                      <a
                        href="/documents/nit-goa-internship-certificate.jpg"
                        download="NIT_Goa_Internship_Certificate_Poornitha.jpg"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
                      >
                        <Download className="h-3.5 w-3.5 text-orange-400" />
                        <span>Download</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>

              {/* 2. Letter of Recommendation */}
              <article className="glass-card overflow-hidden rounded-2xl p-5 transition hover:border-orange-500/40">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveDoc({
                        kind: 'pdf',
                        title: 'Letter of Recommendation — NIT Goa',
                        subtitle: 'Dr. Venkatanareshbabu Kuppili, Assistant Professor • 20 Feb 2026',
                        src: '/documents/nit-goa-recommendation-letter.pdf',
                        downloadName: 'NIT_Goa_Recommendation_Letter_Poornitha.pdf',
                      })
                    }
                    className="group flex h-32 w-full shrink-0 flex-col items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] p-3 text-center transition hover:border-orange-400/50 sm:w-28"
                  >
                    <FileBadge2 className="h-9 w-9 text-orange-400 transition group-hover:scale-110" />
                    <span className="mt-2 font-mono-code text-[10px] font-semibold uppercase text-slate-300">
                      PDF LOR
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <span className="inline-block rounded-md border border-orange-500/30 bg-orange-500/15 px-2.5 py-0.5 font-mono-code text-[10px] font-semibold uppercase tracking-wider text-orange-300">
                        Letter of Recommendation
                      </span>
                      <h4 className="mt-2 text-base font-bold text-white">
                        Faculty Recommendation Letter (NIT Goa)
                      </h4>
                      <p className="mt-1 text-xs text-slate-300">
                        Dr. Venkatanareshbabu Kuppili, Assistant Professor, NIT Goa — endorsing ML &amp; Deep Learning research capabilities.
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveDoc({
                            kind: 'pdf',
                            title: 'Letter of Recommendation — NIT Goa',
                            subtitle:
                              'Dr. Venkatanareshbabu Kuppili, Assistant Professor • 20 Feb 2026',
                            src: '/documents/nit-goa-recommendation-letter.pdf',
                            downloadName: 'NIT_Goa_Recommendation_Letter_Poornitha.pdf',
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-500"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Preview Letter</span>
                      </button>

                      <a
                        href="/documents/nit-goa-recommendation-letter.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
                      >
                        <ExternalLink className="h-3.5 w-3.5 text-blue-400" />
                        <span>Open PDF</span>
                      </a>

                      <a
                        href="/documents/nit-goa-recommendation-letter.pdf"
                        download="NIT_Goa_Recommendation_Letter_Poornitha.pdf"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
                      >
                        <Download className="h-3.5 w-3.5 text-orange-400" />
                        <span>Download</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Document Preview Lightbox Modal */}
      <AnimatePresence>
        {activeDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            onClick={() => setActiveDoc(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative flex h-[86vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-6 py-4">
                <div>
                  <h3 className="text-base font-bold text-white sm:text-lg">{activeDoc.title}</h3>
                  <p className="font-mono-code text-[11px] text-slate-400">
                    {activeDoc.subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={activeDoc.src}
                    download={activeDoc.downloadName}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-bold text-slate-950 transition hover:bg-blue-50"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveDoc(null)}
                    aria-label="Close document preview"
                    className="rounded-lg border border-white/15 bg-white/5 p-2 text-slate-300 transition hover:bg-white/15 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto bg-[#0b0e14] p-4">
                {activeDoc.kind === 'image' ? (
                  <img
                    src={activeDoc.src}
                    alt={activeDoc.title}
                    className="mx-auto max-h-full rounded-xl object-contain shadow-xl"
                  />
                ) : (
                  <iframe
                    src={`${activeDoc.src}#toolbar=1&navpanes=0`}
                    title={activeDoc.title}
                    className="h-full w-full rounded-xl border border-white/10 bg-white"
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
