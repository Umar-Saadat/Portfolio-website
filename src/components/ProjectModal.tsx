import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onInquireProject: (subject: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onInquireProject,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080B0D]/85 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-white/[0.12] bg-[#121A1D]"
          >
            {/* Header Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-white/[0.09] bg-[#101619]/95 px-6 py-4 backdrop-blur-md">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#929C9A]">
                <span className="text-[#35D6C3]">{project.index}</span>
                <span aria-hidden="true">/</span>
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span
                  className={
                    project.status === 'Public Repository'
                      ? 'text-[#B6FF4A]'
                      : 'text-[#F5F7F5]'
                  }
                >
                  {project.status}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/[0.1] bg-[#080B0D] text-[#F5F7F5] transition-colors hover:border-[#B6FF4A]/60 hover:text-[#B6FF4A] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Project Visual */}
            <ProjectVisual project={project} aspect="wide" />

            {/* Modal Content */}
            <div className="p-6 sm:p-8">
              <h3
                id="project-modal-title"
                className="font-display text-2xl font-bold tracking-tight text-[#F5F7F5] sm:text-3xl"
              >
                {project.name}
              </h3>

              <p className="mt-4 text-base leading-[1.75] text-[#929C9A]">
                {project.detailedOverview}
              </p>

              {project.disclaimer && (
                <div className="mt-5 border border-[#35D6C3]/30 bg-[#080B0D] px-4 py-3 text-xs leading-relaxed text-[#929C9A]">
                  <span className="font-semibold text-[#35D6C3]">
                    Scope Notice:{' '}
                  </span>
                  {project.disclaimer}
                </div>
              )}

              {/* Key Capabilities */}
              <div className="mt-7 border-t border-white/[0.09] pt-6">
                <h4 className="font-mono text-xs tracking-wider text-[#35D6C3]">
                  Key Capabilities &amp; Architecture
                </h4>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F5F7F5]/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B6FF4A]"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Clean unboxed Technology Stack */}
              <div className="mt-7 border-t border-white/[0.09] pt-6">
                <h4 className="font-mono text-xs tracking-wider text-[#929C9A]">
                  Technology Stack
                </h4>
                <p className="mt-2.5 font-mono text-sm text-[#F5F7F5]">
                  {project.stack.join(' · ')}
                </p>
              </div>

              {/* Action Row */}
              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/[0.09] pt-6">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 bg-[#B6FF4A] px-6 py-2.5 text-sm font-semibold text-[#080B0D] transition-colors hover:bg-[#c8ff75]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    Inspect GitHub Repository
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onInquireProject(`Project Inquiry: ${project.name}`);
                    }}
                    className="inline-flex min-h-[44px] items-center gap-2 bg-[#B6FF4A] px-6 py-2.5 text-sm font-semibold text-[#080B0D] transition-colors hover:bg-[#c8ff75] cursor-pointer"
                  >
                    Ask About This Build
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 border border-white/[0.15] px-5 py-2.5 text-sm font-medium text-[#F5F7F5] transition-colors hover:border-[#35D6C3] hover:text-[#35D6C3]"
                  >
                    Live Demo
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                {project.githubUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onInquireProject(`Similar Project Request: ${project.name}`);
                    }}
                    className="inline-flex min-h-[44px] items-center gap-2 border border-white/[0.14] px-5 py-2.5 text-sm font-medium text-[#F5F7F5] transition-colors hover:border-[#35D6C3] hover:text-[#35D6C3] cursor-pointer"
                  >
                    Build Something Similar
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
