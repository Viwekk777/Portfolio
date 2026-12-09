import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { ProjectModal } from './components/ProjectModal';
import { ServicesSection } from './components/ServicesSection';
import { VideoBackdrop } from './components/VideoBackdrop';
import { WorkSection } from './components/WorkSection';
import { PortfolioProject, SERVICES_LIST } from './data/portfolioData';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';

export default function App() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(
    null
  );
  const [selectedService, setSelectedService] = useState<string>(
    SERVICES_LIST[0].title
  );

  const handleInquireService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#070709] text-[#f4f4f5]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#070709]"
      >
        Skip to main content
      </a>
      <VideoBackdrop />
      <Navbar />

      <main id="main-content">
        <Hero />
        <ServicesSection onSelectService={handleInquireService} />
        <WorkSection
          onSelectProject={(project) => setActiveProject(project)}
          onInquireService={handleInquireService}
        />
        <AboutSection
          onStartProject={() => handleInquireService(SERVICES_LIST[0].title)}
        />
        <ProcessSection />
        <ContactSection selectedService={selectedService} />
      </main>

      <Footer />

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onInquireService={handleInquireService}
      />
    </div>
  );
}
