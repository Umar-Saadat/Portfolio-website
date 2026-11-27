import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Github } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  PROJECT_FILTERS,
  type PortfolioProject,
  type ProjectFilterCategory,
} from '../data/portfolioData';
import { filterProjectsByCategory } from '../utils/portfolioLogic';
import { ProjectVisual } from './ProjectVisual';
import { ProjectModal } from './ProjectModal';

interface ProjectsSectionProps {
  onInquireProject: (subject: string) => void;
}

export function ProjectsSection({ onInquireProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>('all');
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);
  const prefersReduced = useReducedMotion();

  const filteredProjects = filterProjectsByCategory(
    PORTFOLIO_PROJECTS,
    activeFilter
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-20 border-t border-white/[0.09] py-24 sm:scroll-mt-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Header & Filter Bar */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-white/[0.09] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#35D6C3]">
              03. Selected Works
            </p>
            <h2
              id="projects-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F7F5] sm:text-5xl"
            >
              Featured Projects.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 border border-white/[0.09] bg-[#101619] p-1.5"
          >
            {PROJECT_FILTERS.map((filter) => {
              const selected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`min-h-[38px] px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#B6FF4A] text-[#080B0D]'
                      : 'text-[#929C9A] hover:text-[#F5F7F5]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Showcase Grid */}
        <div
          data-testid="projects-grid"
          className="grid grid-cols-1 gap-8 md:grid-cols-2"
        >
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              layout={!prefersReduced}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: (index % 2) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col border border-white/[0.09] bg-[#121A1D] transition-colors duration-200 hover:border-white/25"
            >
              {/* Visual Preview */}
              <ProjectVisual project={project} />

              {/* Project Body */}
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                {/* Clean unboxed metadata kicker (zero pill enclosures) */}
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#929C9A]">
                  <span>
                    <span className="text-[#35D6C3]">{project.index}</span>
                    <span aria-hidden="true"> · </span>
                    {project.category}
                  </span>
                  <span
                    className={
                      project.status === 'Public Repository'
                        ? 'text-[#B6FF4A]'
                        : 'text-[#929C9A]'
                    }
                  >
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F5F7F5] transition-colors group-hover:text-[#B6FF4A]">
                  {project.name}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-[1.7] text-[#929C9A] sm:text-[15px]">
                  {project.shortDescription}
                </p>

                {/* Clean unboxed technology stack separated by typographic middle dots */}
                <p className="mt-5 border-t border-white/[0.07] pt-4 font-mono text-xs leading-relaxed text-[#929C9A]">
                  {project.stack.join(' · ')}
                </p>

                {/* Actions */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`View Project details for ${project.name}`}
                    className="inline-flex min-h-[42px] items-center gap-2 border border-white/[0.15] bg-[#101619] px-4 py-2 text-xs font-semibold text-[#F5F7F5] transition-colors duration-150 hover:border-[#B6FF4A] hover:text-[#B6FF4A] cursor-pointer"
                  >
                    View Project
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.name} repository on GitHub`}
                      className="inline-flex min-h-[42px] items-center gap-1.5 text-xs font-medium text-[#929C9A] transition-colors hover:text-[#35D6C3]"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      Source Code
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-[#929C9A]/75">
                      Repository Private / In Progress
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquireProject={onInquireProject}
      />
    </section>
  );
}
