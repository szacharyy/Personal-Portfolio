import React from 'react';
import { motion } from 'framer-motion';
import { Download, GraduationCap, Heart, Laptop } from 'lucide-react';
import profileImg from '../assets/profile.jpg';

export const About: React.FC = () => {

  const facts = [
    { icon: GraduationCap, label: 'Education', value: 'Isabela State University', sub: 'BS Information Technology' },
    { icon: Laptop, label: 'Focus', value: 'Web Development', sub: 'Frontend & UI/UX' },
    { icon: Heart, label: 'Interests', value: 'Cats, Reading, Nature', sub: 'Life outside the screen' },
  ];

  return (
    <div className="py-4">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-20"
      >
        <p className="text-xs tracking-widest uppercase text-purple-400/70 font-medium mb-3">Who I Am</p>
        <h1 className="text-4xl md:text-5xl font-extrabold text-foreground">
          About Me
        </h1>
      </motion.div>

      {/* Bio Section */}
      <div className="grid md:grid-cols-5 gap-12 lg:gap-20 items-center mb-24">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="md:col-span-3 space-y-5 text-foreground/50 leading-relaxed text-base"
        >
          <p className="text-foreground/80 text-lg leading-relaxed">
            Hi, I'm <span className="text-foreground font-semibold">Seth Zachary Tinaza</span>, an aspiring web developer with a passion for building things on the internet.
          </p>
          <p>
            My journey into web development began when I started customizing Tumblr themes, where experimenting with HTML and CSS sparked my curiosity and love for creating websites.
          </p>
          <p>
            I graduated from <span className="text-foreground/70 font-medium">Isabela State University</span>, where I developed a solid foundation in technology and continued growing my skills in web development. As I continue learning, I'm excited to improve my craft and build meaningful digital experiences.
          </p>
          <p>
            Outside of coding, I enjoy spending time with my cats, reading, and exploring nature, which helps me stay creative and inspired.
          </p>

          <div className="pt-2">
            <motion.a
              href="/resume.pdf"
              download="Seth_Zachary_Tinaza_Resume.pdf"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 hover:bg-purple-500/20 hover:border-purple-500/40 text-purple-400 font-medium text-sm transition-all duration-200"
            >
              <Download size={16} />
              Download Resume
            </motion.a>
          </div>
        </motion.div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="md:col-span-2 flex justify-center md:justify-end"
        >
          <div className="relative">
            {/* Glow behind the image */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-700/30 to-amber-600/15 rounded-3xl blur-2xl scale-110" />
            <div className="relative w-64 h-80 md:w-72 md:h-96 rounded-3xl overflow-hidden border border-white/10">
              <img
                src={profileImg}
                alt="Seth Zachary Tinaza"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Quick Facts */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-24">
        {facts.map((fact, i) => (
          <motion.div
            key={fact.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            whileHover={{ y: -4 }}
            className="p-6 rounded-2xl bg-white/3 border border-white/8 hover:border-purple-500/20 hover:bg-white/5 transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-4">
              <fact.icon size={20} />
            </div>
            <p className="text-[11px] uppercase tracking-wider font-medium text-foreground/30 mb-1">{fact.label}</p>
            <p className="font-semibold text-foreground text-sm mb-0.5">{fact.value}</p>
            <p className="text-xs text-foreground/30">{fact.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* What I'm working on */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl bg-gradient-to-br from-purple-500/8 to-amber-500/5 border border-purple-500/10 p-8"
      >
        <p className="text-xs tracking-widest uppercase text-purple-400/70 font-medium mb-2">Right Now</p>
        <h2 className="text-xl font-bold text-foreground mb-3">Currently Focused On</h2>
        <ul className="space-y-2 text-foreground/50 text-sm leading-relaxed">
          <li className="flex items-start gap-2">
            <span className="text-purple-400 mt-0.5">→</span>
            Deepening my skills in React, TypeScript, and modern web tooling
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-400 mt-0.5">→</span>
            Building real-world projects to grow my portfolio
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-400 mt-0.5">→</span>
            Learning about backend development and full-stack architecture
          </li>
        </ul>
      </motion.div>
    </div>
  );
};
