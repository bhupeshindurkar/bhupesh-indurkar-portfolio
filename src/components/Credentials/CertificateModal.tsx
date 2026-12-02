import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, Download, ExternalLink, X, CheckCircle } from 'lucide-react';

export interface CertificateModalData {
  title: string;
  issuingAuthority: string;
  date?: string;
  credentialId?: string;
  imagePath: string;
  downloadPath?: string;
}

interface CertificateModalProps {
  certificate: CertificateModalData | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (certificate) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  const dlHref = certificate.downloadPath || certificate.imagePath;

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-6 bg-[#070611]/90 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-4xl max-h-[92vh] overflow-hidden glass-panel border border-white/15 rounded-3xl shadow-[0_25px_80px_rgba(0,0,0,0.85)] flex flex-col text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between bg-[#0B0917]/90">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2.5 rounded-xl bg-[#EC4899]/15 border border-[#EC4899]/35 text-[#EC4899] shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-heading font-bold text-white text-base sm:text-lg truncate">
                {certificate.title}
              </h3>
              <p className="text-xs font-mono text-[#38BDF8] truncate">
                {certificate.issuingAuthority}
                {certificate.date ? ` • ${certificate.date}` : ''}
                {certificate.credentialId ? ` • ID: ${certificate.credentialId}` : ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 ml-3">
            <a
              href={dlHref}
              download
              className="p-2.5 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/10 text-[#A6A0BB] hover:text-white transition-colors"
              title="Download Certificate"
            >
              <Download className="w-4 h-4" />
            </a>
            <button
              onClick={onClose}
              className="p-2.5 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/10 text-[#A6A0BB] hover:text-white transition-colors"
              title="Close [ESC]"
              aria-label="Close certificate preview"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* High Definition Image Stage */}
        <div className="flex-1 overflow-auto p-4 sm:p-6 flex items-center justify-center bg-black/65">
          <img
            src={certificate.imagePath}
            alt={certificate.title}
            className="max-h-[65vh] w-auto object-contain rounded-xl border border-white/15 shadow-2xl"
          />
        </div>

        {/* Verified Footer Bar */}
        <div className="p-4 sm:p-5 border-t border-white/10 bg-[#0B0917]/90 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-[#A6A0BB]">
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Authenticated Credential Document • Verified Original Scan</span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={dlHref}
              target="_blank"
              rel="noopener noreferrer"
              className="gradient-btn-primary inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-mono font-semibold text-white"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Open Full Resolution
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
