import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function MissionSection() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="mission" className="relative py-32 overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-purple-500" />
            <span className="font-mono text-xs text-purple-400 tracking-[0.3em] uppercase">01 — Mission</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-purple-500" />
          </div>
          <h2 className="section-title text-4xl text-white glow-text-purple">
            The <span className="text-purple-400">AI</span> Engineer
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="space-y-6 font-body text-lg text-purple-100/70 leading-relaxed">
              <p>
                I am <span className="text-white font-semibold">Danison Sunu</span>, a Computer Science student 
                specializing in Data Science, driven by a passion for building intelligent systems that solve 
                real-world problems.
              </p>
              <p>
                From <span className="text-cyan-400">neural networks</span> to <span className="text-purple-400">computer vision</span>, 
                I craft solutions that sit at the intersection of human needs and machine intelligence.
              </p>
              <p>
                I believe in innovation that serves humanity—
                technology that uplifts communities, improves lives, and pushes the boundaries of what's possible.
              </p>
            </div>

            {/* Decorative quote */}
            <motion.div
              className="mt-10 pl-6 border-l-2 border-purple-500"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
            >
              <p className="font-display text-base text-purple-300/80 italic tracking-wide">
                "Data is the new frontier. The question is — what will you build with it?"
              </p>
            </motion.div>
          </motion.div>

          {/* Right: Hex grid stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative"
          >
            {/* Central hexagon display */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: '🧠', title: 'AI & ML', desc: 'Deep learning, computer vision, NLP' },
                { icon: '📊', title: 'Data Science', desc: 'Analytics, modeling, visualization' },
                { icon: '💻', title: 'Full-Stack', desc: 'React, Node, Python backends' },
                { icon: '☁️', title: 'Cloud', desc: 'AWS, Firebase, deployment' },
                { icon: '🔒', title: 'Security', desc: 'Biometrics, secure systems' },
                { icon: '🎯', title: 'Leadership', desc: 'Events, teams, communities' },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.08 }}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: '0 0 20px rgba(123,47,190,0.4)',
                  }}
                  className="glass-card p-4 text-center cursor-default"
                >
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <div className="font-display text-xs text-purple-300 tracking-widest mb-1">{item.title}</div>
                  <div className="font-body text-xs text-white/40 leading-tight">{item.desc}</div>
                </motion.div>
              ))}
            </div>

            {/* Background decoration */}
            <div className="absolute -inset-8 rounded-full opacity-10"
              style={{ background: 'radial-gradient(ellipse, rgba(123,47,190,0.6) 0%, transparent 70%)' }}
            />
          </motion.div>
        </div>
      </div>

      <div className="section-divider max-w-7xl mx-auto mt-20 mx-6" />
    </section>
  );
}
