import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  Github,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  Users,
  Compass,
  Route,
  Cpu,
  Layers,
  Trophy,
  Link2,
  FileText,
} from 'lucide-react';

const STEPS = [
  { key: 'overview', label: '01. Overview', icon: FileText },
  { key: 'impactNotice', label: '02. Impact Notice', icon: AlertCircle },
  { key: 'problemStatement', label: '03. Problem Statement', icon: Compass },
  { key: 'targetUsers', label: '04. Target Users', icon: Users },
  { key: 'designChallenges', label: '05. Design Challenges', icon: Layers },
  { key: 'userJourney', label: '06. User Journey', icon: Route },
  { key: 'techImplementation', label: '07. Tech Implementation', icon: Cpu },
  { key: 'keyFeatures', label: '08. Key Features', icon: CheckCircle2 },
  { key: 'outcomes', label: '09. Outcomes', icon: Trophy },
  { key: 'links', label: '10. Live & Source', icon: Link2 },
];

export default function CaseStudyModal({ project, onClose }) {
  const [activeStep, setActiveStep] = useState(0);
  const [viewMode, setViewMode] = useState('step'); // 'step' | 'all'

  useEffect(() => {
    setActiveStep(0);
  }, [project?._id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (viewMode === 'step') {
        if (e.key === 'ArrowRight') setActiveStep((s) => Math.min(STEPS.length - 1, s + 1));
        if (e.key === 'ArrowLeft') setActiveStep((s) => Math.max(0, s - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose, viewMode]);

  if (!project) return null;

  const renderStepContent = (stepKey) => {
    switch (stepKey) {
      case 'overview':
        return (
          <div className="space-y-4">
            <p className="text-base md:text-lg text-[#111827] leading-relaxed">
              {project.overview}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {project.tags?.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-slate-100 text-xs font-medium text-[#0F172A]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        );
      case 'impactNotice':
        return (
          <div className="p-6 rounded-2xl bg-blue-50/80 border border-blue-200 text-[#0F172A]">
            <p className="font-mono text-xs uppercase tracking-widest text-[#2563EB] mb-2">
              Strategic Impact
            </p>
            <p className="text-base md:text-lg font-medium leading-relaxed">
              {project.impactNotice}
            </p>
          </div>
        );
      case 'problemStatement':
        return (
          <p className="text-base md:text-lg text-slate-700 leading-relaxed">
            {project.problemStatement}
          </p>
        );
      case 'targetUsers':
        return (
          <ul className="space-y-3">
            {project.targetUsers?.map((user, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 p-4 rounded-xl bg-[#FAFAFC] border border-slate-200"
              >
                <span className="w-6 h-6 rounded-full bg-[#0F172A] text-white text-xs font-mono flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="text-sm md:text-base text-[#111827]">{user}</span>
              </li>
            ))}
          </ul>
        );
      case 'designChallenges':
        return (
          <ul className="space-y-3">
            {project.designChallenges?.map((challenge, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 p-4 rounded-xl bg-[#FAFAFC] border border-slate-200"
              >
                <span className="w-2 h-2 rounded-full bg-[#2563EB] shrink-0 mt-2" />
                <span className="text-sm md:text-base text-[#111827]">{challenge}</span>
              </li>
            ))}
          </ul>
        );
      case 'userJourney':
        return (
          <div className="p-6 rounded-2xl bg-[#0F172A] text-white">
            <p className="font-mono text-xs uppercase tracking-widest text-blue-300 mb-3">
              End-to-End Flow
            </p>
            <p className="text-base md:text-lg font-medium leading-relaxed">
              {project.userJourney}
            </p>
          </div>
        );
      case 'techImplementation':
        return (
          <ul className="space-y-3">
            {project.techImplementation?.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 p-4 rounded-xl bg-[#FAFAFC] border border-slate-200"
              >
                <Cpu className="w-4 h-4 text-[#2563EB] shrink-0 mt-1" />
                <span className="text-sm md:text-base text-[#111827]">{item}</span>
              </li>
            ))}
          </ul>
        );
      case 'keyFeatures':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.keyFeatures?.map((feature, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 p-4 rounded-xl bg-[#FAFAFC] border border-slate-200"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-sm text-[#111827] font-medium">{feature}</span>
              </div>
            ))}
          </div>
        );
      case 'outcomes':
        return (
          <div className="p-6 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-[#111827]">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-700 mb-2">
              Measured &amp; Design Outcomes
            </p>
            <p className="text-base md:text-lg font-medium leading-relaxed">
              {project.outcomes}
            </p>
          </div>
        );
      case 'links':
        return (
          <div className="space-y-5">
            <p className="text-sm text-slate-600">
              Explore the live deployment or inspect the engineering repository for{' '}
              <strong>{project.title}</strong>.
            </p>
            <div className="flex flex-wrap gap-4">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition-colors"
                >
                  Open Live Project
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-slate-100 text-slate-500 text-sm font-medium">
                  Prototype / Local MERN Build
                </span>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0F172A] text-white text-sm font-semibold hover:bg-slate-800 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  View on GitHub
                </a>
              )}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const currentStep = STEPS[activeStep];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-[#0F172A]/70 backdrop-blur-sm flex items-center justify-center p-4 md:p-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-5xl max-h-[90vh] bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col"
        >
          {/* Modal Header */}
          <div className="px-6 md:px-8 py-5 border-b border-slate-200 flex items-start justify-between gap-4 bg-[#FAFAFC]">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-[#0F172A] text-white">
                  CASE STUDY {project.projectCode || `0${project.order}`}
                </span>
                <span className="font-mono text-xs text-[#2563EB] uppercase tracking-wider">
                  {project.type}
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-extrabold text-[#111827]">
                {project.title}
              </h3>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setViewMode((m) => (m === 'step' ? 'all' : 'step'))}
                className="hidden sm:inline-flex px-3.5 py-1.5 rounded-full border border-slate-300 bg-white text-xs font-semibold text-[#111827] hover:border-[#0F172A] transition-colors"
              >
                {viewMode === 'step' ? 'View All 10 Steps' : 'Interactive Step Mode'}
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study modal"
                className="w-9 h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:text-[#111827] hover:border-slate-400 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Modal Body */}
          <div className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-12">
            {/* Step Sidebar (visible in step mode) */}
            {viewMode === 'step' && (
              <aside className="md:col-span-4 border-b md:border-b-0 md:border-r border-slate-200 bg-[#FAFAFC] p-4 md:p-5 space-y-1.5">
                <p className="font-mono text-[11px] uppercase tracking-widest text-slate-400 px-2 pb-2">
                  10-Step Case Study
                </p>
                <div className="flex md:flex-col gap-1.5 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
                  {STEPS.map((step, idx) => {
                    const Icon = step.icon;
                    const isActive = idx === activeStep;
                    return (
                      <button
                        key={step.key}
                        type="button"
                        onClick={() => setActiveStep(idx)}
                        className={`shrink-0 flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left text-xs font-semibold transition-all ${
                          isActive
                            ? 'bg-[#0F172A] text-white shadow-sm'
                            : 'text-slate-600 hover:bg-white hover:text-[#111827]'
                        }`}
                      >
                        <Icon
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isActive ? 'text-[#2563EB]' : 'text-slate-400'
                          }`}
                        />
                        <span>{step.label}</span>
                      </button>
                    );
                  })}
                </div>
              </aside>
            )}

            {/* Main Content Area */}
            <div
              className={`${
                viewMode === 'step' ? 'md:col-span-8' : 'md:col-span-12'
              } p-6 md:p-8 flex flex-col justify-between`}
            >
              {viewMode === 'step' ? (
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <h4 className="text-lg md:text-xl font-bold text-[#111827]">
                      {currentStep.label}
                    </h4>
                    <span className="font-mono text-xs text-slate-400">
                      Step {activeStep + 1} / {STEPS.length}
                    </span>
                  </div>

                  <div>{renderStepContent(currentStep.key)}</div>
                </div>
              ) : (
                <div className="space-y-10">
                  {STEPS.map((step) => (
                    <div key={step.key} className="space-y-3 pb-8 border-b border-slate-100 last:border-b-0">
                      <h4 className="text-base font-mono uppercase tracking-wider text-[#2563EB] font-semibold">
                        {step.label}
                      </h4>
                      {renderStepContent(step.key)}
                    </div>
                  ))}
                </div>
              )}

              {/* Step Footer Navigation */}
              {viewMode === 'step' && (
                <div className="flex items-center justify-between pt-8 mt-8 border-t border-slate-100">
                  <button
                    type="button"
                    disabled={activeStep === 0}
                    onClick={() => setActiveStep((s) => Math.max(0, s - 1))}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-200 text-xs font-semibold text-[#111827] disabled:opacity-40 hover:border-[#0F172A] transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous
                  </button>

                  <div className="hidden sm:flex items-center gap-1.5">
                    {STEPS.map((s, idx) => (
                      <button
                        key={s.key}
                        type="button"
                        aria-label={`Go to ${s.label}`}
                        onClick={() => setActiveStep(idx)}
                        className={`h-1.5 rounded-full transition-all ${
                          idx === activeStep ? 'w-6 bg-[#2563EB]' : 'w-1.5 bg-slate-300'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    disabled={activeStep === STEPS.length - 1}
                    onClick={() => setActiveStep((s) => Math.min(STEPS.length - 1, s + 1))}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#0F172A] text-white text-xs font-semibold disabled:opacity-40 hover:bg-[#2563EB] transition-colors"
                  >
                    Next Step
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
