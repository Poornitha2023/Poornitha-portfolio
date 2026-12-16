import { ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import { VIEWER_PROFILES } from './data/portfolio';
import { AppStage, SectionKey, ViewerProfileId } from './types/portfolio';
import { OpeningSequence } from './components/OpeningSequence';
import { ProfileSelector } from './components/ProfileSelector';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { JourneySection } from './components/JourneySection';
import { SkillsSection } from './components/SkillsSection';
import { EducationExperienceSection } from './components/EducationExperienceSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ResumeSection } from './components/ResumeSection';
import { ContactSection } from './components/ContactSection';
import { ResumeModal } from './components/ResumeModal';
import { Footer } from './components/Footer';
import { Toast, ToastMessage } from './components/Toast';
import { GlowingCursor } from './components/GlowingCursor';
import { ConstellationWatermark } from './components/ConstellationWatermark';
import { PortfolioAgent } from './components/PortfolioAgent';

export function App() {
  const [stage, setStage] = useState<AppStage>('opening');
  const [activeProfile, setActiveProfile] = useState<ViewerProfileId>('recruiter');
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [agentOpen, setAgentOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = window.localStorage.getItem('portfolio-theme');
    return saved === 'light' ? 'light' : 'dark';
  });
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const showToast = useCallback((text: string, tone: 'info' | 'success' = 'info') => {
    setToast({ id: Date.now(), text, tone });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Initialize Lenis smooth scrolling on main home view
  useEffect(() => {
    if (stage !== 'home') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [stage]);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -72 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const currentProfile = useMemo(
    () => VIEWER_PROFILES.find((p) => p.id === activeProfile) ?? VIEWER_PROFILES[0],
    [activeProfile]
  );

  const handleSelectProfile = (profileId: ViewerProfileId) => {
    setActiveProfile(profileId);
    setStage('home');
    window.scrollTo({ top: 0 });
    const chosen = VIEWER_PROFILES.find((p) => p.id === profileId);
    if (chosen) {
      showToast(`Viewing mode: ${chosen.name} — ${chosen.tagline}`, 'info');
    }
  };

  const sectionComponents: Record<SectionKey, ReactNode> = {
    about: <AboutSection key="about" theme={theme} />,
    projects: <ProjectsSection key="projects" />,
    journey: <JourneySection key="journey" />,
    skills: <SkillsSection key="skills" />,
    experience: <EducationExperienceSection key="experience" theme={theme} />,
    certifications: <CertificationsSection key="certifications" />,
    resume: (
      <ResumeSection key="resume" onOpenResumeModal={() => setResumeModalOpen(true)} />
    ),
    contact: <ContactSection key="contact" onNotify={showToast} />,
  };

  return (
    <div className="theme-shell relative min-h-screen bg-[#06070a] text-slate-100">
      <GlowingCursor theme={theme} />

      <AnimatePresence>
        {stage === 'opening' && (
          <OpeningSequence key="opening" onEnter={() => setStage('profile')} />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {stage === 'profile' && (
          <ProfileSelector
            key="profile"
            onSelectProfile={handleSelectProfile}
            onReplayIntro={() => setStage('opening')}
            theme={theme}
            onToggleTheme={toggleTheme}
          />
        )}
      </AnimatePresence>

      {stage === 'home' && (
        <>
          <ConstellationWatermark theme={theme} />

          <Navbar
            activeProfile={activeProfile}
            onSelectProfile={handleSelectProfile}
            onOpenProfileScreen={() => {
              setAgentOpen(false);
              setStage('profile');
            }}
            onOpenResumeModal={() => setResumeModalOpen(true)}
            onNavigateSection={scrollToSection}
            theme={theme}
            onToggleTheme={toggleTheme}
          />

          <main className="relative z-10">
            <Hero
              onViewProjects={() => scrollToSection('projects')}
              onOpenResumeModal={() => setResumeModalOpen(true)}
              onPlaceholderNotice={(msg) => showToast(msg, 'info')}
              onNavigateSection={scrollToSection}
              theme={theme}
            />

            {/* Profile-tailored order */}
            {currentProfile.sectionOrder.map((key) => sectionComponents[key])}
          </main>

          <Footer
            onReplayIntro={() => {
              window.scrollTo({ top: 0 });
              setAgentOpen(false);
              setStage('opening');
            }}
            onNavigateContact={() => scrollToSection('contact')}
          />

          <ResumeModal open={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />

          <PortfolioAgent
            open={agentOpen}
            onToggle={setAgentOpen}
            onNavigateSection={scrollToSection}
            onOpenResumeModal={() => setResumeModalOpen(true)}
            theme={theme}
          />
        </>
      )}

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

export default App;
