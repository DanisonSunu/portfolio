import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { experience, leadership } from '../data/portfolio';

function TimelineItem({ item, index, inView, type }) {
  const isPurple = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: type === 'experience' ? -30 : 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="relative pl-10"
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-2 flex flex-col items-center">
        <div
          className="w-4 h-4 rounded-full border-2 flex items-center justify-center"
          style={{
            borderColor: isPurple ? '#9D4EDD' : '#00B4D8',
            background: 'rgba(5,10,20,0.8)',
            boxShadow: `0 0 10px ${isPurple ? 'rgba(157,78,221,0.6)' : 'rgba(0,180,216,0.6)'}`,
          }}
        >
          <div
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: isPurple ? '#9D4EDD' : '#00B4D8' }}
          />
        </div>
        {index < (type === 'experience' ? experience : leadership).length - 1 && (
          <div className="w-px h-full mt-2 bg-gradient-to-b from-purple-700/40 to-transparent min-h-[60px]" />
        )}
      </div>

      <motion.div
        whileHover={{
          borderColor: isPurple ? 'rgba(157,78,221,0.4)' : 'rgba(0,180,216,0.4)',
          boxShadow: isPurple ? '0 0 20px rgba(157,78,221,0.15)' : '0 0 20px rgba(0,180,216,0.15)',
        }}
        className="glass-card p-6 mb-6"
      >
        <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
          <div>
            <h3 className="font-display text-base font-bold text-white">{item.role}</h3>
            <p className={`font-body text-sm font-semibold ${isPurple ? 'text-purple-400' : 'text-cyan-400'}`}>
              {item.company || item.organization}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl">{item.icon}</span>
            <span className="font-mono text-xs text-white/40 bg-purple-950/60 px-2 py-1">
              {item.period}
            </span>
          </div>
        </div>
        <p className="font-body text-sm text-purple-100/60 leading-relaxed mb-4">
          {item.description}
        </p>
        {item.highlights && (
          <div className="flex flex-wrap gap-2">
            {item.highlights.map((h) => (
              <span key={h} className="px-2 py-0.5 font-mono text-xs text-purple-300/60 border border-purple-800/40 bg-purple-950/30">
                {h}
              </span>
            ))}
          </div>
        )}
        {item.type && (
          <span
            className="inline-block mt-2 px-2 py-0.5 font-mono text-xs"
            style={{
              color: '#00B4D8',
              border: '1px solid rgba(0,180,216,0.3)',
              background: 'rgba(0,180,216,0.08)',
            }}
          >
            {item.type.toUpperCase()}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function ExperienceSection() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="experience" className="py-32 relative">
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-cyan-500" />
            <span className="font-mono text-xs text-cyan-400 tracking-[0.3em] uppercase">04 — Experience & Leadership</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-cyan-500" />
          </div>
          <h2 className="section-title text-4xl text-white">
            The <span className="text-cyan-400">Journey</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Experience */}
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.1 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-8 h-0.5 bg-purple-500" />
              <h3 className="font-display text-sm text-purple-400 tracking-widest uppercase">
                Professional Experience
              </h3>
            </motion.div>
            {experience.map((item, i) => (
              <TimelineItem key={i} item={item} index={i} inView={inView} type="experience" />
            ))}

            {/* GitHub contribution graph */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="glass-card p-6 mt-4"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="font-display text-xs text-purple-400 tracking-widest uppercase">GitHub Activity</span>
                <div className="flex-1 h-px bg-purple-900/40" />
              </div>
              {/* GitHub contribution graph embed */}
              <div className="overflow-hidden rounded">
                <img
                  src="https://ghchart.rshah.org/7B2FBE/danisonsunu"
                  alt="GitHub Contribution Graph"
                  className="w-full opacity-80 hover:opacity-100 transition-opacity"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div
                  className="hidden items-center justify-center p-8 border border-purple-900/40 text-center"
                  style={{ display: 'none' }}
                >
                  <div>
                    <p className="font-mono text-xs text-purple-400/60 mb-2">GitHub Contributions</p>
                    <a
                      href="https://github.com/danisonsunu"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display text-xs text-cyan-400 tracking-widest hover:text-cyan-300"
                    >
                      View on GitHub →
                    </a>
                  </div>
                </div>
              </div>
              <p className="font-mono text-xs text-white/30 mt-3 text-center">
                github.com/danisonsunu
              </p>
            </motion.div>
          </div>

          {/* Leadership */}
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-8 h-0.5 bg-cyan-500" />
              <h3 className="font-display text-sm text-cyan-400 tracking-widest uppercase">
                Leadership & Community
              </h3>
            </motion.div>
            {leadership.map((item, i) => (
              <TimelineItem key={i} item={item} index={i} inView={inView} type="leadership" />
            ))}
          </div>
        </div>
      </div>

      <div className="section-divider max-w-7xl mx-auto mt-20 mx-6" />
    </section>
  );
}
