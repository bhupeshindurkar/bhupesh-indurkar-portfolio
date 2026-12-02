import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileText, ArrowRight, Sparkles } from 'lucide-react';
import { profileData } from '../../data/profile';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Credentials', href: '#credentials' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-7xl mx-auto rounded-2xl sm:rounded-full transition-all duration-300 flex items-center justify-between gap-2 ${
          scrolled
            ? 'bg-[#090714]/90 backdrop-blur-2xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.8),0_0_25px_rgba(139,92,246,0.18)] py-2 px-4 sm:px-5'
            : 'bg-[#0D0A1B]/75 backdrop-blur-xl border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.45)] py-2.5 px-4 sm:px-6'
        }`}
      >
        {/* Brand Logo with Initial B. */}
        <a href="#home" className="flex items-center gap-2.5 group shrink-0">
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-[#8B5CF6] via-[#EC4899] to-[#38BDF8] p-[1.5px] shadow-[0_0_18px_rgba(139,92,246,0.45)] group-hover:scale-105 transition-transform">
            <div className="w-full h-full rounded-[10px] bg-[#0B0917] flex items-center justify-center font-heading font-black text-white text-base">
              B<span className="text-[#EC4899]">.</span>
            </div>
          </div>
          <div className="font-heading font-bold text-base sm:text-lg tracking-tight text-white whitespace-nowrap">
            Bhupesh <span className="text-[#38BDF8]">Indurkar</span>
          </div>
        </a>

        {/* Desktop Navigation Links with Framer Motion Sliding Active Pill */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-2.5 xl:px-3 py-1.5 rounded-full text-xs xl:text-[13px] font-medium whitespace-nowrap transition-colors duration-200 ${
                  isActive ? 'text-white font-semibold' : 'text-[#A6A0BB] hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-white/10 border border-[#8B5CF6]/40 shadow-[0_0_16px_rgba(139,92,246,0.3)] -z-10"
                  />
                )}
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right Action Controls (Desktop) */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <a
            href={profileData.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="Bhupesh_Indurkar_Resume.pdf"
            className="glass-btn-secondary px-3.5 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap group"
          >
            <FileText className="w-3.5 h-3.5 text-[#EC4899] group-hover:scale-110 transition-transform" />
            <span>Resume</span>
          </a>

          <a
            href="#contact"
            className="gradient-btn-primary px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/90 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto lg:hidden mt-2.5 max-w-7xl mx-auto rounded-3xl bg-[#090714]/95 backdrop-blur-2xl border border-white/15 p-5 shadow-[0_25px_60px_rgba(0,0,0,0.85)]"
          >
            <div className="flex items-center justify-between px-3 pb-3 mb-2 border-b border-white/10">
              <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Open to Full-Stack Roles
              </span>
              <span className="text-[11px] font-mono text-[#A6A0BB] flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#8B5CF6]" /> 8.58 SGPA (7th Sem)
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-medium flex items-center justify-between transition-colors ${
                      isActive
                        ? 'bg-[#8B5CF6]/20 text-white border border-[#8B5CF6]/40'
                        : 'text-[#A6A0BB] hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{link.name}</span>
                    <span className="text-[#8B5CF6]">→</span>
                  </a>
                );
              })}
            </div>

            <div className="pt-4 mt-3 border-t border-white/10 flex flex-col sm:flex-row gap-2.5">
              <a
                href={profileData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Bhupesh_Indurkar_Resume.pdf"
                className="glass-btn-secondary flex-1 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4 text-[#EC4899]" />
                Download Resume PDF
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="gradient-btn-primary flex-1 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2"
              >
                Let&apos;s Talk <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
