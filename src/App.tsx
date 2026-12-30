/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Header, NAV_ITEMS } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { WorkshopMarquee } from './components/WorkshopMarquee';
import { ProjectsSection } from './components/ProjectsSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactSection } from './components/ContactSection';
import { ProjectModal } from './components/ProjectModal';
import { CertificateModal } from './components/CertificateModal';
import { ScrollIndicator } from './components/ScrollIndicator';
import {
  CERTIFICATIONS,
  PROJECTS,
  type CertificationItem,
  type ProjectFilter,
  type ProjectItem,
} from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('top');
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificationItem | null>(null);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);

    const handleScroll = () => {
      const scrollMarker = window.scrollY + 140;
      let current = 'top';

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= scrollMarker) {
          current = id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFilterFromStack = (filter: ProjectFilter) => {
    setActiveFilter(filter);
    const projectsEl = document.getElementById('projects');
    if (projectsEl) {
      projectsEl.scrollIntoView({ behavior: 'smooth' });
    }
    setActiveSection('projects');
  };

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink font-body">
      <Header
        activeSection={activeSection}
        onNavigate={(id) => setActiveSection(id)}
      />

      <main id="top" className="flex-1 scroll-mt-20">
        <HeroSection onSeeWork={() => setActiveSection('projects')} />

        <WorkshopMarquee />

        <ProjectsSection
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onSelectProject={setSelectedProject}
        />

        <EducationSection />

        <ExperienceSection onSelectCertificate={setSelectedCertificate} />

        <CapabilitiesSection
          onFilterProjects={handleFilterFromStack}
          onSelectCertificate={setSelectedCertificate}
        />

        <ContactSection />
      </main>

      <footer className="bg-ink text-surface py-8">
        <div className="max-w-[76.25rem] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-center sm:text-left">
          <span>IFEOLUWA AKINPELU · MECHANICAL ENGINEERING · ILORIN, NIGERIA</span>
          <span>© 2026</span>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        projects={PROJECTS}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />

      <CertificateModal
        certificate={selectedCertificate}
        certificates={CERTIFICATIONS}
        onClose={() => setSelectedCertificate(null)}
        onSelectCertificate={setSelectedCertificate}
      />

      <ScrollIndicator
        hidden={Boolean(selectedProject || selectedCertificate)}
        onNavigate={() => setActiveSection('projects')}
      />
    </div>
  );
}
