import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ArrowRight, Sparkles, ShieldCheck, Cpu } from 'lucide-react';

interface SplashScreenProps {
  onFinish: () => void;
}

const BOOT_STEPS = [
  { at: 0, log: 'SYS.BOOT // Initializing BHUPESH.DEV Kernel v3.2...' },
  { at: 22, log: 'AUTH.CHECK // Verifying B.Tech IT • 8.58 SGPA (7th Sem) Credentials...' },
  { at: 48, log: 'MODULES.LOAD // Mounting Python, React, Node.js & RAG Stack...' },
  { at: 74, log: 'ASSETS.SYNC // Hydrating 6 Projects & 8 Verified Certificates...' },
  { at: 96, log: 'SYSTEM.READY // Full-Stack Engineering Environment Active.' }
];

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [readyToEnter, setReadyToEnter] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Subtle interactive cyber warp grid & particles on Splash Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const stars = Array.from({ length: 85 }, () => ({
      x: (Math.random() - 0.5) * width,
      y: (Math.random() - 0.5) * height,
      z: Math.random() * 1000 + 50,
      color: Math.random() > 0.5 ? '#8B5CF6' : Math.random() > 0.5 ? '#EC4899' : '#38BDF8',
    }));

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const draw = () => {
      ctx.fillStyle = 'rgba(5, 4, 13, 0.35)';
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      for (const s of stars) {
        s.z -= 7;
        if (s.z <= 1) {
          s.x = (Math.random() - 0.5) * width;
          s.y = (Math.random() - 0.5) * height;
          s.z = 1000;
        }

        const k = 320 / s.z;
        const px = s.x * k + cx;
        const py = s.y * k + cy;
        const size = Math.max(0.6, (1 - s.z / 1000) * 2.8);

        if (px >= 0 && px <= width && py >= 0 && py <= height) {
          ctx.beginPath();
          ctx.arc(px, py, size, 0, Math.PI * 2);
          ctx.fillStyle = s.color;
          ctx.globalAlpha = Math.min(1, (1 - s.z / 1000) * 0.9);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Boot progress engine (~2.4s smooth progression + crisp auto-reveal)
  useEffect(() => {
    const start = performance.now();
    const duration = 2200; // fast & punchy (~2.2s)
    let rafId: number;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      // Smooth cubic ease out curve
      const eased = Math.round((1 - Math.pow(1 - ratio, 2.4)) * 100);
      setProgress(eased);

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        setReadyToEnter(true);
        setTimeout(() => {
          triggerExit();
        }, 550);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Keyboard ESC handler to skip immediately
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        triggerExit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const triggerExit = () => {
    setExiting((prev) => {
      if (prev) return prev;
      setTimeout(() => onFinish(), 650);
      return true;
    });
  };

  const activeStep = [...BOOT_STEPS].reverse().find((step) => progress >= step.at) || BOOT_STEPS[0];

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 h-[100dvh] z-[100] flex flex-col justify-between overflow-hidden bg-[#05040D] select-none"
        initial={{ opacity: 1 }}
        animate={{ opacity: exiting ? 0 : 1 }}
        transition={{ duration: 0.55, delay: exiting ? 0.15 : 0 }}
      >
        {/* 3D Starfield Warp Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />

        {/* Perspective Grid & Ambient Aurora */}
        <div className="absolute inset-0 cyber-grid-bg opacity-45 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full bg-gradient-to-tr from-[#8B5CF6]/20 via-[#EC4899]/15 to-[#38BDF8]/20 blur-[130px] pointer-events-none" />

        {/* Dual Cinema Shutter Wipe Exit Panels */}
        {exiting && (
          <>
            <motion.div
              className="fixed top-0 left-0 right-0 h-1/2 bg-[#070611] border-b border-[#8B5CF6]/40 z-40 pointer-events-none"
              initial={{ y: 0 }}
              animate={{ y: '-100%' }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            />
            <motion.div
              className="fixed bottom-0 left-0 right-0 h-1/2 bg-[#070611] border-t border-[#EC4899]/40 z-40 pointer-events-none"
              initial={{ y: 0 }}
              animate={{ y: '100%' }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            />
          </>
        )}

        {/* Top HUD Bar */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative z-20 flex items-center justify-between px-5 sm:px-10 pt-5 sm:pt-7"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="text-[11px] font-mono tracking-widest text-[#A6A0BB]">
              BHUPESH INDURKAR // PORTAL_CORE
            </span>
          </div>

          <button
            onClick={triggerExit}
            className="group inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/15 hover:border-[#8B5CF6]/50 text-xs font-mono text-[#A6A0BB] hover:text-white transition-all backdrop-blur-md"
          >
            <span>Skip Intro</span>
            <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] text-[#38BDF8]">ESC</kbd>
          </button>
        </motion.div>

        {/* Center Heroic Holographic Stage */}
        <motion.div
          animate={{ scale: exiting ? 1.06 : 1, opacity: exiting ? 0 : 1 }}
          transition={{ duration: 0.45 }}
          className="relative z-20 flex flex-col items-center justify-center px-4 text-center max-w-2xl mx-auto"
        >
          {/* Multi-Ring SVG Cyber Reactor */}
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center mb-7">
            {/* Outer Precision Orbital Track */}
            <svg className="absolute inset-0 w-full h-full animate-spin-slow" viewBox="0 0 180 180">
              <defs>
                <linearGradient id="splashRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="50%" stopColor="#EC4899" />
                  <stop offset="100%" stopColor="#38BDF8" />
                </linearGradient>
              </defs>
              <circle
                cx="90"
                cy="90"
                r="84"
                fill="none"
                stroke="url(#splashRingGrad)"
                strokeWidth="1.5"
                strokeDasharray="16 8 4 8"
                opacity="0.7"
              />
            </svg>

            {/* Progress Arc Ring */}
            <svg className="absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)] -rotate-90" viewBox="0 0 160 160">
              <circle
                cx="80"
                cy="80"
                r="70"
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="3"
              />
              <circle
                cx="80"
                cy="80"
                r="70"
                fill="none"
                stroke="url(#splashRingGrad)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 70}
                strokeDashoffset={2 * Math.PI * 70 * (1 - progress / 100)}
                style={{ transition: 'stroke-dashoffset 60ms linear' }}
              />
            </svg>

            {/* Inner Counter-Rotating Wire Ring */}
            <div className="absolute inset-6 rounded-full border border-dashed border-[#38BDF8]/40 animate-spin-reverse pointer-events-none" />

            {/* Core Glow */}
            <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-[#8B5CF6]/40 to-[#EC4899]/40 blur-xl animate-pulse" />

            {/* Core Emblem */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 180, damping: 16 }}
              className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-[#8B5CF6] via-[#EC4899] to-[#38BDF8] p-[2px] shadow-[0_0_40px_rgba(139,92,246,0.55)]"
            >
              <div className="w-full h-full rounded-[14px] bg-[#0B0917] flex flex-col items-center justify-center">
                <span className="font-heading font-black text-3xl sm:text-4xl tracking-tight bg-gradient-to-r from-white via-[#E9D5FF] to-[#38BDF8] bg-clip-text text-transparent">
                  B.
                </span>
                <span className="text-[8px] font-mono tracking-widest text-[#38BDF8] -mt-0.5 uppercase">Indurkar</span>
              </div>
            </motion.div>
          </div>

          {/* Identity Typography */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="space-y-2 mb-6"
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#8B5CF6]/15 border border-[#8B5CF6]/35 text-[11px] font-mono tracking-[0.2em] text-[#A78BFA] uppercase">
              <Sparkles className="w-3 h-3 text-[#EC4899]" />
              Full Stack Developer
            </div>

            <h1 className="font-heading font-extrabold text-3xl sm:text-5xl tracking-tight text-white">
              BHUPESH{' '}
              <span className="gradient-text-purple-pink">INDURKAR</span>
            </h1>

            <p className="text-xs sm:text-sm font-mono text-[#A6A0BB] tracking-wider">
              PYTHON • REACT • NODE.JS • FLASK • APPLIED AI
            </p>
          </motion.div>

          {/* Numeric Counter & Terminal Feed */}
          <div className="w-full max-w-md glass-panel rounded-2xl p-4 sm:p-5 border border-white/10 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-left min-w-0">
                <Terminal className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span className="text-[11px] sm:text-xs font-mono text-[#A6A0BB] truncate">
                  {activeStep.log}
                </span>
              </div>
              <span className="text-lg sm:text-xl font-heading font-extrabold tabular-nums gradient-text-purple-pink shrink-0">
                {String(progress).padStart(2, '0')}%
              </span>
            </div>

            {/* Laser Beam Progress Track */}
            <div className="relative h-2 w-full rounded-full bg-white/[0.06] overflow-hidden border border-white/5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#EC4899] to-[#38BDF8] shadow-[0_0_20px_rgba(236,72,153,0.8)] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Live Action Control */}
            <div className="flex items-center justify-between pt-1">
              <span className="text-[10px] font-mono text-[#6D6785] flex items-center gap-1.5">
                <Cpu className="w-3 h-3 text-[#8B5CF6]" />
                {readyToEnter ? 'ALL SYSTEMS OPERATIONAL' : 'BUILDING INTERFACE...'}
              </span>

              <button
                onClick={triggerExit}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full gradient-btn-primary text-xs font-semibold"
              >
                <span>Enter Experience</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Bottom HUD Telemetry Bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.45 }}
          className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-5 sm:px-10 pb-5 sm:pb-7 text-[11px] font-mono text-[#6D6785]"
        >
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            8.58 SGPA (7TH SEM) • B.TECH IT (RTMNU)
          </span>
          <span>6+ INTERNSHIPS • 6 FEATURED SYSTEMS</span>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
