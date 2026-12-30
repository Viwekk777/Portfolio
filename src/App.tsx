import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectCaseStudyPage } from './components/ProjectCaseStudyPage';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { TechStackSection } from './components/TechStackSection';
import { VideoBackdrop } from './components/VideoBackdrop';
import { WorkSection } from './components/WorkSection';
import { PortfolioProject, SERVICES_LIST } from './data/portfolioData';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import {
  buildCaseStudyHash,
  findProjectBySlug,
  getDocumentTitleForView,
  parseCaseStudySlug,
} from './utils/caseStudyRouting';

export default function App() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeCaseStudy, setActiveCaseStudy] =
    useState<PortfolioProject | null>(() => {
      if (typeof window === 'undefined') return null;
      return findProjectBySlug(parseCaseStudySlug(window.location.hash));
    });
  const [selectedService, setSelectedService] = useState<string>(
    SERVICES_LIST[0].title
  );

  useEffect(() => {
    const syncFromHash = () => {
      const slug = parseCaseStudySlug(window.location.hash);
      setActiveCaseStudy(findProjectBySlug(slug));
    };

    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    document.title = getDocumentTitleForView(activeCaseStudy);
  }, [activeCaseStudy]);

  const scrollToAnchor = useCallback(
    (href: string) => {
      requestAnimationFrame(() => {
        const el = document.querySelector(href);
        if (el) {
          el.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
          });
        }
      });
    },
    [prefersReducedMotion]
  );

  const handleNavigateSection = useCallback(
    (href: string) => {
      if (activeCaseStudy) {
        setActiveCaseStudy(null);
        window.history.pushState(null, '', href === '#hero' ? '#' : href);
        setTimeout(() => scrollToAnchor(href), 40);
      } else {
        scrollToAnchor(href);
      }
    },
    [activeCaseStudy, scrollToAnchor]
  );

  const handleOpenCaseStudy = useCallback(
    (project: PortfolioProject) => {
      const nextHash = buildCaseStudyHash(project.id);
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      setActiveCaseStudy(project);
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    },
    [prefersReducedMotion]
  );

  const handleBackToHomepage = useCallback(() => {
    setActiveCaseStudy(null);
    window.history.pushState(null, '', '#work');
    setTimeout(() => scrollToAnchor('#work'), 40);
  }, [scrollToAnchor]);

  const handleInquireService = useCallback(
    (serviceTitle: string) => {
      setSelectedService(serviceTitle);
      if (activeCaseStudy) {
        setActiveCaseStudy(null);
        window.history.pushState(null, '', '#contact');
        setTimeout(() => scrollToAnchor('#contact'), 40);
      } else {
        scrollToAnchor('#contact');
      }
    },
    [activeCaseStudy, scrollToAnchor]
  );

  return (
    <div className="relative min-h-screen bg-[#070709] text-[#f4f4f5]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#070709]"
      >
        Skip to main content
      </a>
      <VideoBackdrop />
      <Navbar onNavigateSection={handleNavigateSection} />

      <main id="main-content">
        {activeCaseStudy ? (
          <ProjectCaseStudyPage
            project={activeCaseStudy}
            onBackHome={handleBackToHomepage}
            onInquireService={handleInquireService}
          />
        ) : (
          <>
            <Hero />
            <ServicesSection onSelectService={handleInquireService} />
            <TechStackSection />
            <WorkSection
              onOpenCaseStudy={handleOpenCaseStudy}
            />
            <ProcessSection />
            <AboutSection
              onStartProject={() =>
                handleInquireService(SERVICES_LIST[0].title)
              }
            />
            <ContactSection selectedService={selectedService} />
          </>
        )}
      </main>

      <Footer onNavigateSection={handleNavigateSection} />
    </div>
  );
}
