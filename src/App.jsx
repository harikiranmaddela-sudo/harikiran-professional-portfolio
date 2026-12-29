import React from 'react';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Experience } from './sections/Experience';
import { Achievements } from './sections/Achievements';
import { Skills } from './sections/Skills';
import { Portfolio } from './sections/Portfolio';
import { Workflow } from './sections/Workflow';
import { Education } from './sections/Education';
import { StrengthsLanguages } from './sections/StrengthsLanguages';
import { Contact } from './sections/Contact';

export default function App() {
  return (
    <div className="relative min-h-screen bg-obsidian text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <ScrollProgress />
      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Experience />
        <Achievements />
        <Skills />
        <Portfolio />
        <Workflow />
        <Education />
        <StrengthsLanguages />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
