import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Compass, Cpu, MapPin, Calendar } from 'lucide-react';

export default function AboutEducation() {
  return (
    <section id="about" className="py-24 md:py-28 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#2563EB] font-medium">
              02 // Philosophy &amp; Background
            </span>
            <h2 className="mt-2 text-3xl md:text-4xl font-extrabold tracking-tight text-[#111827]">
              Where human empathy meets{' '}
              <span className="font-serif italic font-normal text-[#0F172A]">
                full-stack logic.
              </span>
            </h2>
          </div>
          <p className="font-mono text-xs text-slate-400 uppercase tracking-widest">
            Bajaj Institute of Technology · Wardha
          </p>
        </div>

        {/* Asymmetrical Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 Cols: Design + Engineering Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-8 md:p-10 flex flex-col justify-between shadow-editorial"
          >
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-xs font-semibold text-[#0F172A]">
                <Compass className="w-3.5 h-3.5 text-[#2563EB]" />
                About Me
              </div>

              <p className="text-xl md:text-2xl font-semibold text-[#111827] leading-snug">
                I believe great digital products are born when{' '}
                <span className="text-[#2563EB]">user research</span> and{' '}
                <span className="underline decoration-[#2563EB]/40 decoration-2 underline-offset-4">
                  clean engineering architecture
                </span>{' '}
                happen in the same conversation.
              </p>

              <p className="text-base text-slate-600 leading-relaxed">
                As a Computer Engineering undergraduate and product-focused builder, I approach
                every problem from two lenses: first, mapping the human journey—removing friction,
                clarifying hierarchy, and prototyping in Figma; second, translating those
                decisions into resilient MERN Stack applications with MongoDB, Express.js, React,
                and Node.js.
              </p>

              <p className="text-base text-slate-600 leading-relaxed">
                Whether designing a voice-first civic platform like <strong>Jan-Jawab</strong>,
                an AI-assisted artisan marketplace like <strong>Kalasathi</strong>, or an
                enterprise FinTech portal like <strong>CredNex</strong>, my goal remains constant:
                craft interfaces that feel effortless and ship systems that scale.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8 mt-8 border-t border-slate-100">
              <div>
                <p className="text-2xl md:text-3xl font-extrabold text-[#0F172A]">06+</p>
                <p className="text-xs text-slate-500 mt-1">End-to-End Case Studies</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-extrabold text-[#2563EB]">MERN</p>
                <p className="text-xs text-slate-500 mt-1">Full-Stack Architecture</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-extrabold text-[#0F172A]">UI/UX</p>
                <p className="text-xs text-slate-500 mt-1">Research to Prototype</p>
              </div>
            </div>
          </motion.div>

          {/* Right 5 Cols: Academic Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 bg-[#0F172A] text-white rounded-2xl p-8 md:p-10 flex flex-col justify-between relative overflow-hidden"
          >
            <div className="pointer-events-none absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-[#2563EB]/25 blur-2xl" />

            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-mono uppercase tracking-wider text-blue-200">
                  <GraduationCap className="w-4 h-4" />
                  Education
                </span>
                <span className="font-mono text-xs text-slate-400">2023 — 2027</span>
              </div>

              <div>
                <h3 className="text-2xl font-bold leading-snug">
                  Bachelor of Technology (B.Tech) in Computer Engineering
                </h3>
                <p className="mt-2 text-blue-300 font-medium">
                  Bajaj Institute of Technology, Wardha
                </p>
              </div>

              <div className="space-y-3 pt-2 text-sm text-slate-300">
                <div className="flex items-center gap-2.5">
                  <Calendar className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Expected Graduation: 2027</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Wardha, Maharashtra, India</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Cpu className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Core Focus: Software Engineering, OOP in Java, Web Systems &amp; HCI</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 relative z-10">
              <p className="font-mono text-[11px] uppercase tracking-widest text-slate-400 mb-2">
                Campus Leadership
              </p>
              <p className="text-sm text-slate-200 leading-relaxed">
                Active contributor across Readers&apos; Club, NSS, Rotaract Club, and Network BIT
                Forum—combining technical craft with community leadership.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
