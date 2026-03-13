import React, { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import TerminalIntro from './components/TerminalIntro';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import MissionSection from './components/MissionSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';

export default function App() {
  const [introComplete, setIntroComplete] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050A14]">
      {/* Terminal intro overlay */}
      <TerminalIntro onComplete={handleIntroComplete} />

      {/* Main site - fades in after intro */}
      <AnimatePresence>
        {introComplete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* Atmospheric effects */}
            <ParticleBackground />
            <div className="noise-overlay" />
            <div className="scan-overlay" />

            {/* Navigation */}
            <Navigation />

            {/* Main content */}
            <main className="relative z-10">
              <HeroSection />
              <MissionSection />
              <SkillsSection />
              <ProjectsSection />
              <ExperienceSection />
              <ContactSection />
            </main>

            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
