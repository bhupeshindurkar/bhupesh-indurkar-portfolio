import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  BrainCircuit,
  Terminal,
  Sparkles
} from 'lucide-react';
import { skillsData, SkillCategory } from '../../data/skills';

const iconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-5 h-5 text-[#A78BFA]" />,
  Layout: <Layout className="w-5 h-5 text-[#EC4899]" />,
  Server: <Server className="w-5 h-5 text-[#38BDF8]" />,
  Database: <Database className="w-5 h-5 text-emerald-400" />,
  Wrench: <Wrench className="w-5 h-5 text-amber-400" />,
  BrainCircuit: <BrainCircuit className="w-5 h-5 text-fuchsia-400" />
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 relative bg-[#100C1C]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-semibold tracking-wider text-[#38BDF8] bg-[#38BDF8]/10 border border-[#38BDF8]/30 mb-4">
            <Terminal className="w-3.5 h-3.5" />
            CORE CAPABILITIES &amp; STACK
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-white tracking-tight">
            Technical <span className="gradient-text-purple-pink">Proficiencies</span>
          </h2>
          <p className="mt-4 text-[#A6A0BB] text-base sm:text-lg">
            A structured technical stack spanning enterprise backend services, fluid reactive frontends, relational &amp; NoSQL databases, and applied AI engineering.
          </p>
        </motion.div>

        {/* 6 Category Skill Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((category: SkillCategory, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="p-6 rounded-2xl glass-panel glass-panel-hover flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-white/[0.05] border border-white/10 group-hover:scale-110 group-hover:border-[#8B5CF6]/40 transition-all">
                    {iconMap[category.iconName] || <Sparkles className="w-5 h-5 text-[#8B5CF6]" />}
                  </div>
                  <span className="text-[11px] font-mono text-[#6D6785]">
                    {category.skills.length} competencies
                  </span>
                </div>

                <h3 className="text-xl font-heading font-bold text-white mb-2 group-hover:text-[#38BDF8] transition-colors">
                  {category.title}
                </h3>
                <p className="text-[#A6A0BB] text-xs sm:text-sm leading-relaxed mb-6">
                  {category.description}
                </p>
              </div>

              {/* Technology Chips */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                {category.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.04] border border-white/10 text-white/90 hover:bg-[#8B5CF6]/20 hover:border-[#8B5CF6]/45 hover:text-white transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Engineering Standard Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 p-6 sm:p-8 rounded-2xl glass-panel border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-xl bg-gradient-to-br from-[#8B5CF6]/25 to-[#EC4899]/25 border border-[#8B5CF6]/40 text-[#A78BFA] shrink-0">
              <Terminal className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-heading font-bold text-white">
                Engineering Standard &amp; Architectural Focus
              </h4>
              <p className="text-xs sm:text-sm text-[#A6A0BB] mt-1">
                Prioritizing clean layered separation, RESTful API contracts, relational normalization, JWT security, and modular component architecture.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <span className="px-3.5 py-1.5 rounded-xl text-xs font-mono bg-white/[0.04] border border-white/10 text-[#38BDF8]">
              Python &amp; Node.js
            </span>
            <span className="px-3.5 py-1.5 rounded-xl text-xs font-mono bg-white/[0.04] border border-white/10 text-[#EC4899]">
              React &amp; TypeScript
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
