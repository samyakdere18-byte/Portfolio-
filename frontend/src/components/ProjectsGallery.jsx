import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Sparkles, ExternalLink } from 'lucide-react';

const FILTER_TABS = ['All', 'Featured', 'UI/UX & Design', 'Web Applications'];

function ProjectVisualCover({ project }) {
  const isBlue = project.accentColor === '#2563EB';

  return (
    <div
      className={`relative h-60 md:h-64 w-full overflow-hidden rounded-t-2xl border-b border-slate-200/70 p-6 flex flex-col justify-between transition-colors duration-500 ${
        isBlue
          ? 'bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#1D4ED8] text-white'
          : 'bg-gradient-to-br from-[#F1F5F9] via-[#FAFAFC] to-[#E2E8F0] text-[#0F172A]'
      }`}
    >
      {/* Subtle geometric editorial grid overlay */}
      <div
        className={`absolute inset-0 opacity-20 ${
          isBlue ? 'bg-[radial-gradient(#ffffff_1px,transparent_1px)]' : 'bg-[radial-gradient(#0F172A_1px,transparent_1px)]'
        } [background-size:18px_18px]`}
      />

      {/* Top Row: Project Code + Category */}
      <div className="relative z-10 flex items-center justify-between">
        <span
          className={`font-mono text-xs px-2.5 py-1 rounded-md ${
            isBlue ? 'bg-white/10 text-blue-200' : 'bg-[#0F172A] text-white'
          }`}
        >
          PROJECT {project.projectCode || `0${project.order}`}
        </span>
        {project.featured && (
          <span
            className={`inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full ${
              isBlue ? 'bg-[#2563EB] text-white' : 'bg-blue-100 text-[#2563EB]'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            Featured
          </span>
        )}
      </div>

      {/* Center Editorial Mockup Composition */}
      <div className="relative z-10 my-auto py-3">
        <div
          className={`rounded-xl border p-4 backdrop-blur-sm transition-transform duration-500 group-hover:-translate-y-1 ${
            isBlue
              ? 'bg-white/10 border-white/15'
              : 'bg-white/90 border-slate-200 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-400" />
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
            </div>
            <span
              className={`font-mono text-[10px] uppercase tracking-widest ${
                isBlue ? 'text-blue-200' : 'text-slate-400'
              }`}
            >
              {project.type}
            </span>
          </div>
          <p
            className={`font-serif italic text-xl md:text-2xl leading-tight line-clamp-1 ${
              isBlue ? 'text-white' : 'text-[#0F172A]'
            }`}
          >
            {project.title}
          </p>
          <p
            className={`text-xs mt-1 line-clamp-1 ${
              isBlue ? 'text-slate-200' : 'text-slate-500'
            }`}
          >
            {project.userJourney}
          </p>
        </div>
      </div>

      {/* Bottom Tagline */}
      <div className="relative z-10 flex items-center justify-between text-xs font-mono opacity-80">
        <span>10-STEP CASE STUDY</span>
        <span>CLICK TO INSPECT →</span>
      </div>
    </div>
  );
}

export default function ProjectsGallery({
  projects = [],
  activeFilter,
  onFilterChange,
  onSelectProject,
  loading,
}) {
  return (
    <section id="projects" className="py-24 md:py-28 border-b border-slate-200/80 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header + Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#2563EB] font-medium">
              04 // Selected Lookbook
            </span>
            <h2 className="mt-2 text-3xl md:text-4xl font-extrabold tracking-tight text-[#111827]">
              Curated case studies & Projects   &amp;{' '}
              <span className="font-serif italic font-normal text-[#0F172A]">
                shipped products.
              </span>
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 bg-[#FAFAFC] p-1.5 rounded-full border border-slate-200">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => onFilterChange(tab)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#0F172A] text-white shadow-sm'
                      : 'text-slate-600 hover:text-[#111827]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-[440px] rounded-2xl bg-[#FAFAFC] border border-slate-200 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <AnimatePresence mode="popLayout">
              {projects.map((project, idx) => {
                // Asymmetrical Behance lookbook rhythm on desktop
                const colSpan =
                  idx % 3 === 0 ? 'md:col-span-7' : idx % 3 === 1 ? 'md:col-span-5' : 'md:col-span-6';

                return (
                  <motion.article
                    layout
                    key={project._id || project.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35 }}
                    onClick={() => onSelectProject(project)}
                    className={`${colSpan} group cursor-pointer bg-[#FAFAFC] border border-slate-200/90 rounded-2xl overflow-hidden hover:border-[#2563EB]/60 hover:shadow-cardHover transition-all duration-300 flex flex-col justify-between`}
                  >
                    <ProjectVisualCover project={project} />

                    <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-2">
                          <span className="text-xs font-mono uppercase tracking-wider text-[#2563EB]">
                            {project.category}
                          </span>
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full hover:bg-emerald-100 transition-colors"
                            >
                              Live Demo
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>

                        <h3 className="text-xl md:text-2xl font-bold text-[#111827] group-hover:text-[#2563EB] transition-colors">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">
                          {project.tagline}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags?.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-medium text-slate-700"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <span className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                          Case Study
                          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
