import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, ExternalLink, CheckCircle2, Layers, Cpu } from 'lucide-react';
import { Github } from '../Icons/SocialIcons';
import { Project } from '../../data/projects';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 bg-[#070611]/85 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-panel border border-white/15 rounded-3xl shadow-[0_25px_80px_rgba(0,0,0,0.85)] p-6 sm:p-8 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-20 p-2 rounded-xl bg-white/5 border border-white/15 text-[#A6A0BB] hover:text-white hover:bg-white/15 transition-colors"
          aria-label="Close project modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Badges */}
        <div className="flex flex-wrap items-center gap-3 mb-3 pr-10">
          <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wide bg-[#8B5CF6]/20 text-[#A78BFA] border border-[#8B5CF6]/40">
            {project.category}
          </span>
          {project.liveDemoUrl && (
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/35">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Live Deployment Available
            </span>
          )}
        </div>

        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-1.5">
          {project.title}
        </h2>
        <p className="text-[#38BDF8] font-mono text-xs sm:text-sm font-medium mb-6">
          {project.tagline}
        </p>

        {/* Interactive / Live Visual Preview */}
        <div className="rounded-2xl overflow-hidden border border-white/10 mb-6 group">
          <ProjectVisual project={project} compact={false} />
        </div>

        {/* Architectural Overview */}
        <div className="mb-6">
          <h3 className="text-xs font-mono uppercase tracking-wider text-[#A6A0BB] mb-2 flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#8B5CF6]" /> Architectural Overview
          </h3>
          <p className="text-[#A6A0BB] leading-relaxed text-sm sm:text-base">
            {project.description}
          </p>
        </div>

        {/* Engineering Highlights */}
        <div className="mb-6">
          <h3 className="text-xs font-mono uppercase tracking-wider text-[#A6A0BB] mb-3 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[#EC4899]" /> Core Engineering &amp; Highlights
          </h3>
          <ul className="space-y-2.5">
            {project.detailedSpecs.map((spec, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-[#A6A0BB]">
                <CheckCircle2 className="w-4 h-4 text-[#8B5CF6] mt-0.5 shrink-0" />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack */}
        <div className="mb-8">
          <h3 className="text-xs font-mono uppercase tracking-wider text-[#A6A0BB] mb-3">
            Technologies &amp; Stack
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg text-xs font-mono bg-white/[0.05] border border-white/10 text-white/90"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Actions Footer */}
        <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-white/10">
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gradient-btn-primary flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold"
            >
              <ExternalLink className="w-4 h-4" />
              Open Live Demo
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-btn-secondary flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold"
          >
            <Github className="w-4 h-4" />
            GitHub Repository
          </a>
          <button
            onClick={onClose}
            className="ml-auto px-4 py-2 text-xs font-mono text-[#A6A0BB] hover:text-white transition-colors"
          >
            Close [ESC]
          </button>
        </div>
      </motion.div>
    </div>
  );
};
