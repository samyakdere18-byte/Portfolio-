import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  PenTool,
  Figma,
  Sparkles,
  Terminal,
  Users,
} from 'lucide-react';

const iconMap = {
  'Technical Skills': Code2,
  'UI/UX & Design Skills': PenTool,
  'Design Tools': Figma,
  'AI & Creative Tools': Sparkles,
  'Development Platforms': Terminal,
  'Soft Skills': Users,
};

export default function SkillsMatrix({ skills = [], loading }) {
  return (
    <section id="skills" className="py-24 md:py-28 border-b border-slate-200/80 bg-[#FAFAFC]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#2563EB] font-medium">
              03 // Capabilities Matrix
            </span>
            <h2 className="mt-2 text-3xl md:text-4xl font-extrabold tracking-tight text-[#111827]">
              Design craft &amp;{' '}
              <span className="font-serif italic font-normal text-[#0F172A]">
                engineering toolkit.
              </span>
            </h2>
          </div>
          <p className="text-sm text-slate-500 max-w-md">
            Categorized skill matrix served dynamically via the MERN REST API (`GET /api/skills`).
          </p>
        </div>

        {/* Loading Skeleton */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-56 rounded-2xl bg-white border border-slate-200 animate-pulse p-7"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((group, index) => {
              const IconComponent = iconMap[group.title] || Code2;
              const isBlue = group.accentColor === '#2563EB';

              return (
                <motion.article
                  key={group._id || group.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group bg-white border border-slate-200/90 rounded-2xl p-7 hover:border-[#2563EB]/60 hover:shadow-cardHover transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                          isBlue
                            ? 'bg-blue-50 text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white'
                            : 'bg-slate-100 text-[#0F172A] group-hover:bg-[#0F172A] group-hover:text-white'
                        }`}
                      >
                        <IconComponent className="w-5 h-5" />
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
                        0{index + 1}
                      </span>
                    </div>

                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      {group.category}
                    </p>
                    <h3 className="text-xl font-bold text-[#111827] mt-1 mb-5">
                      {group.title}
                    </h3>

                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 rounded-lg bg-[#FAFAFC] border border-slate-200/80 text-xs font-medium text-[#111827] group-hover:border-slate-300 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
