import { FormEvent, useState } from 'react';
import {
  BarChart3,
  Check,
  Code2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

interface ContactSectionProps {
  onNotify: (text: string, tone?: 'info' | 'success') => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection({ onNotify }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) {
      next.subject = 'Please add a short subject.';
    }
    if (message.trim().length < 10) {
      next.message = 'Message should be at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitted(true);
    onNotify(
      `Message prepared for ${PERSONAL_INFO.email}. Opening your email client or copy details below.`,
      'success'
    );

    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      `[Portfolio] ${subject.trim()}`
    )}&body=${encodeURIComponent(
      `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`
    )}`;
    window.location.href = mailtoUrl;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      onNotify(`Copied ${PERSONAL_INFO.email} to clipboard.`, 'success');
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      onNotify(`Email: ${PERSONAL_INFO.email}`, 'info');
    }
  };

  const handleLinkedIn = () => {
    if (PERSONAL_INFO.linkedinUrl.trim()) {
      window.open(PERSONAL_INFO.linkedinUrl, '_blank', 'noopener,noreferrer');
    } else {
      onNotify(
        'LinkedIn profile link coming soon — connect directly via Email or GitHub!',
        'info'
      );
    }
  };

  return (
    <section id="contact" className="relative py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.25em] text-orange-400">
          <Mail className="h-4 w-4" />
          <span>NEXT EPISODE • GET IN TOUCH</span>
        </div>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Contact &amp; Connect
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Info & Direct Links */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="glass-card space-y-4 rounded-3xl p-6">
              <h3 className="text-lg font-bold text-white">Direct Channels</h3>

              {/* Email */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-blue-400">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono-code text-[10px] uppercase text-slate-400">Email</p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="block truncate text-sm font-semibold text-white hover:text-blue-300"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:bg-white/15 hover:text-white"
                >
                  {copiedEmail ? (
                    <Check className="h-4 w-4 text-blue-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <a
                href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-white/25"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-500/15 text-orange-400">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono-code text-[10px] uppercase text-slate-400">Phone</p>
                  <p className="text-sm font-semibold text-white">{PERSONAL_INFO.phone}</p>
                </div>
              </a>

              {/* Social Profiles */}
              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs font-semibold text-white transition hover:border-blue-400/50"
                >
                  <span className="inline-flex items-center gap-2">
                    <Github className="h-4 w-4 text-blue-400" />
                    GitHub
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </a>

                <button
                  type="button"
                  onClick={handleLinkedIn}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs font-semibold text-white transition hover:border-orange-400/50"
                >
                  <span className="inline-flex items-center gap-2">
                    <Linkedin className="h-4 w-4 text-orange-400" />
                    LinkedIn
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </button>

                <a
                  href={PERSONAL_INFO.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs font-semibold text-white transition hover:border-orange-400/50"
                >
                  <span className="inline-flex items-center gap-2">
                    <Code2 className="h-4 w-4 text-orange-400" />
                    LeetCode
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </a>

                <a
                  href={PERSONAL_INFO.codolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs font-semibold text-white transition hover:border-blue-400/50"
                >
                  <span className="inline-flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-blue-400" />
                    Total Performance
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Validated Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="text-lg font-bold text-white">Send a Message</h3>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-300">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Recruiter or Engineer Name"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080c15] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-300">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080c15] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="contact-subject" className="block text-xs font-semibold text-slate-300">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Software Engineer Intern Opportunity / Project Discussion"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080c15] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
              />
              {errors.subject && (
                <p className="mt-1 text-xs text-red-400">{errors.subject}</p>
              )}
            </div>

            <div className="mt-4">
              <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-300">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share role details, collaboration ideas, or feedback..."
                className="mt-1.5 w-full resize-none rounded-xl border border-white/15 bg-[#080c15] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-red-400">{errors.message}</p>
              )}
            </div>

            {submitted && (
              <div className="mt-4 rounded-xl border border-blue-500/30 bg-blue-500/10 p-3 text-xs text-blue-200">
                Thank you, {name}! Your email draft to{' '}
                <span className="font-semibold">{PERSONAL_INFO.email}</span> is ready.
              </div>
            )}

            <div className="mt-6 flex items-center justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
