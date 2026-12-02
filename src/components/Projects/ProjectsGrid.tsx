import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, Filter, Info } from 'lucide-react';
import { Github } from '../Icons/SocialIcons';
import { projectsData, Project } from '../../data/projects';
import { ProjectModal } from './ProjectModal';
import { ProjectVisual } from './ProjectVisual';

interface TiltCardProps {
  project: Project;
  onInspect: (project: Project) => void;
  index: number;
}

const BentoProjectCard: React.FC<TiltCardProps> = ({ project, onInspect, index }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const rx = ((py - 50) / 50) * -4.5;
    const ry = ((px - 50) / 50) * 4.5;
    setTilt({ rx, ry, mx: px, my: py });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 0.2s ease-out'
      }}
      className={`group relative flex flex-col justify-between rounded-2xl glass-panel border border-white/10 hover:border-[#8B5CF6]/55 overflow-hidden hover:shadow-[0_20px_50px_rgba(139,92,246,0.18)] ${
        project.bentoSpan || 'col-span-1'
      }`}
    >
      {/* Interactive Cursor Glow Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(450px circle at ${tilt.mx}% ${tilt.my}%, rgba(139, 92, 246, 0.14), transparent 60%)`
        }}
      />

      {/* Top Visual Stage + Body */}
      <div className="relative z-10">
        <div
          className="relative overflow-hidden border-b border-white/10 cursor-pointer"
          onClick={() => onInspect(project)}
        >
          <ProjectVisual project={project} compact />

          {/* Badges Overlay */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
            <span className="px-2.5 py-1 rounded-md text-[10px] font-mono font-semibold tracking-wide bg-[#070611]/85 backdrop-blur-md text-[#38BDF8] border border-[#38BDF8]/35">
              {project.category}
            </span>
            {project.liveDemoUrl && (
              <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/20 backdrop-blur-md text-emerald-400 border border-emerald-500/40">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live
              </span>
            )}
          </div>
        </div>

        {/* Details Body */}
        <div className="p-6">
          <h3 className="text-xl font-heading font-bold text-white group-hover:text-[#38BDF8] transition-colors mb-1.5">
            {project.title}
          </h3>
          <p className="text-xs font-mono text-[#A78BFA] mb-3">
            {project.tagline}
          </p>
          <p className="text-[#A6A0BB] text-sm line-clamp-3 mb-4 leading-relaxed">
            {project.description}
          </p>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 4).map((tech, idx) => (
              <span
                key={idx}
                className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-white/[0.04] border border-white/10 text-white/85"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-white/[0.04] border border-white/10 text-[#A6A0BB]">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="relative z-10 px-6 pb-5 pt-3 flex items-center justify-between border-t border-white/10">
        <button
          onClick={() => onInspect(project)}
          className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#A6A0BB] hover:text-white transition-colors"
        >
          <Info className="w-3.5 h-3.5 text-[#8B5CF6]" />
          View Details
        </button>

        <div className="flex items-center gap-2">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/10 text-[#A6A0BB] hover:text-white border border-white/10 transition-colors"
            title="Inspect GitHub Code"
          >
            <Github className="w-4 h-4" />
          </a>

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#8B5CF6]/20 hover:bg-[#8B5CF6]/35 text-[#A78BFA] hover:text-white border border-[#8B5CF6]/40 text-xs font-mono font-semibold transition-all"
              title="Open Live Application"
            >
              Live Demo <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export const ProjectsGrid: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = ['All', 'Full-Stack', 'AI / ML', 'Enterprise', 'Institutional'];

  const filteredProjects = selectedCategory === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-semibold tracking-wider text-[#A78BFA] bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#EC4899]" />
              PORTFOLIO OF ENGINEERING WORK
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-white tracking-tight">
              Featured <span className="gradient-text-purple-pink">Projects</span>
            </h2>
            <p className="mt-3 text-[#A6A0BB] max-w-xl text-base sm:text-lg">
              Scalable backend architectures, interactive full-stack web apps, and RAG-grounded AI applications.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-[#6D6785] hidden sm:flex items-center gap-1.5 mr-1">
              <Filter className="w-3.5 h-3.5" /> Filter:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium transition-all duration-200 ${
                  selectedCategory === cat
                    ? 'gradient-btn-primary text-white shadow-[0_0_20px_rgba(139,92,246,0.45)]'
                    : 'bg-white/[0.04] text-[#A6A0BB] hover:text-white hover:bg-white/10 border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <BentoProjectCard
              key={project.id}
              project={project}
              index={idx}
              onInspect={setActiveProject}
            />
          ))}
        </div>

        {/* Project Modal */}
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      </div>
    </section>
  );
};
