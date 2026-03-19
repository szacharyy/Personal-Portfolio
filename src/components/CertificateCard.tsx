import React from 'react';
import { Award, ExternalLink } from 'lucide-react';
import type { Database } from '../types/supabase';
import { motion } from 'framer-motion';

type Certificate = Database['public']['Tables']['certificates']['Row'];

interface CertificateCardProps {
  certificate: Certificate;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({ certificate }) => {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="flex items-center gap-4 p-4 rounded-2xl bg-white/3 border border-white/8 hover:border-purple-500/20 hover:bg-white/5 transition-all duration-200"
    >
      <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/15 flex items-center justify-center text-purple-400">
        <Award size={18} />
      </div>
      <div className="min-w-0 flex-1">
        <h4 className="text-sm font-semibold text-foreground truncate">{certificate.title}</h4>
        <p className="text-xs text-foreground/35 mt-0.5">{certificate.issuer}</p>
      </div>
      {certificate.image_url && (
        <a
          href={certificate.image_url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0 text-foreground/25 hover:text-purple-400 transition-colors"
        >
          <ExternalLink size={14} />
        </a>
      )}
    </motion.div>
  );
};
