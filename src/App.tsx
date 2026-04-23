import { useEffect, useState } from 'react';
import BackgroundParticles from './components/BackgroundParticles';
import Footer from './components/layout/Footer';
import Header from './components/layout/Header';
import { resumeData } from './data/resume';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';
import AboutSection from './sections/AboutSection';
import ContactSection from './sections/ContactSection';
import EducationSection from './sections/EducationSection';
import ExperienceSection from './sections/ExperienceSection';
import HeroSection from './sections/HeroSection';
import SkillsSection from './sections/SkillsSection';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  useRevealOnScroll();

  useEffect(() => {
    const className = 'menu-open';

    if (isMenuOpen) {
      document.body.classList.add(className);
    } else {
      document.body.classList.remove(className);
    }

    return () => document.body.classList.remove(className);
  }, [isMenuOpen]);

  return (
    <div className="page">
      <BackgroundParticles />
      <Header
        isMenuOpen={isMenuOpen}
        onToggleMenu={() => setIsMenuOpen((prev) => !prev)}
        onCloseMenu={() => setIsMenuOpen(false)}
      />

      <main className="container">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer fullName={resumeData.name} />
    </div>
  );
}

export default App;
