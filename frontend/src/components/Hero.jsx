import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Layers,
  Code2,
} from 'lucide-react';

const identityTags = [
  'UI/UX Design',
  'Product Design',
  'Full-Stack Development',
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-editorial-grid border-b border-slate-200/80 overflow-hidden"
    >
      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-[#2563EB]/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Top Meta Bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-slate-200/80"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            {identityTags.map((tag, idx) => (
              <span
                key={tag}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide border ${
                  idx === 0
                    ? 'bg-[#0F172A] text-white border-[#0F172A]'
                    : 'bg-white text-[#111827] border-slate-200'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    idx === 0 ? 'bg-[#2563EB]' : 'bg-[#0F172A]/40'
                  }`}
                />
                {tag}
              </span>
            ))}
          </div>
          <span className="font-mono text-xs text-slate-500 uppercase tracking-widest">
            Portfolio Lookbook · 2026 Edition
          </span>
        </motion.div>

        {/* Asymmetrical Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pt-12 items-start">
          {/* Left 8 Columns: Editorial Display Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-8 space-y-8"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-extrabold tracking-tight text-[#111827] leading-[1.04]">
              Designing{' '}
              <span className="font-serif italic font-normal text-[#2563EB]">
                digital experiences
              </span>{' '}
              that solve real problems.
            </h1>

            <p className="max-w-2xl text-lg md:text-xl text-slate-600 leading-relaxed">
              I&apos;m <strong className="font-semibold text-[#111827]">Samyak Dere</strong> — a
              UI/UX Designer, Product Design Enthusiast, and MERN Stack Developer crafting
              human-centered interfaces backed by scalable full-stack architecture.
            </p>

            {/* Primary Actions & Socials */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0F172A] text-white text-sm font-semibold hover:bg-[#2563EB] transition-all duration-300 shadow-editorial"
              >
                Explore Case Studies
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-slate-300 text-[#111827] text-sm font-semibold hover:border-[#0F172A] transition-colors"
              >
                Get in Touch
              </a>

              <div className="flex items-center gap-2 ml-0 sm:ml-2">
                <a
                  href="https://www.linkedin.com/in/samyak-dere"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="w-11 h-11 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:text-[#2563EB] hover:border-[#2563EB] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://github.com/samyakdere"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="w-11 h-11 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:text-[#0F172A] hover:border-[#0F172A] transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="mailto:samyakdere197@gmail.com"
                  aria-label="Send Email"
                  className="w-11 h-11 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:text-[#2563EB] hover:border-[#2563EB] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right 4 Columns: Editorial Avatar & Quick Dossier Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="lg:col-span-4"
          >
            <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-editorial relative overflow-hidden">
              <div className="flex items-start justify-between mb-6">
                {/* Profile Avatar */}
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#0F172A] to-[#2563EB] p-[2px] shadow-sm">
                  <div className="w-full h-full rounded-[14px] overflow-hidden bg-slate-100">
                    <img
                      src="/samyak-profile.jpg"
                      alt="Samyak Dere"
                      className="w-full h-full object-cover object-[50%_38%] scale-125"
                    />
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-[#2563EB] font-mono text-[11px] font-medium">
                  <Sparkles className="w-3 h-3" />
                  B.Tech &apos;27
                </span>
              </div>

              <div className="space-y-1.5 mb-6">
                <h2 className="text-lg font-bold text-[#111827]">Samyak Dere</h2>
                <p className="text-sm text-slate-600">
                  UI/UX Designer · Product Design Enthusiast · MERN Stack Developer
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-5 border-t border-slate-100">
                <div className="p-3 rounded-xl bg-[#FAFAFC] border border-slate-100">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                    <Layers className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>Design</span>
                  </div>
                  <p className="text-sm font-bold text-[#111827]">Figma · Systems</p>
                </div>
                <div className="p-3 rounded-xl bg-[#FAFAFC] border border-slate-100">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                    <Code2 className="w-3.5 h-3.5 text-[#0F172A]" />
                    <span>Engineering</span>
                  </div>
                  <p className="text-sm font-bold text-[#111827]">MERN · Java</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Smooth Scroll Trigger */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-14 flex items-center justify-between"
        >
          <a
            href="#about"
            className="group inline-flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-slate-500 hover:text-[#0F172A] transition-colors"
          >
            <span className="w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center group-hover:border-[#2563EB] group-hover:text-[#2563EB] transition-colors">
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            </span>
            Scroll to Explore Lookbook
          </a>

          <span className="hidden sm:block font-mono text-xs text-slate-400">
            01 — HERO / OVERVIEW
          </span>
        </motion.div>
      </div>
    </section>
  );
}
