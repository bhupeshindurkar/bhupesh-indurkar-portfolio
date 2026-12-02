import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  X,
  Send,
  Sparkles,
  Image as ImageIcon,
  Download,
  ExternalLink,
  RefreshCw,
  User,
  Maximize2,
  Minimize2,
  Loader2
} from 'lucide-react';
import { personalProfile } from '../../data/profile';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  imageUrl?: string;
}

const GeneratedImageCard: React.FC<{ imageUrl: string }> = ({ imageUrl }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="mt-3 rounded-xl overflow-hidden border border-[#38BDF8]/40 bg-black/60 relative">
      {!loaded && (
        <div className="h-44 flex flex-col items-center justify-center gap-2 text-xs font-mono text-[#38BDF8] bg-[#0B0917]">
          <Loader2 className="w-5 h-5 animate-spin text-[#EC4899]" />
          <span>Rendering AI Artwork...</span>
        </div>
      )}
      <img
        src={imageUrl}
        alt="AI generated artwork"
        onLoad={() => setLoaded(true)}
        className={`w-full h-auto object-cover max-h-60 transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0 h-0'}`}
        loading="lazy"
      />
      <div className="p-2.5 bg-[#0E0B1F]/95 flex items-center justify-between text-[11px] font-mono border-t border-white/10">
        <span className="text-[#38BDF8] flex items-center gap-1.5">
          <ImageIcon className="w-3.5 h-3.5" /> AI Generated Visual
        </span>
        <div className="flex items-center gap-1.5">
          <a
            href={imageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
            title="Open Full Image"
          >
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={imageUrl}
            download="bhupesh-ai-visual.jpg"
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
            title="Download Image"
          >
            <Download className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [input, setInput] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);

  const initialBotMessage: Message = {
    id: 'welcome-msg',
    sender: 'bot',
    text: `Hello! I'm Bhupesh's AI Assistant.\n\nAsk me anything about Bhupesh's Python, Node.js & React projects, 8.58 SGPA (7th Sem) academic record, or his 6 verified internships.\n\nYou can also ask me to generate any tech/portfolio visual live — e.g. "generate image of futuristic developer workspace"!`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };

  const [messages, setMessages] = useState<Message[]>([initialBotMessage]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const quickPrompts = [
    "Generate futuristic developer desk image",
    "What projects has Bhupesh built?",
    "Tell me about his 6 internships",
    "What is his tech stack?",
    "How to hire or contact Bhupesh?"
  ];

  const generateAIResponse = (userPrompt: string): { replyText: string; imageUrl?: string } => {
    const lower = userPrompt.toLowerCase();

    const isImageRequest =
      lower.includes('image') ||
      lower.includes('generate') ||
      lower.includes('draw') ||
      lower.includes('photo') ||
      lower.includes('picture') ||
      lower.includes('visual') ||
      lower.includes('bana') ||
      lower.includes('art');

    if (isImageRequest) {
      let promptTopic = userPrompt
        .replace(/generate image of/i, '')
        .replace(/generate an image of/i, '')
        .replace(/generate/i, '')
        .replace(/image bana do/i, '')
        .replace(/draw/i, '')
        .replace(/photo of/i, '')
        .replace(/picture of/i, '')
        .trim();

      if (!promptTopic || promptTopic.length < 3) {
        promptTopic = 'futuristic neon glassmorphism software developer workspace with holographic code monitors';
      }

      const seed = Math.floor(Math.random() * 1_000_000);
      const safePrompt = encodeURIComponent(`ultra detailed digital concept art, 8k, ${promptTopic}`);
      const imageUrl = `https://image.pollinations.ai/prompt/${safePrompt}?width=800&height=500&nologo=true&seed=${seed}&model=flux`;

      return {
        replyText: `Generated AI visual for: "${promptTopic}". You can preview or download it below:`,
        imageUrl
      };
    }

    if (lower.includes('project') || lower.includes('work') || lower.includes('zeniva') || lower.includes('careerhub')) {
      return {
        replyText: `Bhupesh has built 6 featured engineering systems:\n\n1. ZENIVA — AYURVEDIC AI: Gemini API + RAG clinical classification.\n2. CAREERHUB PRO: Live MERN recruitment portal deployed on Vercel.\n3. STUDENT MANAGEMENT SYSTEM: Full CRUD + automated AI CA grading.\n4. SMART CLASSROOM MANAGEMENT: Python + SQLite attendance utility.\n5. ENERGY CONSUMPTION PREDICTION: ML regression forecasting (R² > 0.91).\n6. IT DEPARTMENT WEBSITE: Live TGPCET institutional portal.`
      };
    }

    if (lower.includes('skill') || lower.includes('stack') || lower.includes('python') || lower.includes('react') || lower.includes('node') || lower.includes('tech')) {
      return {
        replyText: `Core Technical Stack:\n\n• Languages: Python, C++, JavaScript (ES6+), SQL\n• Backend: Node.js, Express.js, Flask, Django, REST APIs, JWT\n• Frontend: React.js, Tailwind CSS, HTML5, CSS3\n• Databases: MySQL, MongoDB, PostgreSQL, Supabase, SQLite\n• AI & ML: Gemini API, RAG Pipelines, Scikit-Learn\n• Tools: Git, GitHub, Docker, Postman, VS Code, Vercel`
      };
    }

    if (lower.includes('experience') || lower.includes('intern') || lower.includes('company') || lower.includes('codec') || lower.includes('skillcraft') || lower.includes('codealpha')) {
      return {
        replyText: `Bhupesh has 6 verified internships & national training credentials:\n\n1. Codec Technologies Pvt. Ltd. — Full Stack Developer Intern (Jan 2026)\n2. SkillCraft Technology — Software Development Intern (Jan 2026)\n3. CodeAlpha — Artificial Intelligence Intern (Sep–Oct 2025)\n4. InternPe — Web Development Intern (Sep–Oct 2025)\n5. Edunet Foundation × AICTE × Shell — Green Skills & AI (Jul 2025)\n6. AICTE–EduSkills (AWS Academy) — Data Engineering Intern (Jan–Mar 2025)\n\nClick "View Certificate" on any card to inspect the original credential!`
      };
    }

    if (lower.includes('education') || lower.includes('college') || lower.includes('sgpa') || lower.includes('cgpa') || lower.includes('nptel')) {
      return {
        replyText: `Academic Record:\n\n• Degree: B.Tech in Information Technology\n• Institution: Tulsiramji Gaikwad-Patil College of Engineering and Technology (TGPCET), RTMNU Nagpur\n• Graduating: 2027\n• 7th Semester Pointer: 8.58 / 10.00 SGPA\n• 6th Semester Pointer: 9.50 / 10.00 SGPA\n• Honors: IIT Roorkee Elite NPTEL Certification (73%)`
      };
    }

    if (lower.includes('contact') || lower.includes('email') || lower.includes('hire') || lower.includes('phone') || lower.includes('reach')) {
      return {
        replyText: `Connect with Bhupesh directly:\n\n• Email: ${personalProfile.email}\n• Phone: ${personalProfile.phone}\n• LinkedIn: ${personalProfile.socialLinks.linkedin}\n• GitHub: ${personalProfile.socialLinks.github}\n• Location: Pauni / Nagpur, Maharashtra, India`
      };
    }

    if (lower.includes('resume') || lower.includes('cv') || lower.includes('download')) {
      return {
        replyText: `Click the "Resume" button in the top navigation bar or the "Download Resume" CTA in the Hero section to download Bhupesh's latest official PDF resume.`
      };
    }

    return {
      replyText: `Bhupesh Indurkar is a Full Stack Developer (8.58 SGPA in 7th Sem, B.Tech IT '27) specializing in React, Node.js, Python, Flask/Django, and RAG/Gemini AI applications. Ask me about his projects, 6 internships, tech stack, or say "generate image of..." to create an AI visual!`
    };
  };

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = generateAIResponse(query);
      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: response.replyText,
        imageUrl: response.imageUrl,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 550);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      
      {/* Floating Trigger Button */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-3 px-4 py-3.5 rounded-full gradient-btn-primary shadow-[0_0_30px_rgba(139,92,246,0.55)]"
          aria-label="Open AI Assistant"
        >
          <div className="relative">
            <Bot className="w-5 h-5 text-white" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#070611]" />
          </div>
          <span className="font-heading font-semibold text-xs sm:text-sm tracking-wide">
            Bhupesh AI Bot
          </span>
          <Sparkles className="w-4 h-4 text-[#38BDF8] group-hover:rotate-12 transition-transform" />
        </motion.button>
      )}

      {/* Animated Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className={`flex flex-col glass-panel border border-white/15 rounded-3xl shadow-[0_25px_70px_rgba(0,0,0,0.85)] overflow-hidden ${
              isExpanded
                ? 'fixed inset-3 sm:inset-10 z-[90] max-w-none max-h-none'
                : 'w-[calc(100vw-2rem)] sm:w-[410px] h-[76dvh] sm:h-[560px] max-h-[82dvh]'
            }`}
          >
            {/* Header */}
            <div className="p-4 bg-[#0B0917]/95 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative p-2 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#EC4899] text-white shadow-md">
                  <Bot className="w-5 h-5" />
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0B0917]" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-white text-sm flex items-center gap-2">
                    Bhupesh AI Assistant
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-[#8B5CF6]/20 text-[#A78BFA] border border-[#8B5CF6]/40">
                      AI + Art
                    </span>
                  </h3>
                  <p className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Portfolio Q&amp;A + Image Gen
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 text-[#A6A0BB]">
                <button
                  onClick={() => setMessages([initialBotMessage])}
                  className="p-1.5 rounded-lg hover:bg-white/10 hover:text-white transition-colors"
                  title="Reset Chat"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="p-1.5 rounded-lg hover:bg-white/10 hover:text-white transition-colors hidden sm:block"
                  title={isExpanded ? 'Collapse' : 'Expand'}
                >
                  {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/10 hover:text-white transition-colors"
                  title="Close Assistant"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages Thread */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#070611]/75">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender === 'bot' && (
                    <div className="w-7 h-7 rounded-lg bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-[#A78BFA] flex items-center justify-center shrink-0 mt-1">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-[13px] leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] text-white rounded-br-none shadow-md'
                        : 'bg-white/[0.05] border border-white/10 text-white/95 rounded-bl-none'
                    }`}
                  >
                    <div className="whitespace-pre-line">{msg.text}</div>

                    {msg.imageUrl && <GeneratedImageCard imageUrl={msg.imageUrl} />}

                    <span className="block text-[9px] font-mono opacity-60 text-right mt-1.5">
                      {msg.timestamp}
                    </span>
                  </div>

                  {msg.sender === 'user' && (
                    <div className="w-7 h-7 rounded-lg bg-[#EC4899]/20 border border-[#EC4899]/40 text-[#EC4899] flex items-center justify-center shrink-0 mt-1">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2 text-[#A6A0BB] text-xs font-mono">
                  <div className="w-7 h-7 rounded-lg bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-[#A78BFA] flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] animate-ping" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EC4899] animate-ping" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] animate-ping" />
                    <span className="text-[11px] ml-1">Synthesizing...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="px-3 py-2 bg-[#0B0917]/90 border-t border-white/10 overflow-x-auto flex gap-1.5 no-scrollbar">
              {quickPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(prompt)}
                  className="px-2.5 py-1 rounded-lg text-[10px] font-mono whitespace-nowrap bg-white/[0.05] hover:bg-[#8B5CF6]/25 hover:text-white text-[#A6A0BB] border border-white/10 transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 bg-[#0B0917]/95 border-t border-white/10 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Bhupesh or 'generate image of...'"
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-[#6D6785] text-base sm:text-sm focus:outline-none focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] transition-all"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="p-2.5 rounded-xl gradient-btn-primary text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
