import React from 'react';
import { motion } from 'framer-motion';
import { Award, HeartHandshake, Palette } from 'lucide-react';

export default function ExperienceSection({ items = [], loading }) {
  const extracurriculars = items.filter((i) => i.type === 'extracurricular');
  const certifications = items.filter((i) => i.type === 'certification');
  const hobbies = items.filter((i) => i.type === 'hobby');

  return (
    <section id="experience" className="py-24 md:py-28 border-b border-slate-200/80 bg-[#FAFAFC]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#2563EB] font-medium">
              05 // Leadership, Credentials &amp; Craft
            </span>
            <h2 className="mt-2 text-3xl md:text-4xl font-extrabold tracking-tight text-[#111827]">
              Community roles,{' '}
              <span className="font-serif italic font-normal text-[#0F172A]">
                certifications &amp; creative pulse.
              </span>
            </h2>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="h-72 rounded-2xl bg-white border border-slate-200 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="space-y-12">
            {/* Row 1: Extracurricular Roles + Certifications */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Extracurricular Roles (7 cols) */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-7 md:p-8 shadow-editorial"
              >
                <div className="flex items-center gap-2.5 mb-6">
                  <span className="w-9 h-9 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center">
                    <HeartHandshake className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-[#111827]">Extracurricular Roles</h3>
                    <p className="text-xs text-slate-500">Leadership, service &amp; campus forums</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {extracurriculars.map((role) => (
                    <div
                      key={role._id || role.title}
                      className="p-5 rounded-xl bg-[#FAFAFC] border border-slate-200/80 hover:border-[#2563EB]/50 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h4 className="font-bold text-sm text-[#111827]">{role.title}</h4>
                        <span className="font-mono text-[10px] text-slate-400">
                          {role.period}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-[#2563EB] mb-2">{role.role}</p>
                      <p className="text-xs text-slate-600 leading-relaxed">{role.description}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Certifications (5 cols) */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: 0.08 }}
                className="lg:col-span-5 bg-[#0F172A] text-white rounded-2xl p-7 md:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-6">
                    <span className="w-9 h-9 rounded-xl bg-white/10 text-blue-300 flex items-center justify-center">
                      <Award className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold">Certifications</h3>
                      <p className="text-xs text-slate-400">Verified technical credentials</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {certifications.map((cert) => (
                      <div
                        key={cert._id || cert.title}
                        className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-blue-400/50 transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="font-bold text-sm text-white">{cert.title}</h4>
                          <span className="font-mono text-[10px] text-blue-300 uppercase">
                            {cert.role}
                          </span>
                        </div>
                        <p className="text-xs text-blue-200 mt-1">{cert.organization}</p>
                        <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                          {cert.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Row 2: Hobbies & Creative Interests Grid */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              className="bg-white border border-slate-200/90 rounded-2xl p-7 md:p-8"
            >
              <div className="flex items-center gap-2.5 mb-6">
                <span className="w-9 h-9 rounded-xl bg-slate-100 text-[#0F172A] flex items-center justify-center">
                  <Palette className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-[#111827]">
                    Hobbies &amp; Creative Interests
                  </h3>
                  <p className="text-xs text-slate-500">
                    What keeps my visual intuition and curiosity sharp
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {hobbies.map((hobby) => (
                  <div
                    key={hobby._id || hobby.title}
                    className="p-5 rounded-xl bg-[#FAFAFC] border border-slate-200/80 hover:border-[#0F172A]/40 transition-colors"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#2563EB] mb-1.5">
                      {hobby.role}
                    </p>
                    <h4 className="font-bold text-sm text-[#111827] mb-2">{hobby.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{hobby.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
