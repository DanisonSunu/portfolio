import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const terminalLines = [
  { text: '> Initializing Danison Sunu Portfolio...', delay: 0, color: '#9D4EDD' },
  { text: '> Loading AI Systems...', delay: 900, color: '#00B4D8' },
  { text: '> Connecting Neural Network...', delay: 1800, color: '#9D4EDD' },
  { text: '> Calibrating Neural Processors...', delay: 2700, color: '#00B4D8' },
  { text: '> Access Granted.', delay: 3600, color: '#00FF88' },
  { text: '> Welcome.', delay: 4200, color: '#FFFFFF' },
];

export default function TerminalIntro({ onComplete }) {
  const [visibleLines, setVisibleLines] = useState([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    terminalLines.forEach((line, i) => {
      setTimeout(() => {
        setVisibleLines(prev => [...prev, line]);
        if (i === terminalLines.length - 1) {
          setTimeout(() => setDone(true), 800);
          setTimeout(() => onComplete(), 1600);
        }
      }, line.delay);
    });
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: '#020508' }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          {/* Background grid */}
          <div className="absolute inset-0 grid-lines opacity-30" />

          {/* Scan line */}
          <div className="scan-overlay" />

          {/* Corner decorations */}
          <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-purple-500 opacity-60" />
          <div className="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-cyan-500 opacity-60" />
          <div className="absolute bottom-8 left-8 w-16 h-16 border-b-2 border-l-2 border-cyan-500 opacity-60" />
          <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-purple-500 opacity-60" />

          <div className="relative w-full max-w-2xl px-8">
            {/* Terminal header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 mb-4 pb-3 border-b border-purple-900"
            >
              <div className="w-3 h-3 rounded-full bg-red-500 opacity-80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500 opacity-80" />
              <div className="w-3 h-3 rounded-full bg-green-500 opacity-80" />
              <span className="ml-3 font-mono text-xs text-purple-400 tracking-widest">
                NEURAL_OS v4.0.1 — DANISON_PORTFOLIO.EXE
              </span>
            </motion.div>

            {/* Terminal body */}
            <div className="font-mono text-sm space-y-2 min-h-[200px]">
              {visibleLines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center gap-2"
                >
                  <span style={{ color: line.color }} className="leading-relaxed tracking-wide">
                    {line.text}
                  </span>
                  {i === visibleLines.length - 1 && !done && (
                    <span className="inline-block w-2 h-4 bg-purple-400 animate-pulse" />
                  )}
                </motion.div>
              ))}
            </div>

            {/* Loading bar */}
            <motion.div className="mt-8">
              <div className="flex justify-between text-xs text-purple-500 font-mono mb-1">
                <span>SYSTEM BOOT</span>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 4.5 }}
                >
                  100%
                </motion.span>
              </div>
              <div className="h-1 bg-purple-950 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: 'linear-gradient(90deg, #7B2FBE, #00B4D8)' }}
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 4.5, ease: 'linear' }}
                />
              </div>
            </motion.div>

            <motion.div
              className="mt-8 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              transition={{ delay: 2 }}
            >
              <div className="text-purple-500 text-xs font-mono tracking-[0.3em]">
                ◆ DANISON.DEV ◆
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
