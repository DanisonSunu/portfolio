import React from 'react';
import { motion } from 'framer-motion';
import NeuralNetwork3D from './NeuralNetwork3D';
import { TypeAnimation } from 'react-type-animation';

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* 3D Neural Network Background */}
      <div className="absolute inset-0 z-0">
        <NeuralNetwork3D />
      </div>

      {/* Radial glow */}
      <div className="absolute inset-0 z-0 bg-purple-glow opacity-60 pointer-events-none" />

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #050A14, transparent)' }}
      />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 pt-24 pb-16 grid lg:grid-cols-2 gap-12 items-center w-full">
        <div>
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 border border-purple-500/40 bg-purple-900/20 backdrop-blur text-xs font-mono text-purple-300 tracking-widest mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            SYSTEM ONLINE — CS × DATA SCIENCE
          </motion.div>

          {/* Name */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-none mb-2">
              DANISON
            </h1>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black leading-none mb-6"
              style={{ WebkitTextStroke: '1px rgba(157,78,221,0.8)', color: 'transparent' }}
            >
              SUNU
            </h1>
          </motion.div>

          {/* Animated tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="font-body text-lg sm:text-xl text-cyan-300/90 mb-8 min-h-[56px]"
          >
            <TypeAnimation
              sequence={[
                'Building Intelligent Systems with Data, Vision, and Code',
                3000,
                'Computer Science Student · Data Science Specialist',
                2000,
                'AI Engineer · ML Practitioner · Data Analyst',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="font-body text-base text-purple-200/60 max-w-lg mb-10 leading-relaxed"
          >
            Crafting AI-powered solutions at the intersection of data science and software engineering. 
            Transforming complex problems into intelligent, elegant systems.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap gap-4"
          >
            <motion.a
              href="#projects"
              className="px-8 py-3 bg-gradient-to-r from-purple-700 to-purple-600 text-white font-display text-sm tracking-widest uppercase glow-btn hover:from-purple-600 hover:to-purple-500 transition-all"
              whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(157,78,221,0.5)' }}
              whileTap={{ scale: 0.98 }}
              style={{ clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}
            >
              View Projects
            </motion.a>

            <motion.a
              href="https://github.com/danisonsunu"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-purple-500/60 text-purple-300 font-display text-sm tracking-widest uppercase glow-btn hover:border-cyan-400 hover:text-cyan-300 transition-all"
              whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(0,180,216,0.3)' }}
              whileTap={{ scale: 0.98 }}
              style={{ clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}
            >
              GitHub
            </motion.a>

            <motion.a
              href="https://linkedin.com/in/danisonsunu"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-cyan-500/60 text-cyan-300 font-display text-sm tracking-widest uppercase glow-btn hover:bg-cyan-900/20 transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{ clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}
            >
              LinkedIn
            </motion.a>

            <motion.a
              href="/resume.pdf"
              download
              className="px-6 py-3 border border-white/20 text-white/70 font-display text-sm tracking-widest uppercase glow-btn hover:border-white/40 hover:text-white transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{ clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}
            >
              ↓ Resume
            </motion.a>
          </motion.div>
        </div>

        {/* Right: Stats panel */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="hidden lg:flex flex-col gap-4"
        >
          {[
            { label: 'Projects Shipped', value: '5+', accent: 'purple' },
            { label: 'AI Models Built', value: '10+', accent: 'cyan' },
            { label: 'Leadership Roles', value: '3', accent: 'purple' },
            { label: 'Lines of Code', value: '∞', accent: 'cyan' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className="glass-card p-5 flex items-center gap-6 group cursor-default"
              whileHover={{
                borderColor: stat.accent === 'purple' ? 'rgba(157,78,221,0.5)' : 'rgba(0,180,216,0.5)',
                boxShadow: stat.accent === 'purple' ? '0 0 20px rgba(157,78,221,0.2)' : '0 0 20px rgba(0,180,216,0.2)',
              }}
              transition={{ delay: 0.7 + i * 0.1 }}
            >
              <div className={`font-display text-3xl font-black ${stat.accent === 'purple' ? 'text-purple-400' : 'text-cyan-400'}`}>
                {stat.value}
              </div>
              <div className="font-body text-sm text-white/60 uppercase tracking-widest">
                {stat.label}
              </div>
              <div className={`ml-auto w-1 h-8 ${stat.accent === 'purple' ? 'bg-purple-600' : 'bg-cyan-600'}`} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="font-mono text-xs text-purple-400/50 tracking-widest">SCROLL</span>
        <div className="w-px h-8 bg-gradient-to-b from-purple-500 to-transparent" />
      </motion.div>
    </section>
  );
}
