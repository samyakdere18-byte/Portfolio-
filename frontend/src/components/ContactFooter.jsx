import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Send,
  CheckCircle2,
  AlertCircle,
  Github,
  Linkedin,
  ArrowUpRight,
} from 'lucide-react';
import { submitContactMessage } from '../services/api';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export default function ContactFooter() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: 'idle', text: '' });

    try {
      const res = await submitContactMessage(form);
      setStatus({
        type: 'success',
        text: res.message || 'Message received! Samyak will get back to you shortly.',
      });
      setForm(initialForm);
    } catch (error) {
      setStatus({
        type: 'error',
        text: error.message || 'Unable to send message right now. Please email directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer id="contact" className="bg-[#0F172A] text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Top Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-20 border-b border-white/10">
          {/* Left 5 Cols: Editorial CTA & Direct Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-blue-400">
                06 // Direct Contact
              </span>
              <h2 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
                Let&apos;s build something{' '}
                <span className="font-serif italic font-normal text-blue-400">
                  meaningful.
                </span>
              </h2>
              <p className="mt-4 text-slate-300 text-base leading-relaxed">
                Open to UI/UX Design internships, Product Design collaborations, and MERN Stack
                engineering roles. Reach out directly or send a brief below.
              </p>
            </div>

            {/* Direct Email & Phone Quick Action Links */}
            <div className="space-y-3">
              <a
                href="mailto:samyakdere197@gmail.com"
                className="group flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-400/60 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[#2563EB]/20 text-blue-300 flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                      Direct Email
                    </p>
                    <p className="text-sm font-semibold text-white">samyakdere197@gmail.com</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-400 transition-colors" />
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="tel:+918010164684"
                  className="group flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-400/60 transition-colors"
                >
                  <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                  <div>
                    <p className="text-[10px] font-mono uppercase text-slate-400">Primary</p>
                    <p className="text-sm font-semibold">+91 8010164684</p>
                  </div>
                </a>
                <a
                  href="tel:+919403290160"
                  className="group flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-400/60 transition-colors"
                >
                  <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                  <div>
                    <p className="text-[10px] font-mono uppercase text-slate-400">Alternate</p>
                    <p className="text-sm font-semibold">+91 9403290160</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.linkedin.com/in/samyak-dere-bb53b8301/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-[#2563EB] text-xs font-semibold transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href="https://github.com/samyakdere18-byte?tab=repositories"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white hover:text-[#0F172A] text-xs font-semibold transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            </div>
          </motion.div>

          {/* Right 7 Cols: Connected MERN Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white text-[#111827] rounded-3xl p-7 md:p-9 shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-lg font-bold">Send a Message</h3>
                <span className="font-mono text-[11px] text-slate-400">
                  POST /api/contact
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Recruiter / Collaborator Name"
                    className="w-full px-4 py-3 rounded-xl bg-[#FAFAFC] border border-slate-200 text-sm focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#FAFAFC] border border-slate-200 text-sm focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Phone (Optional)
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 ..."
                    className="w-full px-4 py-3 rounded-xl bg-[#FAFAFC] border border-slate-200 text-sm focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="UI/UX Role, MERN Project, etc."
                    className="w-full px-4 py-3 rounded-xl bg-[#FAFAFC] border border-slate-200 text-sm focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Message *
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role, product idea, or collaboration..."
                  className="w-full px-4 py-3 rounded-xl bg-[#FAFAFC] border border-slate-200 text-sm focus:outline-none focus:border-[#2563EB] resize-none"
                />
              </div>

              {status.type !== 'idle' && (
                <div
                  className={`flex items-center gap-2.5 p-3.5 rounded-xl text-xs font-medium ${
                    status.type === 'success'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-rose-50 text-rose-800 border border-rose-200'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#0F172A] text-white text-sm font-semibold hover:bg-[#2563EB] disabled:opacity-60 transition-colors"
              >
                {submitting ? 'Sending...' : 'Send Inquiry'}
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>

        {/* Minimalist Footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} <strong className="text-white">Samyak Dere</strong>. All
            rights reserved.
          </p>
          <p className="font-mono">
            Engineered with React, Tailwind CSS, Framer Motion &amp; MERN Stack
          </p>
        </div>
      </div>
    </footer>
  );
}
