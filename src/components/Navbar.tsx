import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ChevronDown, FileText, Menu, Moon, Sun, Users, X } from 'lucide-react';
import { PERSONAL_INFO, VIEWER_PROFILES } from '../data/portfolio';
import { ViewerProfileId } from '../types/portfolio';

interface NavbarProps {
  activeProfile: ViewerProfileId;
  onSelectProfile: (id: ViewerProfileId) => void;
  onOpenProfileScreen: () => void;
  onOpenResumeModal: () => void;
  onNavigateSection: (sectionId: string) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Originals' },
  { id: 'journey', label: 'Seasons' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Research & Credentials' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({
  activeProfile,
  onSelectProfile,
  onOpenProfileScreen,
  onOpenResumeModal,
  onNavigateSection,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, { stiffness: 280, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 24);
      if (currentY > 140 && currentY > lastY && !mobileOpen && !profileMenuOpen) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastY = currentY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen, profileMenuOpen]);

  const currentProfile =
    VIEWER_PROFILES.find((p) => p.id === activeProfile) ?? VIEWER_PROFILES[0];

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${hidden ? '-translate-y-full' : 'translate-y-0'
        } ${scrolled
          ? 'border-b border-white/10 bg-[#06070a]/85 backdrop-blur-xl'
          : 'bg-gradient-to-b from-[#06070a]/90 via-[#06070a]/55 to-transparent'
        }`}
    >
      {/* Sleek top reading progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progressScale }}
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-[#e50914] via-blue-400 to-orange-400"
      />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded bg-[#e50914] font-display text-xl text-white shadow-[0_0_16px_rgba(229,9,20,0.45)] transition group-hover:scale-105">
            P
          </span>
          <div>
            <span className="font-display block text-xl tracking-[0.14em] text-white">
              {PERSONAL_INFO.displayBrand}
            </span>
            <span className="block font-mono-code text-[9px] uppercase tracking-[0.26em] text-[#e50914]">
              SERIES
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleLinkClick(link.id)}
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-white/5 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          {/* Black / White Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to white theme' : 'Switch to black theme'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-slate-200 transition hover:border-white/30 hover:bg-white/10"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-slate-700" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          {/* Resume Quick Trigger */}
          <button
            type="button"
            onClick={onOpenResumeModal}
            className="hidden items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-blue-400/50 hover:bg-blue-500/15 hover:text-white sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5 text-blue-400" />
            <span>Resume</span>
          </button>

          {/* Profile Switcher */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setProfileMenuOpen((v) => !v)}
              aria-expanded={profileMenuOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:border-white/30 hover:bg-white/10"
            >
              <img
                src={PERSONAL_INFO.profileImageUrl}
                alt={PERSONAL_INFO.fullName}
                className="h-6 w-6 rounded bg-[#7f1d1d] object-cover object-top"
              />
              <span className="hidden sm:inline">{currentProfile.name}</span>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            </button>

            {profileMenuOpen && (
              <div
                role="menu"
                className="glass-panel absolute right-0 mt-2 w-60 rounded-xl p-2 shadow-2xl"
              >
                <p className="px-2.5 py-1 font-mono-code text-[10px] uppercase tracking-wider text-slate-400">
                  Switch Viewer Mode
                </p>
                {VIEWER_PROFILES.map((profile) => (
                  <button
                    key={profile.id}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      onSelectProfile(profile.id);
                      setProfileMenuOpen(false);
                    }}
                    className={`mt-1 flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition ${profile.id === activeProfile
                        ? 'bg-blue-500/20 text-white'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                  >
                    <div>
                      <div className="font-semibold">{profile.name}</div>
                      <div className="text-[11px] text-slate-400">{profile.tagline}</div>
                    </div>
                    {profile.id === activeProfile && (
                      <span className="rounded bg-blue-500/30 px-1.5 py-0.5 font-mono-code text-[10px] text-blue-200">
                        ACTIVE
                      </span>
                    )}
                  </button>
                ))}
                <div className="my-1.5 border-t border-white/10" />
                <button
                  type="button"
                  onClick={() => {
                    setProfileMenuOpen(false);
                    onOpenProfileScreen();
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs text-slate-300 transition hover:bg-white/5 hover:text-white"
                >
                  <Users className="h-3.5 w-3.5 text-orange-400" />
                  <span>Open Profile Screen</span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile Drawer Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex rounded-lg border border-white/15 bg-white/5 p-2 text-slate-200 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#080b12]/95 px-4 py-4 backdrop-blur-xl lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className="rounded-lg border border-white/5 bg-white/5 px-3 py-2 text-left text-xs font-medium text-slate-200 transition hover:bg-white/10"
              >
                {link.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenResumeModal();
            }}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white"
          >
            <FileText className="h-4 w-4" />
            <span>Preview &amp; Download Resume</span>
          </button>
        </div>
      )}
    </header>
  );
}
