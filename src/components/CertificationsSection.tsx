import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  ExternalLink,
  Trophy,
  X,
} from 'lucide-react';
import { CERTIFICATIONS, CODING_PROFILES } from '../data/portfolio';
import { CertificationItem } from '../types/portfolio';

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  const verifiedCerts = CERTIFICATIONS.filter((c) => c.status === 'Verified Completed');

  const profileAccent = {
    orange: 'border-orange-500/30 bg-orange-500/10 text-orange-300',
    blue: 'border-blue-500/30 bg-blue-500/10 text-blue-300',
    red: 'border-red-500/30 bg-red-500/10 text-red-300',
  };

  return (
    <section id="certifications" className="relative py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.25em] text-blue-400">
          <Trophy className="h-4 w-4 text-orange-400" />
          <span>AWARDS, PROFILES &amp; CREDENTIALS</span>
        </div>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Certifications &amp; Coding Achievements
        </h2>

        {/* Competitive Coding Profiles */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CODING_PROFILES.map((cp, idx) => (
            <motion.a
              key={cp.platform}
              href={cp.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group glass-card flex flex-col justify-between rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-white/25"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-block rounded-lg border px-2.5 py-1 font-mono-code text-xs font-semibold ${profileAccent[cp.accent]}`}
                  >
                    {cp.platform}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-500 transition group-hover:text-white" />
                </div>
                <h3 className="mt-3 text-base font-bold text-white">{cp.headline}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{cp.details}</p>
              </div>
              <span className="mt-4 font-mono-code text-[11px] font-semibold text-blue-400 transition group-hover:text-blue-300">
                Open Profile →
              </span>
            </motion.a>
          ))}
        </div>

        {/* Verified Completed Certifications */}
        <div className="mt-12">
          <div className="mb-4 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-blue-400" />
            <h3 className="text-xl font-bold text-white">Verified Completed Certifications</h3>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {verifiedCerts.map((cert) => (
              <article
                key={cert.id}
                className="glass-card flex flex-col justify-between rounded-2xl p-5 transition hover:border-blue-500/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-md border border-blue-500/30 bg-blue-500/15 px-2.5 py-0.5 font-mono-code text-[10px] font-semibold text-blue-300">
                      <CheckCircle2 className="h-3 w-3" />
                      VERIFIED
                    </span>
                    <span className="font-mono-code text-[11px] text-slate-400">{cert.issuer}</span>
                  </div>

                  <h4 className="mt-3 text-base font-bold text-white">{cert.title}</h4>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/10 pt-3.5">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 transition hover:text-blue-300"
                  >
                    <Award className="h-3.5 w-3.5" />
                    <span>{cert.imageUrl ? 'View Certificate' : 'Credential Details'}</span>
                  </button>

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-white"
                    >
                      <span>Verify</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Certificate Image / Credential Slot Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-lg rounded-3xl p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="absolute right-4 top-4 rounded-full border border-white/15 bg-white/5 p-1.5 text-slate-300 hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 text-blue-400">
                <Award className="h-5 w-5" />
                <span className="font-mono-code text-xs uppercase tracking-wider">
                  {selectedCert.issuer}
                </span>
              </div>

              <h3 className="mt-2 text-xl font-bold text-white">{selectedCert.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{selectedCert.description}</p>

              <div className="mt-5 flex min-h-44 flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#070a12] p-6 text-center">
                {selectedCert.imageUrl ? (
                  <img
                    src={selectedCert.imageUrl}
                    alt={`${selectedCert.title} certificate`}
                    className="max-h-72 rounded-lg object-contain"
                  />
                ) : (
                  <>
                    <CheckCircle2 className="h-10 w-10 text-blue-400" />
                    <p className="mt-3 text-sm font-semibold text-white">
                      Verified Credential — {selectedCert.issuer}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Completed and listed in Yanamala Poornitha&apos;s verified curriculum vitae.
                    </p>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
