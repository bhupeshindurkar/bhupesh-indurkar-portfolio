import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ExternalLink, Building2, CheckCircle2, Award } from 'lucide-react';
import { experienceData, type Experience as ExperienceItem } from '../../data/experience';

interface ExperienceProps {
  onOpenCertificate?: (certSrc: string, certTitle: string, certOrg?: string) => void;
}

export const ExperienceSection: React.FC<ExperienceProps> = ({ onOpenCertificate }) => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#100C1C]/35">
      
      {/* Ambient background glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#EC4899]/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EC4899]/10 border border-[#EC4899]/30 text-[#EC4899] text-xs font-mono font-semibold uppercase tracking-widest mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career &amp; Internships</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight">
            Industry &amp; <span className="gradient-text-purple-pink">Internship Experience</span>
          </h2>
          <p className="text-[#A6A0BB] mt-4 text-base sm:text-lg">
            Practical engineering experience across 6 verified internships &amp; technical training programs spanning Full-Stack, Artificial Intelligence, and Data Engineering.
          </p>
        </motion.div>

        {/* Timeline Grid */}
        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-4 sm:left-8 top-4 bottom-4 w-0.5 bg-gradient-to-b from-[#8B5CF6] via-[#EC4899] to-[#38BDF8]" />

          <div className="space-y-8">
            {experienceData.map((exp: ExperienceItem, index: number) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="relative pl-12 sm:pl-20 group"
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 sm:left-8 top-6 -translate-x-1/2 w-4 h-4 rounded-full bg-[#070611] border-2 border-[#8B5CF6] group-hover:border-[#EC4899] group-hover:scale-125 transition-all shadow-[0_0_12px_rgba(139,92,246,0.7)]" />

                {/* Experience Glass Card */}
                <div className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xl font-heading font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                          {exp.role}
                        </h3>
                        {exp.badge && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#8B5CF6]/15 border border-[#8B5CF6]/35 text-[10px] font-mono text-[#A78BFA]">
                            {exp.badge}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-[#EC4899] text-sm font-semibold mt-1.5">
                        <Building2 className="w-4 h-4 shrink-0" />
                        <span>{exp.organization}</span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono text-[#38BDF8]">
                        <Calendar className="w-3.5 h-3.5" />
                        {exp.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#A6A0BB]">
                        <MapPin className="w-3 h-3 text-[#6D6785]" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-5">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-[#A6A0BB] leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#8B5CF6] shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technologies and Certificate Modal Trigger */}
                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-[11px] font-mono text-[#A6A0BB]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {exp.certificatePath && (
                      <button
                        onClick={() => onOpenCertificate && onOpenCertificate(exp.certificatePath!, exp.certificateTitle || exp.organization, exp.certificateOrg || exp.organization)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#38BDF8]/10 hover:bg-[#38BDF8]/20 border border-[#38BDF8]/30 text-xs font-mono font-semibold text-[#38BDF8] hover:text-white transition-all"
                      >
                        <Award className="w-3.5 h-3.5" />
                        <span>View Certificate</span>
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export const Experience = ExperienceSection;
