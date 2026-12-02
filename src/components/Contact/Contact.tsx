import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Phone,
  Send,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Copy,
  Check
} from 'lucide-react';
import { Github, Linkedin } from '../Icons/SocialIcons';
import { personalProfile } from '../../data/profile';
import { submitContactMessage, ContactSubmission } from '../../services/supabase';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactSubmission>({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: ''
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setStatusMessage('Please fill in your Full Name, Email Address, and Message.');
      return;
    }

    if (!emailRegex.test(formData.email.trim())) {
      setStatus('error');
      setStatusMessage('Please provide a valid email address.');
      return;
    }

    setStatus('loading');
    setStatusMessage('');

    try {
      const res = await submitContactMessage(formData);
      if (res.success) {
        setStatus('success');
        setStatusMessage(res.message);
        setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
      } else {
        setStatus('error');
        setStatusMessage(res.message);
      }
    } catch {
      setStatus('error');
      setStatusMessage('Network error while dispatching message. Please email bhupeshindurkar6@gmail.com directly.');
    }
  };

  return (
    <section id="contact" className="py-24 relative bg-[#100C1C]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-semibold tracking-wider text-[#A78BFA] bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 mb-4">
            <MessageSquare className="w-3.5 h-3.5 text-[#EC4899]" />
            CONNECT &amp; COLLABORATE
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-white tracking-tight">
            Get In <span className="gradient-text-purple-pink">Touch</span>
          </h2>
          <p className="mt-4 text-[#A6A0BB] text-base sm:text-lg">
            Looking for a dedicated Full-Stack Developer or Software Engineering Intern? Send a message directly below.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">

          {/* Left Column: Direct Info & Availability */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-6">

              {/* Availability Badge Card */}
              <div className="p-6 rounded-2xl glass-panel border border-emerald-500/35 bg-emerald-500/[0.04]">
                <div className="flex items-center gap-3 mb-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                  </span>
                  <h3 className="font-heading font-bold text-white text-base">
                    Actively Seeking Opportunities
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#A6A0BB] leading-relaxed">
                  Open to Full-Stack Software Engineer roles, Python / Node.js backend engineering, and high-growth internships.
                </p>
              </div>

              {/* Verified Contact Channels */}
              <div className="p-6 rounded-2xl glass-panel space-y-4">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#6D6785]">
                  Verified Contact Channels
                </h4>

                {/* Email Row with Copy */}
                <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#8B5CF6]/45 transition-all group">
                  <a href={`mailto:${personalProfile.email}`} className="flex items-center gap-3.5 min-w-0">
                    <div className="p-2.5 rounded-xl bg-[#8B5CF6]/20 text-[#A78BFA] shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-mono text-[#6D6785]">Email Address</span>
                      <span className="text-sm font-medium text-white group-hover:text-[#38BDF8] transition-colors truncate block">
                        {personalProfile.email}
                      </span>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(personalProfile.email, 'email')}
                    className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/10 text-[#A6A0BB] hover:text-white transition-colors shrink-0"
                    title="Copy Email"
                  >
                    {copiedField === 'email' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone Row with Copy */}
                <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#EC4899]/45 transition-all group">
                  <a href={`tel:${personalProfile.phone}`} className="flex items-center gap-3.5 min-w-0">
                    <div className="p-2.5 rounded-xl bg-[#EC4899]/20 text-[#EC4899] shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-mono text-[#6D6785]">Phone / WhatsApp</span>
                      <span className="text-sm font-medium text-white group-hover:text-[#EC4899] transition-colors">
                        {personalProfile.phone}
                      </span>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(personalProfile.phone, 'phone')}
                    className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/10 text-[#A6A0BB] hover:text-white transition-colors shrink-0"
                    title="Copy Phone"
                  >
                    {copiedField === 'phone' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Location Row */}
                <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className="p-2.5 rounded-xl bg-[#38BDF8]/20 text-[#38BDF8] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-mono text-[#6D6785]">Current Location</span>
                    <span className="text-sm font-medium text-white">
                      {personalProfile.location} (PIN {personalProfile.pinCode})
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Profiles */}
              <div className="p-6 rounded-2xl glass-panel">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#6D6785] mb-4">
                  Professional Profiles
                </h4>
                <div className="flex items-center gap-3">
                  <a
                    href={personalProfile.socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 glass-btn-secondary flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-white font-mono text-xs"
                  >
                    <Github className="w-4 h-4 text-[#A78BFA]" />
                    GitHub
                  </a>
                  <a
                    href={personalProfile.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 glass-btn-secondary flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-white font-mono text-xs"
                  >
                    <Linkedin className="w-4 h-4 text-[#38BDF8]" />
                    LinkedIn
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Dual-Sync Secure Inbound Form */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-10 rounded-3xl glass-panel relative overflow-hidden">
              <div className="absolute -top-20 -right-20 w-72 h-72 bg-[#8B5CF6]/15 rounded-full blur-3xl pointer-events-none" />

              <h3 className="text-2xl font-heading font-bold text-white mb-2">
                Send a Direct Message
              </h3>
              <p className="text-[#A6A0BB] text-sm mb-7">
                Protected against spam and synced directly to Bhupesh&apos;s inbox &amp; cloud storage.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                {/* Hidden Honeypot Anti-Spam Input */}
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-mono text-[#A6A0BB] mb-2">
                      Full Name <span className="text-[#EC4899]">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Recruiter / Engineering Lead"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-[#6D6785] focus:outline-none focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] text-base sm:text-sm transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#A6A0BB] mb-2">
                      Email Address <span className="text-[#EC4899]">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-[#6D6785] focus:outline-none focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] text-base sm:text-sm transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#A6A0BB] mb-2">
                    Subject / Topic
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Full-Stack Developer Interview / Project"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-[#6D6785] focus:outline-none focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] text-base sm:text-sm transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#A6A0BB] mb-2">
                    Message <span className="text-[#EC4899]">*</span>
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share role details, tech stack, or technical inquiry..."
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-[#6D6785] focus:outline-none focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] text-base sm:text-sm transition-all resize-none"
                  />
                </div>

                {/* Status Feedback */}
                {status === 'success' && (
                  <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/35 flex items-center gap-3 text-emerald-300 text-sm">
                    <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" />
                    <span>{statusMessage}</span>
                  </div>
                )}

                {status === 'error' && (
                  <div className="p-4 rounded-xl bg-rose-500/15 border border-rose-500/35 flex items-center gap-3 text-rose-300 text-sm">
                    <AlertCircle className="w-5 h-5 shrink-0 text-rose-400" />
                    <span>{statusMessage}</span>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="gradient-btn-primary w-full py-3.5 px-6 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Dispatching Inbound Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Inbound Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
