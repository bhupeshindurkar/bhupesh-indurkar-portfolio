import React from 'react';
import { motion } from 'framer-motion';
import { User, Award, Code, Compass, Target, GraduationCap } from 'lucide-react';
import { profileData } from '../../data/profile';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#8B5CF6]/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 text-[#A78BFA] text-xs font-mono font-semibold uppercase tracking-widest mb-3">
            <User className="w-3.5 h-3.5" />
            <span>Who I Am</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight">
            Engineering Mindset &amp; <span className="gradient-text-purple-pink">Background</span>
          </h2>
          <p className="text-[#A6A0BB] mt-4 text-base sm:text-lg">
            Dedicated full-stack engineer driven by clean architectural patterns, continuous learning, and crafting scalable software systems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Left Story Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass-panel rounded-3xl p-8 sm:p-10 flex flex-col justify-between border-t-2 border-t-[#8B5CF6]"
          >
            <div>
              <h3 className="text-2xl font-heading font-bold text-white mb-6 flex items-center gap-3">
                <Compass className="w-6 h-6 text-[#EC4899]" />
                My Developer Journey
              </h3>

              <div className="space-y-4 text-[#A6A0BB] text-base leading-relaxed">
                {profileData.extendedBio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Academic Spotlight Bar */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/[0.03] p-5 rounded-2xl border border-white/10">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#8B5CF6] to-[#38BDF8] flex items-center justify-center text-white font-bold shadow-md shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-heading font-bold text-white">B.Tech in Information Technology</div>
                  <div className="text-xs text-[#A6A0BB]">TGPCET, Nagpur University (Expected 2027)</div>
                </div>
              </div>
              <div className="sm:text-right shrink-0">
                <div className="text-2xl font-heading font-black gradient-text-purple-pink leading-none">
                  {profileData.education.sgpa}
                </div>
                <div className="text-[11px] font-mono text-[#38BDF8] font-semibold tracking-wider uppercase mt-1">
                  7TH SEM SGPA (6TH SEM: 9.50)
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Highlight Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            {[
              {
                icon: <Code className="w-5 h-5" />,
                accent: 'bg-[#8B5CF6]/20 border-[#8B5CF6]/40 text-[#A78BFA]',
                title: 'Clean Code & Design Patterns',
                desc: 'Writing modular, testable software grounded in Object-Oriented principles and RESTful API standards.'
              },
              {
                icon: <Target className="w-5 h-5" />,
                accent: 'bg-[#EC4899]/20 border-[#EC4899]/40 text-[#EC4899]',
                title: 'Problem-Solving Approach',
                desc: 'Breaking down complex requirements into normalized relational/NoSQL schemas and maintainable backend services.'
              },
              {
                icon: <Award className="w-5 h-5" />,
                accent: 'bg-[#38BDF8]/20 border-[#38BDF8]/40 text-[#38BDF8]',
                title: 'Applied AI & Innovation',
                desc: 'Engineering Retrieval-Augmented Generation (RAG) workflows and Gemini API assistants with domain grounding.'
              }
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="glass-panel glass-panel-hover rounded-2xl p-6"
              >
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 ${card.accent}`}>
                  {card.icon}
                </div>
                <h4 className="text-lg font-heading font-bold text-white mb-2">{card.title}</h4>
                <p className="text-sm text-[#A6A0BB] leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
