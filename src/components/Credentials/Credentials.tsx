import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Eye, ShieldCheck, Filter } from 'lucide-react';
import { certificatesData, Certificate } from '../../data/certificates';
import { CertificateModalData } from './CertificateModal';

interface CredentialsProps {
  onSelectCertificate?: (cert: CertificateModalData) => void;
}

export const Credentials: React.FC<CredentialsProps> = ({ onSelectCertificate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const categories = ['All', 'National / Academic', 'Internship', 'Assessment'];

  const filteredCerts = selectedCategory === 'All'
    ? certificatesData
    : certificatesData.filter(c => c.category === selectedCategory);

  const handleInspect = (cert: Certificate) => {
    if (onSelectCertificate) {
      onSelectCertificate({
        title: cert.title,
        issuingAuthority: cert.issuingAuthority,
        date: cert.date,
        credentialId: cert.credentialId,
        imagePath: cert.imagePath,
        downloadPath: cert.downloadPath
      });
    }
  };

  return (
    <section id="credentials" className="py-24 relative">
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
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-semibold tracking-wider text-[#EC4899] bg-[#EC4899]/10 border border-[#EC4899]/30 mb-4">
              <ShieldCheck className="w-3.5 h-3.5" />
              AUTHENTICATED CERTIFICATIONS
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-white tracking-tight">
              Credentials &amp; <span className="gradient-text-purple-pink">Certifications</span>
            </h2>
            <p className="mt-3 text-[#A6A0BB] max-w-xl text-base sm:text-lg">
              Click any credential to inspect the full-resolution verified certificate or download the official document.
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
                    ? 'gradient-btn-primary text-white shadow-[0_0_20px_rgba(236,72,153,0.45)]'
                    : 'bg-white/[0.04] text-[#A6A0BB] hover:text-white hover:bg-white/10 border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCerts.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="group relative rounded-2xl glass-panel glass-panel-hover flex flex-col justify-between overflow-hidden"
            >
              {/* Certificate Preview Box */}
              <div>
                <div
                  className="relative aspect-[4/3] w-full overflow-hidden bg-black/50 border-b border-white/10 cursor-pointer"
                  onClick={() => handleInspect(cert)}
                >
                  <img
                    src={cert.imagePath}
                    alt={cert.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#070611]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl gradient-btn-primary text-white text-xs font-mono font-semibold shadow-lg">
                      <Eye className="w-3.5 h-3.5" /> Inspect HD
                    </span>
                  </div>
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-[#070611]/85 backdrop-blur-md text-[#EC4899] border border-[#EC4899]/35">
                    {cert.category}
                  </span>
                </div>

                {/* Metadata */}
                <div className="p-5">
                  <h3 className="text-base font-heading font-bold text-white group-hover:text-[#EC4899] transition-colors line-clamp-2 mb-1.5">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-mono text-[#38BDF8] mb-2 line-clamp-1">
                    {cert.issuingAuthority}
                  </p>
                  <p className="text-xs text-[#A6A0BB] line-clamp-2 leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="px-5 pb-5 pt-3 border-t border-white/10 flex items-center justify-between">
                <button
                  onClick={() => handleInspect(cert)}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#A6A0BB] hover:text-white transition-colors"
                >
                  <Eye className="w-3.5 h-3.5 text-[#8B5CF6]" />
                  View HD
                </button>

                <a
                  href={cert.downloadPath}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/10 text-white text-xs font-mono transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-[#EC4899]" />
                  Download
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
