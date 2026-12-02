import React, { useState, useEffect } from 'react';
import { SplashScreen } from './components/SplashScreen/SplashScreen';
import { CyberCanvas } from './components/Background/CyberCanvas';
import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { About } from './components/About/About';
import { Experience } from './components/Experience/Experience';
import { ProjectsGrid } from './components/Projects/ProjectsGrid';
import { Skills } from './components/Skills/Skills';
import { Credentials } from './components/Credentials/Credentials';
import { CertificateModal, CertificateModalData } from './components/Credentials/CertificateModal';
import { Education } from './components/Education/Education';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';
import { Chatbot } from './components/Chatbot/Chatbot';

export const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateModalData | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'credentials', 'education', 'contact'];
      const scrollPos = window.scrollY + 260;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenCertFromExperience = (certSrc: string, certTitle: string, certOrg?: string) => {
    setSelectedCertificate({
      title: certTitle,
      issuingAuthority: certOrg || 'Verified Organization',
      imagePath: certSrc,
      downloadPath: certSrc
    });
  };

  return (
    <div className="min-h-screen bg-[#070611] text-white selection:bg-[#8B5CF6] selection:text-white relative overflow-x-hidden font-sans">

      {/* Advanced Cinematic Cyber Splash Screen */}
      {showSplash && (
        <SplashScreen onFinish={() => setShowSplash(false)} />
      )}

      {/* Interactive 3D Particle Constellation Canvas + Cyber Grid */}
      <CyberCanvas />
      <div className="fixed inset-0 cyber-grid-bg pointer-events-none z-0 opacity-60" />

      {/* Atmospheric Background Ambient Glow Orbs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 sm:w-[600px] h-96 sm:h-[600px] bg-[#8B5CF6]/12 rounded-full blur-[140px]" />
        <div className="absolute top-1/3 -right-40 w-96 sm:w-[600px] h-96 sm:h-[600px] bg-[#EC4899]/10 rounded-full blur-[160px]" />
        <div className="absolute bottom-1/4 left-1/4 w-80 sm:w-[500px] h-80 sm:h-[500px] bg-[#38BDF8]/10 rounded-full blur-[140px]" />
      </div>

      {/* Floating Glass Navbar */}
      <Navbar activeSection={activeSection} />

      {/* Primary Section Flow */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience onOpenCertificate={handleOpenCertFromExperience} />
        <ProjectsGrid />
        <Skills />
        <Credentials onSelectCertificate={setSelectedCertificate} />
        <Education />
        <Contact />
      </main>

      {/* Footer with Replay Intro control */}
      <Footer onReplaySplash={() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setShowSplash(true);
      }} />

      {/* Shared HD Certificate Viewer Modal (Experience + Credentials) */}
      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />

      {/* AI Assistant Chatbot + Image Generator */}
      <Chatbot />

    </div>
  );
};

export default App;
