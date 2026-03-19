import React from 'react';
import { Github, ExternalLink } from 'lucide-react';
import type { Database } from '../types/supabase';
import { motion } from 'framer-motion';

type Project = Database['public']['Tables']['projects']['Row'];

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group flex flex-col rounded-2xl overflow-hidden bg-white/3 border border-white/8 hover:border-purple-500/20 hover:bg-white/5 transition-all duration-300"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-white/5">
        {project.image_url ? (
          <img
            src={project.image_url}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-mono text-xs tracking-widest uppercase text-foreground/15">No Preview</span>
          </div>
        )}
        {project.featured && (
          <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-400 text-[10px] font-semibold tracking-wide uppercase">
            Featured
          </span>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-base font-bold mb-1.5 text-foreground group-hover:text-purple-300 transition-colors">
          {project.title}
        </h3>
        <p className="text-foreground/40 text-sm mb-4 flex-1 line-clamp-2 leading-relaxed">
          {project.description}
        </p>

        {project.tech_stack && project.tech_stack.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech_stack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-purple-500/8 text-purple-400/80 border border-purple-500/15"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/5">
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium text-foreground/30 hover:text-foreground/70 transition-colors"
            >
              <Github size={14} />
              Source
            </a>
          )}
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium text-purple-400/70 hover:text-purple-400 transition-colors ml-auto"
            >
              Live Demo
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};
