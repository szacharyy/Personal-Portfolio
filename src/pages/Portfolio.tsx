import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '../lib/supabase';
import type { Database } from '../types/supabase';
import { ProjectCard } from '../components/ProjectCard';
import { CertificateCard } from '../components/CertificateCard';

type Project = Database['public']['Tables']['projects']['Row'];
type Certificate = Database['public']['Tables']['certificates']['Row'];

export const Portfolio: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsRes, certsRes] = await Promise.all([
          supabase.from('projects').select('*').order('created_at', { ascending: false }),
          supabase.from('certificates').select('*').order('created_at', { ascending: false })
        ]);

        if (projectsRes.error) throw projectsRes.error;
        if (certsRes.error) throw certsRes.error;

        setProjects(projectsRes.data || []);
        setCertificates(certsRes.data || []);
      } catch (error) {
        console.error('Error fetching portfolio data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const SectionHeader = ({ label, title }: { label: string; title: string }) => (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mb-10"
    >
      <p className="text-xs tracking-widest uppercase text-purple-400/70 font-medium mb-2">{label}</p>
      <h2 className="text-2xl md:text-3xl font-bold text-foreground">{title}</h2>
    </motion.div>
  );

  return (
    <div className="py-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <p className="text-xs tracking-widest uppercase text-purple-400/70 font-medium mb-3">My Work</p>
        <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4">
          Portfolio
        </h1>
        <p className="text-foreground/40 max-w-xl leading-relaxed">
          A curated collection of my projects and certifications. Each one reflects a step forward in my journey as a web developer.
        </p>
      </motion.div>

      {/* Projects Section */}
      <section className="mb-24">
        <SectionHeader label="Selected Work" title="Projects" />
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-72 rounded-2xl bg-white/3 animate-pulse" />
            ))}
          </div>
        ) : projects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 rounded-2xl border border-white/5 bg-white/2">
            <p className="text-foreground/30 text-sm">No projects published yet. Check back soon!</p>
          </div>
        )}
      </section>

      {/* Certificates Section */}
      <section>
        <SectionHeader label="Recognition" title="Certifications" />
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-20 rounded-xl bg-white/3 animate-pulse" />
            ))}
          </div>
        ) : certificates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {certificates.map((cert, i) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
              >
                <CertificateCard certificate={cert} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 rounded-2xl border border-white/5 bg-white/2">
            <p className="text-foreground/30 text-sm">Upload certifications via Supabase to show them here.</p>
          </div>
        )}
      </section>
    </div>
  );
};
