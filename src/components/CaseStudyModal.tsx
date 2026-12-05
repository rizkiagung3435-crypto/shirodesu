import { useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectMockup } from './ProjectMockups';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onNavigate,
}: CaseStudyModalProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNavigate('next');
      if (event.key === 'ArrowLeft') onNavigate('prev');
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-[880px] max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-black/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Close Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-black/8">
          <div className="flex items-center gap-2 text-xs text-[#6B6661] tabular-nums">
            <span className="font-bold text-[#121212]">{project.indexLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#121212] hover:bg-black/6 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Visual Showcase Stage */}
        <div
          className="px-6 py-7 flex items-center justify-center min-h-[235px]"
          style={{ backgroundColor: project.accentBg }}
        >
          <ProjectMockup projectId={project.id} />
        </div>

        {/* Case Study Details */}
        <div className="p-6 sm:p-7 space-y-5">
          <div>
            <h2
              id="case-study-title"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#121212]"
            >
              {project.title}
            </h2>
            <p className="mt-1 text-base text-[#524E4A]">{project.subtitle}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#6B6661]">
              <span className="font-semibold text-[#121212]">{project.role}</span>
              <span aria-hidden="true">·</span>
              <span>{project.tools.join(' · ')}</span>
            </div>
          </div>

          <div className="border-t border-black/8 pt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-[0.1em] text-[#121212] mb-2">
                Overview & Challenge
              </h3>
              <p className="text-sm leading-relaxed text-[#3D3A36] mb-3">{project.overview}</p>
              <p className="text-sm leading-relaxed text-[#57534E]">{project.challenge}</p>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-[0.1em] text-[#121212] mb-2">
                UX Solution & Outcomes
              </h3>
              <p className="text-sm leading-relaxed text-[#3D3A36] mb-4">{project.solution}</p>
              <ul className="space-y-2 border-t border-black/8 pt-3">
                {project.impact.map((item) => (
                  <li key={item} className="text-sm text-[#121212] font-medium flex items-start gap-2">
                    <span className="text-[#B89F80] font-bold" aria-hidden="true">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Modal Navigation Footer */}
          <div className="border-t border-black/8 pt-5 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onNavigate('prev')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#121212] bg-[#F4F2EE] hover:bg-[#EAE6DF] rounded-lg transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous Project
            </button>

            <button
              type="button"
              onClick={() => onNavigate('next')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#121212] hover:bg-[#2A2826] rounded-lg transition-colors cursor-pointer"
            >
              Next Project
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
