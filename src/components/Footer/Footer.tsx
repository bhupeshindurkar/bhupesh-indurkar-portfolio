import React from 'react';
import { ArrowUp, Mail, Terminal, RotateCcw } from 'lucide-react';
import { Github, Linkedin } from '../Icons/SocialIcons';
import { personalProfile } from '../../data/profile';

interface FooterProps {
  onReplaySplash?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplaySplash }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
    <footer className="relative bg-[#05040D] border-t border-white/10 pt-16 pb-12 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-gradient-to-r from-[#8B5CF6]/20 via-[#EC4899]/20 to-[#38BDF8]/20 blur-3xl pointer-events-none opacity-45" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">

          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#8B5CF6] via-[#EC4899] to-[#38BDF8] p-[1.5px] shadow-[0_0_18px_rgba(139,92,246,0.45)]">
                <div className="w-full h-full rounded-[10px] bg-[#0B0917] flex items-center justify-center font-heading font-black text-white text-base">
                  B<span className="text-[#EC4899]">.</span>
                </div>
              </div>
              <span className="font-heading font-bold text-white text-xl tracking-tight">
                Bhupesh Indurkar
              </span>
            </div>

            <p className="text-[#A6A0BB] text-sm leading-relaxed max-w-sm">
              Full Stack Developer specializing in React, Node.js, Python, Flask/Django, and applied AI / RAG applications.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={personalProfile.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-[#A6A0BB] hover:text-white hover:border-[#8B5CF6]/50 hover:bg-white/10 transition-all"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalProfile.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-[#A6A0BB] hover:text-white hover:border-[#38BDF8]/50 hover:bg-white/10 transition-all"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalProfile.email}`}
                className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-[#A6A0BB] hover:text-white hover:border-[#EC4899]/50 hover:bg-white/10 transition-all"
                aria-label="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Sections */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#6D6785] mb-4">
              Portfolio Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-xs font-mono text-[#A6A0BB] hover:text-[#38BDF8] transition-colors py-1"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Availability & Controls */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#6D6785] mb-4">
              Current Status
            </h4>
            <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Available for Hire
              </div>
              <p className="text-[11px] text-[#A6A0BB] leading-relaxed">
                Open to Full-Time, Remote &amp; Hybrid Software Developer / SDE roles.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#6D6785]">
              <Terminal className="w-3.5 h-3.5 text-[#8B5CF6]" />
              <span>React • TypeScript • Tailwind</span>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Actions */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#6D6785]">
          <div>
            © {new Date().getFullYear()} Bhupesh Indurkar. All rights reserved.
          </div>

          <div className="flex items-center gap-2.5">
            {onReplaySplash && (
              <button
                onClick={onReplaySplash}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 hover:bg-white/10 hover:text-white transition-all text-xs"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#38BDF8]" />
                Replay Intro
              </button>
            )}
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 hover:bg-white/10 hover:text-white transition-all text-xs"
            >
              Back to Top
              <ArrowUp className="w-3.5 h-3.5 text-[#8B5CF6]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
