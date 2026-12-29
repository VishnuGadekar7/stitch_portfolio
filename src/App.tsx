import { useEffect, useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import {
  ExperienceSection,
  SkillsAndCredentialsSection,
} from './components/ExperienceAndStack';
import { ForestCoverShowcase } from './components/ForestCoverShowcase';
import { HeroSection } from './components/HeroSection';
import { HookGuardShowcase } from './components/HookGuardShowcase';
import { DesktopSidebarSpine, MobileHeader } from './components/NavigationChrome';
import {
  SophyraShowcase,
  TwoWinShowcase,
} from './components/TwinAndSophyraShowcases';
import { NAV_ITEMS } from './data/portfolioData';

const THEME_STORAGE_KEY = 'vg-portfolio-theme';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  });
  const [activeSection, setActiveSection] = useState<string>('top');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in restricted browsing contexts
    }
  }, [isDark]);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const handleNavigate = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-canvas dark:bg-night-canvas text-on-canvas font-body transition-colors duration-150">
      {/* Desktop Vertical Sticky Spine */}
      <DesktopSidebarSpine
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onNavigate={handleNavigate}
      />

      {/* Mobile / Tablet Sticky Header */}
      <MobileHeader
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onNavigate={handleNavigate}
      />

      {/* Main Content Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        <main id="top" className="flex-1">
          <HeroSection onInspectSystems={() => handleNavigate('projects')} />

          {/* Systems / Projects Section */}
          <section
            id="projects"
            className="py-section-sm lg:py-section-lg border-b border-outline-subtle bg-canvas dark:bg-night-canvas transition-colors duration-150"
          >
            <div className="max-w-7xl mx-auto px-page-margin-mobile sm:px-8 lg:px-page-margin-desktop flex flex-col gap-section-sm lg:gap-section-lg">
              <div className="max-w-2xl">
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-canvas mb-gutter-sm">
                  Systems built to ship
                </h2>
                <p className="font-body text-body-md lg:text-body-lg text-text-secondary text-pretty">
                  Four production-minded architectures connecting hardware, ML models, and external APIs—each presented through the artifact that defines it.
                </p>
              </div>

              <HookGuardShowcase />
              <ForestCoverShowcase />
              <TwoWinShowcase />
              <SophyraShowcase />
            </div>
          </section>

          <ExperienceSection />
          <SkillsAndCredentialsSection />
        </main>

        <ContactFooter />
      </div>
    </div>
  );
}
