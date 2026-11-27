import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { NAV_ITEMS } from './data/portfolioData';
import { PageIntro } from './components/PageIntro';
import { ArgonCursor } from './components/ArgonCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { GitHubSection } from './components/GitHubSection';
import { TimelineSection } from './components/TimelineSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { NotFoundView } from './components/NotFoundView';

function isKnownPath(pathname: string): boolean {
  return pathname === '/' || pathname === '/index.html';
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [contactSubject, setContactSubject] = useState<string>('');
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (!isKnownPath(pathname)) return;

    const sectionIds = NAV_ITEMS.map((item) => item.id);

    const updateActiveSection = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 80) {
        setActiveSection('contact');
        return;
      }

      const offset = 160;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [pathname]);

  const handleInquiryJump = useCallback((subject: string) => {
    setContactSubject(subject);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleReturnHome = () => {
    window.history.pushState({}, '', '/');
    setPathname('/');
  };

  if (!isKnownPath(pathname)) {
    return (
      <MotionConfig reducedMotion="user">
        <NotFoundView onReturnHome={handleReturnHome} />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080B0D] text-[#F5F7F5]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-[#B6FF4A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#080B0D]"
        >
          Skip to main content
        </a>

        <PageIntro />
        <ArgonCursor />
        <Navbar activeSection={activeSection} />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection onInquireProject={handleInquiryJump} />
          <ServicesSection onSelectService={handleInquiryJump} />
          <GitHubSection />
          <TimelineSection />
          <ContactSection prefillSubject={contactSubject} />
        </main>

        <Footer />
        <ScrollToTopButton />
      </div>
    </MotionConfig>
  );
}
