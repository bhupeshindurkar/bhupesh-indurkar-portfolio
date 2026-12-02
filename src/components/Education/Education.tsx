import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

export const EducationSection: React.FC = () => {
  const educationTimeline = [
    {
      degree: "B.Tech in Information Technology",
      institution: "Tulsiramji Gaikwad-Patil College of Engineering and Technology, Nagpur",
      university: "Rashtrasant Tukadoji Maharaj Nagpur University (RTMNU)",
      period: "2023 - 2027 (Expected)",
      score: "8.58 / 10.00 SGPA",
      scoreLabel: "7th Sem Current (6th Sem: 9.50 SGPA)",
      details: "Focusing on full-stack engineering, Python & Node.js backend APIs, database management systems, and applied AI solutions.",
      badge: "Merit Distinction",
      isCurrent: true
    },
    {
      degree: "Higher Secondary Certificate (HSC - 12th)",
      institution: "Municipal College, Pauni",
      university: "Maharashtra State Board",
      period: "Completed",
      score: "Science Stream",
      scoreLabel: "PCM + Computer Fundamentals",
      details: "Completed higher secondary foundation in Physics, Chemistry, and Mathematics prior to B.Tech engineering.",
      badge: "Completed",
      isCurrent: false
    },
    {
      degree: "Secondary School Certificate (SSC - 10th)",
      institution: "Vikas High School, Pauni",
      university: "Maharashtra State Board",
      period: "Completed",
      score: "75.60%",
      scoreLabel: "First Class with Distinction",
      details: "Built strong analytical fundamentals in science, mathematics, and computing.",
      badge: "First Class",
      isCurrent: false
    }
  ];

  return (
    <section id="education" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-[#38BDF8]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#38BDF8]/10 border border-[#38BDF8]/30 text-[#38BDF8] text-xs font-mono font-semibold uppercase tracking-widest mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight">
            Education &amp; <span className="gradient-text-blue-purple">Academic Records</span>
          </h2>
          <p className="text-[#A6A0BB] mt-4 text-base sm:text-lg">
            Consistent academic performance across Information Technology and engineering fundamentals.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-6">
          {educationTimeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className={`glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8 border-l-4 ${
                item.isCurrent ? 'border-l-[#8B5CF6]' : 'border-l-white/20'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h3 className="text-xl font-heading font-bold text-white">{item.degree}</h3>
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold tracking-wide ${
                      item.isCurrent ? 'bg-[#8B5CF6]/20 text-[#A78BFA] border border-[#8B5CF6]/40' : 'bg-white/10 text-white/80'
                    }`}>
                      {item.badge}
                    </span>
                  </div>
                  <div className="text-sm font-medium text-[#38BDF8] mt-1">{item.institution}</div>
                  <div className="text-xs text-[#A6A0BB] mt-0.5">{item.university}</div>
                </div>

                <div className="sm:text-right shrink-0">
                  <div className="text-xl font-heading font-extrabold gradient-text-purple-pink">
                    {item.score}
                  </div>
                  <div className="text-xs text-[#6D6785] font-mono mt-0.5">{item.scoreLabel}</div>
                </div>
              </div>

              <p className="text-sm text-[#A6A0BB] leading-relaxed mb-4">
                {item.details}
              </p>

              <div className="flex items-center gap-4 text-xs text-[#6D6785] font-mono pt-3 border-t border-white/10">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#8B5CF6]" />
                  {item.period}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#EC4899]" />
                  Pauni / Nagpur, Maharashtra
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export const Education = EducationSection;
