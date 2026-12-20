import React from 'react';
import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Interests } from './components/Interests';
import { LearningJourney } from './components/LearningJourney';
import { PersonalGallery } from './components/PersonalGallery';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <div className="min-h-screen flex flex-col bg-obsidian-950 text-slate-100">
          <Navbar />
          <main className="flex-1">
            <Hero />
            <About />
            <Education />
            <Interests />
            <LearningJourney />
            <PersonalGallery />
            <Contact />
          </main>
          <Footer />
        </div>
      </LanguageProvider>
    </MotionConfig>
  );
};

export default App;
