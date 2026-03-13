import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function ContactSection() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);

    // Simulate form send (replace with actual API call e.g. EmailJS or Formspree)
    await new Promise(r => setTimeout(r, 1800));
    setStatus('success');
    setSending(false);
    setForm({ name: '', email: '', subject: '', message: '' });

    setTimeout(() => setStatus(null), 5000);
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(123,47,190,0.8), transparent)' }}
      />

      <div ref={ref} className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-purple-500" />
            <span className="font-mono text-xs text-purple-400 tracking-[0.3em] uppercase">05 — Contact</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-purple-500" />
          </div>
          <h2 className="section-title text-4xl text-white mb-4">
            Let's <span className="text-purple-400">Connect</span>
          </h2>
          <p className="font-body text-purple-200/50 text-base max-w-md mx-auto">
            Have a project in mind or want to collaborate? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {[
              { label: 'Email', value: 'danisonsunu@email.com', icon: '✉️', href: 'mailto:danisonsunu@email.com' },
              { label: 'GitHub', value: 'github.com/danisonsunu', icon: '⌨️', href: 'https://github.com/danisonsunu' },
              { label: 'LinkedIn', value: 'linkedin.com/in/danisonsunu', icon: '🔗', href: 'https://linkedin.com/in/danisonsunu' },
              { label: 'Location', value: 'Kerala, India', icon: '📍', href: null },
            ].map((contact, i) => (
              <motion.div
                key={contact.label}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                whileHover={{ x: 4 }}
                className="flex items-center gap-4"
              >
                <div className="w-10 h-10 glass-card flex items-center justify-center text-lg flex-shrink-0">
                  {contact.icon}
                </div>
                <div>
                  <p className="font-mono text-xs text-purple-400/60 tracking-widest">{contact.label}</p>
                  {contact.href ? (
                    <a
                      href={contact.href}
                      target={contact.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="font-body text-sm text-white/80 hover:text-cyan-400 transition-colors"
                    >
                      {contact.value}
                    </a>
                  ) : (
                    <p className="font-body text-sm text-white/80">{contact.value}</p>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Status indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-3 mt-6 p-4 glass-card border border-green-500/20"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="font-mono text-xs text-green-400/80">Available for opportunities</span>
            </motion.div>
          </motion.div>

          {/* Right form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                  <label className="font-mono text-xs text-purple-400/60 tracking-widest block mb-2">NAME</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full bg-purple-950/30 border border-purple-800/40 text-white font-body text-sm px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors placeholder-white/20"
                  />
                </div>
                {/* Email */}
                <div>
                  <label className="font-mono text-xs text-purple-400/60 tracking-widest block mb-2">EMAIL</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="w-full bg-purple-950/30 border border-purple-800/40 text-white font-body text-sm px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors placeholder-white/20"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="font-mono text-xs text-purple-400/60 tracking-widest block mb-2">SUBJECT</label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  placeholder="Project / Collaboration / Opportunity"
                  className="w-full bg-purple-950/30 border border-purple-800/40 text-white font-body text-sm px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors placeholder-white/20"
                />
              </div>

              {/* Message */}
              <div>
                <label className="font-mono text-xs text-purple-400/60 tracking-widest block mb-2">MESSAGE</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project or idea..."
                  className="w-full bg-purple-950/30 border border-purple-800/40 text-white font-body text-sm px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors placeholder-white/20 resize-none"
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={sending}
                whileHover={{ scale: 1.02, boxShadow: '0 0 25px rgba(157,78,221,0.5)' }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-purple-700 to-purple-600 text-white font-display text-sm tracking-widest uppercase hover:from-purple-600 hover:to-purple-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {sending ? (
                  <span className="flex items-center justify-center gap-3">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Transmitting...
                  </span>
                ) : 'Send Message →'}
              </motion.button>

              {/* Success/error messages */}
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center p-3 border border-green-500/40 bg-green-900/20"
                >
                  <p className="font-mono text-sm text-green-400">
                    ✓ Message transmitted successfully. I'll respond soon!
                  </p>
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
