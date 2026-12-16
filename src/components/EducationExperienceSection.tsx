import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  FileBadge2,
  FileText,
  GraduationCap,
  MapPin,
  Navigation,
  ShieldCheck,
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

interface EducationExperienceSectionProps {
  theme?: 'dark' | 'light';
}

export function EducationExperienceSection({ theme = 'dark' }: EducationExperienceSectionProps) {
  const [activeDoc, setActiveDoc] = useState<ActiveDocument | null>(null);
  const [selectedEduId, setSelectedEduId] = useState<string | null>(null);

  const chronologicalEdu = [...EDUCATION_LIST].reverse();
  const selectedIndex = chronologicalEdu.findIndex((item) => item.id === selectedEduId);
  const selectedEdu = selectedIndex >= 0 ? chronologicalEdu[selectedIndex] : null;
  const nextEdu =
    selectedIndex >= 0
      ? chronologicalEdu[(selectedIndex + 1) % chronologicalEdu.length]
      : null;

  useEffect(() => {
    if (!selectedEdu && !activeDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedEduId(null);
        setActiveDoc(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedEdu, activeDoc]);

  const isLight = theme === 'light';

  return (
    <section id="experience" className="relative py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Academic Roadmap Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.25em] text-orange-400">
              <span className="h-[1px] w-8 bg-orange-400" />
              <span>ACADEMIC ROADMAP</span>
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Education Progression Map
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono-code text-[11px] text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            <span>Interactive Map • Click pins to view academic info</span>
          </div>
        </div>

        {/* Interactive Progression Map Container */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="glass-panel relative mt-7 overflow-hidden rounded-3xl p-5 sm:p-7"
        >
          {/* Subtle Architectural Map Dot-Grid Backdrop */}
          <div
            aria-hidden="true"
            style={{
              backgroundImage: isLight
                ? 'radial-gradient(rgba(37, 99, 235, 0.16) 1px, transparent 1px)'
                : 'radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px)',
              backgroundSize: '22px 22px',
            }}
            className="pointer-events-none absolute inset-0 opacity-45"
          />

          {/* Corridor Meta Strip */}
          <div
            className={`relative z-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3 ${
              isLight
                ? 'border-slate-200 bg-slate-50/90'
                : 'border-white/10 bg-[#080c15]/80'
            }`}
          >
            <div className="flex flex-wrap items-center gap-2 font-mono-code text-xs text-slate-200">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-orange-400" />
              <span>
                NH-16 Academic Corridor: Nellore (School &amp; Inter) &rarr; Surampalem (B.Tech CSE)
              </span>
              <span className="rounded border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-slate-400">
                ~460 km
              </span>
            </div>
            <span className="font-mono-code text-[11px] text-slate-400">
              Click any waypoint pin to open academic record
            </span>
          </div>

          {/* Interactive Waypoint Pins & Connecting Route */}
          <div className="relative z-10 mt-7 flex flex-col items-stretch gap-4 lg:flex-row lg:items-center lg:gap-0">
            {chronologicalEdu.map((edu, idx) => {
              const isCurrent = edu.id === 'aditya-university';
              const isSelected = selectedEduId === edu.id;

              return (
                <div key={edu.id} className="flex flex-1 flex-col lg:flex-row lg:items-center">
                  {/* Clickable Waypoint Pin Card */}
                  <button
                    type="button"
                    onClick={() => setSelectedEduId(edu.id)}
                    className={`group glass-card relative flex w-full flex-1 flex-col justify-between rounded-2xl border p-4 text-left transition duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                      isSelected
                        ? 'border-blue-400/70 shadow-[0_0_28px_rgba(59,130,246,0.25)]'
                        : isCurrent
                        ? 'border-emerald-500/35 hover:border-emerald-400/70 hover:shadow-[0_14px_34px_rgba(16,185,129,0.16)]'
                        : 'border-white/12 hover:border-blue-400/55 hover:shadow-[0_14px_34px_rgba(37,99,235,0.16)]'
                    }`}
                  >
                    {/* Top Coordinate & Status Row */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 font-mono-code text-[10px] text-slate-400">
                        {isCurrent ? (
                          <span className="relative flex h-2.5 w-2.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                          </span>
                        ) : (
                          <MapPin className="h-3 w-3 text-orange-400" />
                        )}
                        <span>{edu.coordinates ?? edu.location}</span>
                      </div>

                      {isCurrent ? (
                        <span className="rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2 py-0.5 font-mono-code text-[9px] font-bold uppercase tracking-wider text-emerald-400">
                          CURRENT
                        </span>
                      ) : (
                        <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 font-mono-code text-[9px] uppercase tracking-wider text-slate-400">
                          PIN 0{idx + 1}
                        </span>
                      )}
                    </div>

                    {/* Institution & Score Box */}
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition group-hover:scale-105 ${
                            isCurrent
                              ? 'border-emerald-500/35 bg-emerald-500/15 text-emerald-400'
                              : 'border-blue-500/30 bg-blue-500/15 text-blue-400'
                          }`}
                        >
                          {isCurrent ? (
                            <GraduationCap className="h-5 w-5" />
                          ) : (
                            <BookOpen className="h-4 w-4" />
                          )}
                        </span>

                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-bold text-white transition group-hover:text-blue-300 sm:text-base">
                            {edu.institution}
                          </h3>
                          <p className="truncate font-mono-code text-[11px] text-slate-400">
                            {edu.location.split(',')[0]} &bull; {edu.period}
                          </p>
                          <p className="mt-0.5 truncate text-[11px] font-medium text-slate-300">
                            {edu.degree}
                          </p>
                        </div>
                      </div>

                      {/* Score Badge + Click Prompt */}
                      <div className="shrink-0 text-right">
                        <div className="rounded-xl border border-white/15 bg-white/[0.04] px-2.5 py-1.5 text-center">
                          <p className="font-mono-code text-xs font-bold text-orange-400 sm:text-sm">
                            {edu.scoreLabel === 'CGPA'
                              ? `${edu.scoreValue.split('/')[0].trim()} CGPA`
                              : edu.scoreValue}
                          </p>
                        </div>
                        <span className="mt-1.5 inline-flex items-center gap-1 font-mono-code text-[9px] uppercase tracking-wider text-slate-400 transition group-hover:text-blue-400">
                          <span>CLICK TO OPEN</span>
                          <ArrowRight className="h-2.5 w-2.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </button>

                  {/* Connector Route Track between Pins */}
                  {idx < chronologicalEdu.length - 1 && (
                    <div className="flex items-center justify-center py-1 lg:w-28 lg:shrink-0 lg:px-2 lg:py-0">
                      <div className="flex w-full flex-col items-center gap-1">
                        <div className="flex w-full items-center gap-1">
                          <span className="hidden h-[1px] flex-1 border-t border-dashed border-white/25 lg:block" />
                          <span
                            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono-code text-[9px] ${
                              isLight
                                ? 'border-slate-200 bg-white text-slate-600'
                                : 'border-white/10 bg-[#080c15]/90 text-slate-400'
                            }`}
                          >
                            <Navigation className="h-2.5 w-2.5 rotate-90 text-blue-400" />
                            <span>{idx === 0 ? 'SSC → Inter' : 'NH-16'}</span>
                          </span>
                          <span className="hidden h-[1px] flex-1 border-t border-dashed border-white/25 lg:block" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Research Internship & Verified Documents */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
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

      {/* Academic Record Milestone Dossier Modal */}
      <AnimatePresence>
        {selectedEdu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="academic-milestone-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setSelectedEduId(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className={`relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border shadow-2xl backdrop-blur-2xl ${
                isLight
                  ? 'border-indigo-200 bg-white/95 text-slate-900'
                  : 'border-white/15 bg-[#090d16]/95 text-slate-100'
              }`}
            >
              {/* Modal Top Header */}
              <div
                className={`flex items-start justify-between gap-4 border-b px-6 py-5 sm:px-7 ${
                  isLight ? 'border-slate-200' : 'border-white/10'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono-code text-[11px] uppercase tracking-[0.2em]">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        selectedEdu.id === 'aditya-university'
                          ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]'
                          : 'bg-blue-400'
                      }`}
                    />
                    <span className={isLight ? 'text-slate-600' : 'text-slate-400'}>
                      ACADEMIC RECORD // MILESTONE 0{selectedIndex + 1} &bull;{' '}
                      {selectedEdu.id === 'aditya-university' ? 'IN PROGRESS' : 'VERIFIED'}
                    </span>
                  </div>
                  <h3
                    id="academic-milestone-title"
                    className={`mt-2 text-2xl font-bold tracking-tight sm:text-3xl ${
                      isLight ? 'text-slate-950' : 'text-white'
                    }`}
                  >
                    {selectedEdu.milestoneTitle ?? selectedEdu.degree}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedEduId(null)}
                  aria-label="Close academic record"
                  className={`rounded-xl border p-2 transition ${
                    isLight
                      ? 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                      : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Modal Body: 2-Column Dossier */}
              <div className="grid grid-cols-1 gap-5 p-6 sm:p-7 md:grid-cols-12">
                {/* Left Column: Institution & Score */}
                <div className="space-y-4 md:col-span-5">
                  <div
                    className={`rounded-2xl border p-4 ${
                      isLight
                        ? 'border-slate-200 bg-slate-50/90'
                        : 'border-white/10 bg-white/[0.03]'
                    }`}
                  >
                    <p
                      className={`font-mono-code text-[10px] uppercase tracking-[0.2em] ${
                        isLight ? 'text-slate-500' : 'text-slate-400'
                      }`}
                    >
                      INSTITUTION &amp; LOCATION
                    </p>

                    <div className="mt-3 space-y-2.5">
                      <div className="flex items-start gap-2.5">
                        <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                        <p
                          className={`text-base font-bold ${
                            isLight ? 'text-slate-950' : 'text-white'
                          }`}
                        >
                          {selectedEdu.institution}
                        </p>
                      </div>
                      <div
                        className={`flex items-center gap-2.5 text-xs ${
                          isLight ? 'text-slate-600' : 'text-slate-300'
                        }`}
                      >
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-orange-400" />
                        <span>{selectedEdu.location}</span>
                      </div>
                      <div
                        className={`flex items-center gap-2.5 text-xs ${
                          isLight ? 'text-slate-600' : 'text-slate-300'
                        }`}
                      >
                        <Calendar className="h-3.5 w-3.5 shrink-0 text-blue-400" />
                        <span>{selectedEdu.period}</span>
                      </div>
                      {selectedEdu.stream && (
                        <div
                          className={`flex items-center gap-2.5 text-xs ${
                            isLight ? 'text-slate-700' : 'text-slate-300'
                          }`}
                        >
                          <BookOpen className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                          <span>{selectedEdu.stream}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Final Aggregate / Current CGPA Card */}
                  <div
                    className={`flex items-center justify-between gap-3 rounded-2xl border p-4 ${
                      isLight
                        ? 'border-slate-200 bg-slate-50/90'
                        : 'border-white/10 bg-white/[0.03]'
                    }`}
                  >
                    <div>
                      <p
                        className={`font-mono-code text-[10px] uppercase tracking-[0.2em] ${
                          isLight ? 'text-slate-500' : 'text-slate-400'
                        }`}
                      >
                        {selectedEdu.scoreLabel === 'CGPA' ? 'CURRENT CGPA' : 'FINAL AGGREGATE'}
                      </p>
                      <p
                        className={`mt-1.5 font-display text-4xl tracking-wide ${
                          isLight ? 'text-slate-950' : 'text-white'
                        }`}
                      >
                        {selectedEdu.scoreValue}
                      </p>
                      <p
                        className={`mt-0.5 text-xs ${
                          isLight ? 'text-slate-600' : 'text-slate-400'
                        }`}
                      >
                        {selectedEdu.status ?? 'Completed'}
                      </p>
                    </div>

                    <div
                      className={`flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl border ${
                        isLight
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                          : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                      }`}
                    >
                      <ShieldCheck className="h-5 w-5" />
                      <span className="mt-1 font-mono-code text-[9px] font-bold uppercase tracking-wider">
                        VERIFIED
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Column: Coursework & Accomplishments */}
                <div className="space-y-5 md:col-span-7">
                  {selectedEdu.coursework && selectedEdu.coursework.length > 0 && (
                    <div>
                      <p
                        className={`font-mono-code text-[10px] uppercase tracking-[0.2em] ${
                          isLight ? 'text-slate-500' : 'text-slate-400'
                        }`}
                      >
                        CORE COURSEWORK &amp; FOCUS AREAS
                      </p>
                      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {selectedEdu.coursework.map((course) => (
                          <div
                            key={course}
                            className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium ${
                              isLight
                                ? 'border-slate-200 bg-slate-50 text-slate-800'
                                : 'border-white/10 bg-white/[0.03] text-slate-200'
                            }`}
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-blue-400" />
                            <span>{course}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedEdu.accomplishments && selectedEdu.accomplishments.length > 0 && (
                    <div>
                      <p
                        className={`font-mono-code text-[10px] uppercase tracking-[0.2em] ${
                          isLight ? 'text-slate-500' : 'text-slate-400'
                        }`}
                      >
                        ACADEMIC ACCOMPLISHMENTS
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {selectedEdu.accomplishments.map((item, idx) => (
                          <li
                            key={idx}
                            className={`flex items-start gap-2.5 text-xs leading-relaxed sm:text-sm ${
                              isLight ? 'text-slate-700' : 'text-slate-300'
                            }`}
                          >
                            <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-orange-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* Modal Footer: Document ID & Milestone Switcher */}
              <div
                className={`flex flex-wrap items-center justify-between gap-3 border-t px-6 py-4 sm:px-7 ${
                  isLight ? 'border-slate-200 bg-slate-50/70' : 'border-white/10 bg-white/[0.02]'
                }`}
              >
                <span
                  className={`font-mono-code text-xs ${
                    isLight ? 'text-slate-500' : 'text-slate-400'
                  }`}
                >
                  Document ID: {selectedEdu.documentId ?? `YP-ACAD-0${selectedIndex + 1}`}
                </span>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1">
                    {chronologicalEdu.map((item, i) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedEduId(item.id)}
                        className={`rounded-lg px-2.5 py-1 font-mono-code text-[11px] font-semibold transition ${
                          item.id === selectedEdu.id
                            ? 'bg-blue-600 text-white'
                            : isLight
                            ? 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
                            : 'border border-white/10 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        0{i + 1}
                      </button>
                    ))}
                  </div>

                  {nextEdu && (
                    <button
                      type="button"
                      onClick={() => setSelectedEduId(nextEdu.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                        isLight
                          ? 'border-slate-200 bg-white text-slate-800 hover:bg-slate-100'
                          : 'border-white/15 bg-white/5 text-white hover:bg-white/10'
                      }`}
                    >
                      <span>Switch to {nextEdu.degree}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-orange-400" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
