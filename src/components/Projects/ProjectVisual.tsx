import React from 'react';
import { Bot, Sparkles, Database, CalendarCheck2, Activity, Users, ShieldCheck, Globe } from 'lucide-react';
import { Project } from '../../data/projects';

interface ProjectVisualProps {
  project: Project;
  compact?: boolean;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ project, compact = true }) => {
  const heightClass = compact ? 'min-h-[192px] sm:h-52' : 'min-h-[240px] sm:h-72';

  // Real Production Screenshots for Deployed Live Apps
  if (project.id === 'careerhub-pro' || project.id === 'it-department-website') {
    return (
      <div className={`relative w-full ${heightClass} overflow-hidden bg-[#0A0817] flex flex-col`}>
        {/* Mini Browser Window Chrome */}
        <div className="h-7 px-3 bg-white/[0.04] border-b border-white/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-500/80" />
            <span className="w-2 h-2 rounded-full bg-amber-400/80" />
            <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
          </div>
          <div className="px-2.5 py-0.5 rounded bg-black/40 border border-white/10 text-[10px] font-mono text-[#A6A0BB] truncate max-w-[190px] flex items-center gap-1">
            <Globe className="w-2.5 h-2.5 text-[#38BDF8]" />
            {project.liveDemoUrl?.replace('https://', '')}
          </div>
          <div className="w-8" />
        </div>

        <div className="relative flex-1 overflow-hidden">
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0A1B] via-transparent to-transparent opacity-65 pointer-events-none" />
        </div>
      </div>
    );
  }

  // Bespoke Dark Neon Glass UI Mockup: ZENIVA — AYURVEDIC AI
  if (project.id === 'zeniva-ayurvedic-ai') {
    return (
      <div className={`relative w-full ${heightClass} overflow-hidden bg-gradient-to-br from-[#120A28] via-[#0B081B] to-[#081523] p-4 flex flex-col justify-between`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#8B5CF6]/25 border border-[#8B5CF6]/50 flex items-center justify-center text-[#A78BFA]">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] font-heading font-bold text-white leading-tight">ZENIVA RAG ENGINE</div>
              <div className="text-[9px] font-mono text-[#38BDF8]">Gemini API • Knowledge Grounded</div>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-full text-[9px] font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
            Clinical Grounding Active
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 my-2">
          <div className="sm:col-span-5 rounded-xl bg-white/[0.04] border border-white/10 p-2.5 space-y-2">
            <div className="text-[9px] font-mono text-[#A6A0BB] uppercase">Dosha Classification</div>
            {[
              { label: 'Vata', pct: '42%', color: 'bg-[#8B5CF6]' },
              { label: 'Pitta', pct: '36%', color: 'bg-[#EC4899]' },
              { label: 'Kapha', pct: '22%', color: 'bg-[#38BDF8]' }
            ].map((d) => (
              <div key={d.label} className="space-y-1">
                <div className="flex justify-between text-[9px] font-mono text-white/90">
                  <span>{d.label}</span>
                  <span>{d.pct}</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className={`h-full rounded-full ${d.color}`} style={{ width: d.pct }} />
                </div>
              </div>
            ))}
          </div>

          <div className="sm:col-span-7 rounded-xl bg-white/[0.04] border border-[#8B5CF6]/25 p-2.5 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="px-2 py-1 rounded-lg bg-white/[0.05] text-[10px] text-[#A6A0BB]">
                Patient Query: Suggest balancing regimen...
              </div>
              <div className="px-2 py-1.5 rounded-lg bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 text-[10px] text-white/95 flex items-start gap-1.5">
                <Sparkles className="w-3 h-3 text-[#EC4899] shrink-0 mt-0.5" />
                <span>Grounded in Charaka Samhita vector store: Warm herbal regimen recommended.</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[9px] font-mono text-[#38BDF8] pt-1">
              <span>Vector Cosine: 0.94</span>
              <span>0 Hallucination Mode</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Bespoke UI Mockup: STUDENT MANAGEMENT SYSTEM
  if (project.id === 'student-management-system') {
    return (
      <div className={`relative w-full ${heightClass} overflow-hidden bg-gradient-to-br from-[#0F0B21] via-[#0B0917] to-[#170C26] p-4 flex flex-col justify-between`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#EC4899]/20 border border-[#EC4899]/40 flex items-center justify-center text-[#EC4899]">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] font-heading font-bold text-white">ACADEMIC &amp; AI CA PORTAL</div>
              <div className="text-[9px] font-mono text-[#A6A0BB]">MongoDB + REST Auth + CA Grader</div>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-[9px] font-mono text-[#A78BFA]">
            CRUD + RBAC
          </span>
        </div>

        <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5 space-y-2 my-1">
          {[
            { id: 'IT-2027-01', task: 'DBMS CA-1 Submission', status: 'AI Graded: 19/20', badge: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30' },
            { id: 'IT-2027-02', task: 'Python & API Assessment', status: 'AI Graded: 18/20', badge: 'text-[#38BDF8] bg-[#38BDF8]/15 border-[#38BDF8]/30' },
            { id: 'IT-2027-03', task: 'OS Kernel Module', status: 'Verified Record', badge: 'text-[#A78BFA] bg-[#8B5CF6]/20 border-[#8B5CF6]/40' }
          ].map((row) => (
            <div key={row.id} className="flex items-center justify-between px-2 py-1.5 rounded-lg bg-white/[0.03] border border-white/5 text-[10px]">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[#6D6785]">{row.id}</span>
                <span className="text-white/90 font-medium">{row.task}</span>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-[9px] font-mono border ${row.badge}`}>
                {row.status}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-[#A6A0BB]">
          <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3 text-emerald-400" /> Role-Protected APIs</span>
          <span>Auto Rubric Evaluation</span>
        </div>
      </div>
    );
  }

  // Bespoke UI Mockup: SMART CLASSROOM MANAGEMENT
  if (project.id === 'smart-classroom-management') {
    return (
      <div className={`relative w-full ${heightClass} overflow-hidden bg-gradient-to-br from-[#091423] via-[#0B0917] to-[#130C24] p-4 flex flex-col justify-between`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#38BDF8]/20 border border-[#38BDF8]/40 flex items-center justify-center text-[#38BDF8]">
              <CalendarCheck2 className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] font-heading font-bold text-white">CLASSROOM TELEMETRY</div>
              <div className="text-[9px] font-mono text-[#38BDF8]">Python • SQLite Local Engine</div>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded bg-white/[0.06] border border-white/10 text-[9px] font-mono text-white/80 flex items-center gap-1">
            <Database className="w-2.5 h-2.5 text-[#38BDF8]" /> SQLite Sync
          </span>
        </div>

        {/* Attendance Matrix Grid */}
        <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3 space-y-2">
          <div className="flex justify-between text-[10px] font-mono text-[#A6A0BB]">
            <span>Weekly Attendance Heatmap</span>
            <span className="text-emerald-400">92.4% Avg</span>
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {Array.from({ length: 14 }).map((_, i) => (
              <div
                key={i}
                className={`h-4 rounded ${
                  i === 4 || i === 11
                    ? 'bg-[#EC4899]/50 border border-[#EC4899]/40'
                    : i % 3 === 0
                    ? 'bg-[#8B5CF6]/65 border border-[#8B5CF6]/50'
                    : 'bg-emerald-500/45 border border-emerald-500/35'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-[#A6A0BB]">
          <span>CSV / PDF Faculty Export</span>
          <span className="text-[#38BDF8]">Threshold Alert Ready</span>
        </div>
      </div>
    );
  }

  // Bespoke UI Mockup: ENERGY CONSUMPTION PREDICTION
  return (
    <div className={`relative w-full ${heightClass} overflow-hidden bg-gradient-to-br from-[#0B1220] via-[#090714] to-[#1A0B24] p-4 flex flex-col justify-between`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] font-heading font-bold text-white">ML LOAD FORECASTER</div>
            <div className="text-[9px] font-mono text-[#38BDF8]">Random Forest • Gradient Boost</div>
          </div>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-[9px] font-mono text-emerald-400">
          R² = 0.91+
        </span>
      </div>

      {/* SVG Regression Forecast Graph */}
      <div className="rounded-xl bg-white/[0.03] border border-white/10 p-2.5 my-1">
        <svg viewBox="0 0 260 72" className="w-full h-16 overflow-visible">
          <defs>
            <linearGradient id="mlCurveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="50%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <path
            d="M0 58 Q 35 48, 65 36 T 130 28 T 195 18 T 255 12"
            fill="none"
            stroke="url(#mlCurveGrad)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M0 54 Q 40 42, 70 40 T 135 24 T 200 22 T 255 15"
            fill="none"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
        </svg>
      </div>

      <div className="flex items-center justify-between text-[9px] font-mono text-[#A6A0BB]">
        <span>Feature Scaling • Time-Series</span>
        <span className="text-[#EC4899]">kWh Load Analytics</span>
      </div>
    </div>
  );
};
