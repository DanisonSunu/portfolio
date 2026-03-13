import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills } from '../data/portfolio';

const skillLevels = {
  'TensorFlow': 85, 'PyTorch': 80, 'Scikit-learn': 90, 'OpenCV': 85,
  'YOLO': 80, 'Neural Networks': 85, 'Computer Vision': 82, 'NLP': 75,
  'Python': 95, 'Pandas': 90, 'NumPy': 90, 'Matplotlib': 88,
  'Seaborn': 85, 'Tableau': 75, 'Power BI': 70, 'SQL': 85,
  'React': 82, 'Node.js': 75, 'FastAPI': 78, 'Django': 72,
  'HTML/CSS': 88, 'JavaScript': 80, 'TailwindCSS': 85,
  'Git': 90, 'Docker': 70, 'AWS': 65, 'Google Colab': 92,
  'Jupyter': 95, 'Linux': 78, 'Firebase': 75, 'MongoDB': 72,
};

export default function SkillsSection() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="skills" className="py-32 relative">
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-cyan-500" />
            <span className="font-mono text-xs text-cyan-400 tracking-[0.3em] uppercase">02 — Skills</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-cyan-500" />
          </div>
          <h2 className="section-title text-4xl text-white">
            The <span className="text-cyan-400">Arsenal</span>
          </h2>
          <p className="mt-4 font-body text-purple-200/50 text-base max-w-md mx-auto">
            Tools, frameworks, and technologies I wield to build intelligent systems.
          </p>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {skills.map((cat, i) => (
            <button
              key={cat.category}
              onClick={() => setActiveCategory(i)}
              className={`px-5 py-2.5 font-display text-xs tracking-widest uppercase transition-all ${
                activeCategory === i
                  ? 'bg-purple-700/80 text-white border border-purple-500'
                  : 'border border-purple-900/60 text-purple-400/60 hover:border-purple-600 hover:text-purple-300'
              }`}
              style={{ clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)' }}
            >
              {cat.icon} {cat.category}
            </button>
          ))}
        </motion.div>

        {/* Skills grid */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {skills[activeCategory].items.map((skill, i) => {
            const level = skillLevels[skill] || 75;
            return (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: i * 0.05 }}
                whileHover={{
                  scale: 1.03,
                  boxShadow: '0 0 20px rgba(123,47,190,0.3)',
                }}
                className="glass-card p-4 group cursor-default"
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="font-body text-sm font-semibold text-white group-hover:text-purple-300 transition-colors">
                    {skill}
                  </span>
                  <span className="font-mono text-xs text-cyan-400">{level}%</span>
                </div>
                <div className="h-1.5 bg-purple-950 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: 'linear-gradient(90deg, #7B2FBE, #00B4D8)' }}
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${level}%` } : { width: 0 }}
                    transition={{ duration: 1, delay: 0.3 + i * 0.05, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Tech orbit visual */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-20 text-center"
        >
          <div className="inline-flex flex-wrap justify-center gap-2 max-w-3xl">
            {Object.keys(skillLevels).slice(0, 20).map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 0.6 } : {}}
                transition={{ delay: 0.6 + i * 0.03 }}
                whileHover={{ opacity: 1, scale: 1.1 }}
                className="px-3 py-1 font-mono text-xs text-purple-300/60 border border-purple-900/30 hover:border-purple-500/40 cursor-default transition-all"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="section-divider max-w-7xl mx-auto mt-20 mx-6" />
    </section>
  );
}
