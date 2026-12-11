import { useMemo } from 'react';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AcademicDetails } from './components/AcademicDetails';
import { ProjectGrid } from './components/ProjectGrid';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { useActiveSection } from './hooks/useActiveSection';

export default function App() {
  const sectionIds = useMemo(
    () => ['introduction', 'academic', 'work', 'tools', 'contact'],
    []
  );
  const { activeSection, lockDuringScroll } = useActiveSection(sectionIds);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <ScrollProgress />
      <Navbar activeSection={activeSection} onNavigateSection={lockDuringScroll} />

      <main id="main-content">
        <Hero />
        <AcademicDetails />
        <ProjectGrid />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
