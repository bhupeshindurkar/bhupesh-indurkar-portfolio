import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, MessageSquare, Sparkles, CheckCircle2, Code2, Cpu } from 'lucide-react';
import { Github, Linkedin } from '../Icons/SocialIcons';
import { profileData } from '../../data/profile';

const ROLES = [
  "Full Stack Developer",
  "Python & Node.js Engineer",
  "React & TypeScript Builder",
  "Applied AI & RAG Developer"
];

export const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 12,
      rotateY: x * 12
    });
  };

  const handlePortraitLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 22 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const } }
  };

  return (
    <section id="home" className="relative min-h-[100dvh] pt-24 sm:pt-32 pb-12 sm:pb-16 flex flex-col justify-center overflow-hidden">
      
      {/* Ambient Atmospheric Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#8B5CF6]/18 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[420px] h-[420px] bg-[#EC4899]/14 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-[#38BDF8]/12 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* LEFT COLUMN: Staggered Personal Branding & Introduction */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col gap-5 sm:gap-6 text-left"
          >
            {/* Availability Status Pill (clear spacing below navbar) */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold w-fit tracking-wide shadow-[0_0_20px_rgba(16,185,129,0.12)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>Available for Full-Time &amp; Internship Roles</span>
            </motion.div>

            {/* Greetings & Main Heading */}
            <motion.div variants={itemVariants} className="flex flex-col gap-1.5">
              <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] text-[#A6A0BB] uppercase font-mono">
                {profileData.greeting}
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-heading font-extrabold tracking-tight text-white leading-[1.06]">
                {profileData.name}
              </h1>
              <div className="h-10 sm:h-12 flex items-center mt-1 overflow-hidden">
                <motion.div
                  key={roleIndex}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold gradient-text-purple-pink"
                >
                  {ROLES[roleIndex]}
                </motion.div>
              </div>
            </motion.div>

            {/* Authentic Introduction */}
            <motion.p variants={itemVariants} className="text-base sm:text-lg text-[#A6A0BB] leading-relaxed max-w-2xl font-normal">
              I am a passionate software developer focused on building modern, scalable and user-friendly web applications. I work with <strong className="text-white font-semibold">Python, React.js, Node.js, Flask</strong> and modern database technologies, exploring <strong className="text-[#38BDF8] font-medium">AI-powered RAG solutions</strong>.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3.5 pt-1">
              <a
                href="#projects"
                className="col-span-2 sm:col-span-1 gradient-btn-primary px-5 sm:px-6 py-3 sm:py-3.5 rounded-full text-sm font-semibold flex items-center justify-center gap-2 group"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="glass-btn-secondary px-4 sm:px-6 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 text-white"
              >
                <span>Let&apos;s Talk</span>
              </a>

              <a
                href={profileData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Bhupesh_Indurkar_Resume.pdf"
                className="glass-btn-secondary px-4 sm:px-5 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 text-[#38BDF8] border-[#38BDF8]/35 hover:border-[#38BDF8]/70 hover:bg-[#38BDF8]/10"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>Resume</span>
              </a>
            </motion.div>

            {/* Verified Social Links */}
            <motion.div variants={itemVariants} className="flex items-center gap-3 pt-1">
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#A6A0BB] hover:text-white hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/15 hover:shadow-[0_0_18px_rgba(139,92,246,0.35)] transition-all"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#A6A0BB] hover:text-white hover:border-[#38BDF8]/60 hover:bg-[#38BDF8]/15 hover:shadow-[0_0_18px_rgba(56,189,248,0.35)] transition-all"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${profileData.email}`}
                className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#A6A0BB] hover:text-white hover:border-[#EC4899]/60 hover:bg-[#EC4899]/15 hover:shadow-[0_0_18px_rgba(236,72,153,0.35)] transition-all"
                title="Email Direct"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={profileData.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#A6A0BB] hover:text-white hover:border-emerald-500/60 hover:bg-emerald-500/15 hover:shadow-[0_0_18px_rgba(16,185,129,0.35)] transition-all"
                title="WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </motion.div>

            {/* Technology Badges Strip */}
            <motion.div variants={itemVariants} className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono font-semibold text-[#6D6785] uppercase mr-1.5 tracking-wider">
                Tech Stack:
              </span>
              {['Python', 'React', 'Node.js', 'Flask', 'MySQL', 'MongoDB', 'Git & GitHub'].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-[#A6A0BB] hover:text-white hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/10 transition-all cursor-default"
                >
                  {tech}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN: Original Professional Photo with 3D Interactive Tilt & Rotating Gradient Aura */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center items-center relative"
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
          >
            <div
              className="relative w-72 sm:w-80 md:w-[370px] aspect-square flex items-center justify-center transition-transform duration-200 ease-out"
              style={{
                transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`
              }}
            >
              {/* Outer Rotating Orbital Dash Ring */}
              <div className="absolute inset-0 rounded-full border border-dashed border-[#8B5CF6]/45 animate-spin-slow pointer-events-none" />

              {/* Secondary Counter-Rotating Cyan Ring */}
              <div className="absolute inset-3 rounded-full border border-[#38BDF8]/25 animate-spin-reverse pointer-events-none" />

              {/* Soft Neon Glow Halo */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#8B5CF6] via-[#EC4899] to-[#38BDF8] opacity-50 blur-2xl animate-pulse-glow pointer-events-none" />

              {/* Rotating Gradient Frame Border */}
              <div className="relative w-60 sm:w-72 md:w-80 aspect-square rounded-full p-[3.5px] bg-gradient-to-tr from-[#8B5CF6] via-[#EC4899] to-[#38BDF8] shadow-[0_0_55px_rgba(139,92,246,0.38)]">
                <div className="relative w-full h-full rounded-full overflow-hidden bg-[#070611] border-4 border-[#070611]">
                  <img
                    src="assets/images/profile.jpg"
                    alt={profileData.name}
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                    loading="eager"
                  />
                  <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,transparent_62%,rgba(7,6,17,0.42)_100%)] pointer-events-none" />
                </div>
              </div>

              {/* Floating Tech Chip 1: Full-Stack */}
              <div className="absolute top-0 right-0 sm:-top-2 sm:-right-4 glass-panel px-2.5 py-1.5 sm:px-3.5 sm:py-2.5 rounded-xl sm:rounded-2xl flex items-center gap-2 sm:gap-2.5 border border-white/15 shadow-[0_15px_35px_rgba(0,0,0,0.65)] animate-float-slow">
                <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/45 flex items-center justify-center text-[#A78BFA]">
                  <Code2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
                <div className="text-left">
                  <div className="text-[11px] sm:text-xs font-heading font-bold text-white">Full-Stack Dev</div>
                  <div className="text-[10px] sm:text-[11px] font-mono text-[#A6A0BB]">React • Node • Python</div>
                </div>
              </div>

              {/* Floating Tech Chip 2: Academic SGPA & Verified Internships */}
              <div className="absolute bottom-0 left-0 sm:-bottom-2 sm:-left-4 glass-panel px-2.5 py-1.5 sm:px-3.5 sm:py-2.5 rounded-xl sm:rounded-2xl flex items-center gap-2 sm:gap-2.5 border border-white/15 shadow-[0_15px_35px_rgba(0,0,0,0.65)] animate-float-slow [animation-delay:-2s]">
                <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-emerald-500/20 border border-emerald-500/45 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
                <div className="text-left">
                  <div className="text-[11px] sm:text-xs font-heading font-bold text-white">8.58 SGPA (7th Sem)</div>
                  <div className="text-[10px] sm:text-[11px] font-mono text-[#A6A0BB]">6th Sem: 9.50 • 6+ Internships</div>
                </div>
              </div>

              {/* Floating Tech Chip 3: Applied AI / RAG */}
              <div className="hidden sm:flex absolute top-1/2 -right-8 -translate-y-1/2 glass-panel px-3 py-2 rounded-xl items-center gap-2 border border-[#38BDF8]/30 shadow-lg animate-float-slow [animation-delay:-1s]">
                <Cpu className="w-4 h-4 text-[#38BDF8]" />
                <span className="text-[11px] font-mono font-semibold text-white">AI / RAG</span>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Crisp Animated Mouse Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="pt-12 sm:pt-16 flex justify-center"
        >
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-[#6D6785] hover:text-[#38BDF8] transition-colors group"
            aria-label="Scroll to About section"
          >
            <span className="text-[10px] font-mono tracking-[0.22em] uppercase flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-[#8B5CF6]" /> Scroll to Explore
            </span>
            <div className="w-6 h-10 rounded-full border-2 border-white/20 group-hover:border-[#38BDF8] flex justify-center pt-1.5 transition-colors shadow-[0_0_15px_rgba(56,189,248,0.1)]">
              <motion.div
                animate={{ y: [0, 12, 0], opacity: [1, 0.25, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1.5 h-2.5 bg-gradient-to-b from-[#8B5CF6] to-[#38BDF8] rounded-full"
              />
            </div>
          </a>
        </motion.div>

      </div>
    </section>
  );
};
