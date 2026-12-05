import { useMemo, useState } from 'react';
import { PROJECTS, type ProjectCategory } from './data/portfolio';
import { filterProjects, getAdjacentProjectId } from './utils/portfolioFilters';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);

  const visibleProjects = useMemo(
    () => filterProjects(PROJECTS, activeCategory),
    [activeCategory]
  );

  const selectedProject = useMemo(
    () => PROJECTS.find((p) => p.id === selectedProjectId) ?? null,
    [selectedProjectId]
  );

  const handleNavigateProject = (direction: 'prev' | 'next') => {
    if (!selectedProjectId) return;
    const nextId = getAdjacentProjectId(PROJECTS, selectedProjectId, direction);
    if (nextId) {
      setSelectedProjectId(nextId);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#121212] flex flex-col">
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      <main className="flex-1">
        <HeroSection />
        <AboutSection onOpenContact={() => setIsContactOpen(true)} />
        <ProjectsSection
          projects={visibleProjects}
          allProjects={PROJECTS}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onSelectProject={(id) => setSelectedProjectId(id)}
        />
      </main>

      <Footer />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onNavigate={handleNavigateProject}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}
