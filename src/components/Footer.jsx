import React from 'react';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="relative py-12 border-t border-purple-900/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo / name */}
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 hex-clip bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center">
              <span className="text-white font-display text-xs font-black" style={{ fontSize: '7px' }}>DS</span>
            </div>
            <span className="font-display text-sm text-white/60 tracking-widest">
              DANISON SUNU
            </span>
          </div>

          {/* Center tagline */}
          <p className="font-mono text-xs text-purple-400/40 tracking-widest text-center">
            ◆ BUILDING THE FUTURE WITH AI ◆
          </p>

          {/* Social links */}
          <div className="flex items-center gap-6">
            {[
              { label: 'GitHub', href: 'https://github.com/danisonsunu' },
              { label: 'LinkedIn', href: 'https://linkedin.com/in/danisonsunu' },
              { label: 'Email', href: 'mailto:danisonsunu@email.com' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="font-mono text-xs text-purple-400/40 hover:text-purple-300 transition-colors tracking-widest uppercase"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-purple-900/20 text-center">
          <p className="font-mono text-xs text-white/20 tracking-widest">
            © {new Date().getFullYear()} Danison Sunu. Designed & Built with ♥ and code.
          </p>
        </div>
      </div>
    </footer>
  );
}
