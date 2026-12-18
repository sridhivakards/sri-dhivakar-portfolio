import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactModal } from './components/ContactModal';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { ProjectPreviewModal } from './components/ProjectPreviewModal';
import { ProjectItem, ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';

export function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <main
      className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA]"
      style={{ overflowX: 'clip' }}
    >
      <HeroSection onContactClick={() => setIsContactOpen(true)} />
      <MarqueeSection />
      <AboutSection onContactClick={() => setIsContactOpen(true)} />
      <ServicesSection />
      <ProjectsSection onSelectProject={setSelectedProject} />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
      <ProjectPreviewModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onContactClick={() => setIsContactOpen(true)}
      />
    </main>
  );
}

export default App;
