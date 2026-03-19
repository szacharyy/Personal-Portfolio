import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Database,
  Terminal,
  Zap,
  GitBranch,
  Wind,
  Atom,
  Palette
} from 'lucide-react';

export const TechStack: React.FC = () => {
  const technologies = [
    { name: "HTML", icon: <Code2 size={24} />, description: "Structure" },
    { name: "CSS", icon: <Palette size={24} />, description: "Style" },
    { name: "React", icon: <Atom size={24} />, description: "Frontend" },
    { name: "Tailwind CSS", icon: <Wind size={24} />, description: "Styling" },
    { name: "Node.js", icon: <Terminal size={24} />, description: "Runtime" },
    { name: "Supabase", icon: <Database size={24} />, description: "Backend" },
    { name: "Vite", icon: <Zap size={24} />, description: "Build Tool" },
    { name: "Git", icon: <GitBranch size={24} />, description: "Version Control" },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.9, y: 10 },
    show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4, ease: [0.23, 1, 0.32, 1] as any } }
  };

  return (
    <div className="py-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        className="mb-12"
      >
        <p className="text-xs tracking-[0.2em] uppercase text-purple-400 font-bold mb-3">Expertise</p>
        <h1 className="text-4xl md:text-6xl font-black text-foreground mb-6 tracking-tight">
          Tech Stack
        </h1>
        <p className="text-foreground/60 max-w-lg leading-relaxed text-lg font-medium">
          A curated selection of technologies and tools I master to orchestrate powerful digital solutions.
        </p>
      </motion.div>

      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {technologies.map((tech) => (
          <motion.div
            key={tech.name}
            variants={item}
            whileHover={{ 
              y: -8, 
              backgroundColor: "rgba(128, 0, 0, 0.1)",
              borderColor: "rgba(128, 0, 0, 0.3)",
              transition: { duration: 0.2 }
            }}
            className="group relative flex flex-col items-center justify-center p-8 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-sm transition-all duration-300"
          >
            <div className="mb-4 p-4 rounded-2xl bg-white/5 text-purple-400 group-hover:text-purple-300 group-hover:scale-110 transition-all duration-300">
              {tech.icon}
            </div>
            <h3 className="text-lg font-bold text-foreground mb-1">{tech.name}</h3>
            <span className="text-xs font-semibold text-white/30 uppercase tracking-widest">{tech.description}</span>
            
            {/* Ambient Glow */}
            <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" 
                 style={{ 
                   background: 'radial-gradient(circle at center, rgba(128, 0, 0, 0.1) 0%, transparent 70%)' 
                 }} 
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};
