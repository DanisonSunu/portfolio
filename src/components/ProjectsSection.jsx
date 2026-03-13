import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { projects } from '../data/portfolio';

function ProjectCard({ project, index, inView }) {
  const [hovered, setHovered] = useState(false);
  const isPurple = project.accent === 'purple';

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group relative glass-card overflow-hidden cursor-default"
      whileHover={{
        y: -6,
        boxShadow: isPurple
          ? '0 20px 60px rgba(123,47,190,0.35), 0 0 30px rgba(123,47,190,0.2)'
          : '0 20px 60px rgba(0,119,182,0.35), 0 0 30px rgba(0,180,216,0.2)',
      }}
    >
      {/* Top accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 transition-all duration-500"
        style={{
          background: isPurple
            ? 'linear-gradient(90deg, #7B2FBE, #9D4EDD, #00B4D8)'
            : 'linear-gradient(90deg, #0077B6, #00B4D8, #9D4EDD)',
          opacity: hovered ? 1 : 0.5,
          boxShadow: hovered
            ? isPurple ? '0 0 12px rgba(157,78,221,0.8)' : '0 0 12px rgba(0,180,216,0.8)'
            : 'none',
        }}
      />

      {/* Corner decoration */}
      <div className={`absolute top-0 right-0 w-16 h-16 opacity-10 ${isPurple ? 'bg-purple-500' : 'bg-cyan-500'}`}
        style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }}
      />

      <div className="p-7">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono tracking-widest mb-3 ${
              isPurple ? 'text-purple-400 bg-purple-900/30 border border-purple-700/40' : 'text-cyan-400 bg-cyan-900/20 border border-cyan-700/30'
            }`}>
              {project.category}
            </div>
            <h3 className="font-display text-lg font-bold text-white group-hover:text-purple-200 transition-colors leading-tight">
              {project.title}
            </h3>
          </div>
          <span className="text-3xl ml-3 flex-shrink-0">{project.icon}</span>
        </div>

        {/* Description */}
        <p className="font-body text-sm text-purple-100/55 leading-relaxed mb-6">
          {project.description}
        </p>

        {/* Features */}
        <div className="grid grid-cols-2 gap-1.5 mb-6">
          {project.features.map((f) => (
            <div key={f} className="flex items-center gap-1.5">
              <span className={`w-1 h-1 rounded-full flex-shrink-0 ${isPurple ? 'bg-purple-400' : 'bg-cyan-400'}`} />
              <span className="font-mono text-xs text-white/50">{f}</span>
            </div>
          ))}
        </div>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((t) => (
            <span key={t}
              className="px-2 py-0.5 font-mono text-xs bg-purple-950/60 border border-purple-800/40 text-purple-300/70"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex gap-3">
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full py-2.5 text-center font-display text-xs tracking-widest uppercase transition-all border ${
              isPurple
                ? 'border-purple-600/50 text-purple-300 hover:bg-purple-900/30 hover:border-purple-400 hover:text-white'
                : 'border-cyan-600/50 text-cyan-300 hover:bg-cyan-900/20 hover:border-cyan-400 hover:text-white'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            View on GitHub →
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="projects" className="py-32 relative">
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-purple-500" />
            <span className="font-mono text-xs text-purple-400 tracking-[0.3em] uppercase">03 — Projects</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-purple-500" />
          </div>
          <h2 className="section-title text-4xl text-white">
            Built With <span className="text-purple-400">Intelligence</span>
          </h2>
          <p className="mt-4 font-body text-purple-200/50 text-base max-w-lg mx-auto">
            AI-powered systems designed to solve real problems, from waste detection to biometric security.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} inView={inView} />
          ))}
        </div>

        {/* View more CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-16"
        >
          <a
            href="https://github.com/danisonsunu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-3 border border-purple-500/40 text-purple-300 font-display text-sm tracking-widest uppercase hover:border-purple-400 hover:text-white hover:bg-purple-900/20 transition-all glow-btn"
          >
            <span>View All on GitHub</span>
            <span className="text-cyan-400">→</span>
          </a>
        </motion.div>
      </div>

      <div className="section-divider max-w-7xl mx-auto mt-20 mx-6" />
    </section>
  );
}
