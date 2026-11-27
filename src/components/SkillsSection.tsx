import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  SKILL_CATEGORIES,
  type SkillCategoryId,
} from '../data/portfolioData';
import { filterSkillCategories } from '../utils/portfolioLogic';

type ActiveSkillTab = 'all' | SkillCategoryId;

const SKILL_TABS: { id: ActiveSkillTab; label: string }[] = [
  { id: 'all', label: 'All Domains' },
  { id: 'programming', label: 'Programming' },
  { id: 'ai-ml', label: 'AI & Machine Learning' },
  { id: 'ai-engineering', label: 'AI Engineering' },
  { id: 'backend-db', label: 'Backend & Database' },
];

export function SkillsSection() {
  const [activeTab, setActiveTab] = useState<ActiveSkillTab>('all');
  const [hoveredDomain, setHoveredDomain] = useState<SkillCategoryId | null>(
    null
  );
  const prefersReduced = useReducedMotion();

  const visibleCategories = filterSkillCategories(SKILL_CATEGORIES, activeTab);
  const highlightedDomain =
    hoveredDomain ?? (activeTab === 'all' ? null : activeTab);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-20 border-t border-white/[0.09] bg-[#101619]/45 py-24 sm:scroll-mt-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/[0.09] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#35D6C3]">
              02. Technical Stack
            </p>
            <h2
              id="skills-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F7F5] sm:text-5xl"
            >
              Capabilities &amp; Architecture.
            </h2>
          </div>

          {/* Interactive category segmented control */}
          <div
            role="tablist"
            aria-label="Filter technical skills by domain"
            className="flex flex-wrap items-center gap-1.5 border border-white/[0.09] bg-[#080B0D] p-1.5"
          >
            {SKILL_TABS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[38px] px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#B6FF4A] text-[#080B0D]'
                      : 'text-[#929C9A] hover:text-[#F5F7F5]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Neon Argon Stack Architecture Diagram */}
        <div className="mb-10 border border-white/[0.09] bg-[#080B0D] p-6 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-[#929C9A]">
                System Topology
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-[#F5F7F5]">
                From Raw Data to Deployed AI Systems
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#929C9A]">
                Select any domain tab above or inspect a stack card below to
                highlight how languages, ML modeling, LLM engineering, and
                backend persistence connect across my projects.
              </p>
            </div>

            <div className="lg:col-span-7">
              <svg
                viewBox="0 0 640 150"
                role="img"
                aria-label="Interactive architecture diagram showing Programming, AI and Machine Learning, AI Engineering, and Backend and Database layers"
                className="h-auto w-full"
              >
                {/* Connecting horizontal optical lines */}
                <line
                  x1="80"
                  y1="75"
                  x2="560"
                  y2="75"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1.5"
                />
                <line
                  x1="80"
                  y1="75"
                  x2="240"
                  y2="75"
                  stroke={
                    highlightedDomain === 'programming' ||
                    highlightedDomain === 'ai-ml' ||
                    !highlightedDomain
                      ? '#B6FF4A'
                      : 'rgba(255,255,255,0.08)'
                  }
                  strokeWidth="1.5"
                  strokeOpacity="0.65"
                />
                <line
                  x1="240"
                  y1="75"
                  x2="400"
                  y2="75"
                  stroke={
                    highlightedDomain === 'ai-ml' ||
                    highlightedDomain === 'ai-engineering' ||
                    !highlightedDomain
                      ? '#35D6C3'
                      : 'rgba(255,255,255,0.08)'
                  }
                  strokeWidth="1.5"
                  strokeOpacity="0.65"
                />
                <line
                  x1="400"
                  y1="75"
                  x2="560"
                  y2="75"
                  stroke={
                    highlightedDomain === 'ai-engineering' ||
                    highlightedDomain === 'backend-db' ||
                    !highlightedDomain
                      ? '#B6FF4A'
                      : 'rgba(255,255,255,0.08)'
                  }
                  strokeWidth="1.5"
                  strokeOpacity="0.65"
                />

                {SKILL_CATEGORIES.map((cat, idx) => {
                  const cx = 80 + idx * 160;
                  const isHighlighted =
                    !highlightedDomain || highlightedDomain === cat.id;
                  const strokeColor =
                    cat.accent === 'lime' ? '#B6FF4A' : '#35D6C3';

                  return (
                    <g
                      key={cat.id}
                      onClick={() =>
                        setActiveTab(activeTab === cat.id ? 'all' : cat.id)
                      }
                      onMouseEnter={() => setHoveredDomain(cat.id)}
                      onMouseLeave={() => setHoveredDomain(null)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={cx - 64}
                        y={36}
                        width="128"
                        height="78"
                        fill={isHighlighted ? '#121A1D' : '#0B1013'}
                        stroke={
                          isHighlighted
                            ? strokeColor
                            : 'rgba(255,255,255,0.09)'
                        }
                        strokeOpacity={isHighlighted ? 0.7 : 1}
                        strokeWidth="1"
                      />
                      <text
                        x={cx}
                        y={62}
                        textAnchor="middle"
                        fill={isHighlighted ? strokeColor : '#929C9A'}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="10"
                      >
                        {cat.index} · {cat.skills.length} tools
                      </text>
                      <text
                        x={cx}
                        y={86}
                        textAnchor="middle"
                        fill={isHighlighted ? '#F5F7F5' : '#929C9A'}
                        fontFamily="Plus Jakarta Sans, sans-serif"
                        fontSize="11.5"
                        fontWeight="600"
                      >
                        {cat.id === 'ai-ml'
                          ? 'AI & ML'
                          : cat.id === 'backend-db'
                          ? 'Backend & DB'
                          : cat.title}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>

        {/* Clean Editorial Category Grid — Zero Fabricated Percentages, Zero Pill Badges */}
        <div
          className={`grid grid-cols-1 gap-6 ${
            visibleCategories.length === 1 ? 'md:grid-cols-1' : 'md:grid-cols-2'
          }`}
        >
          {visibleCategories.map((category, idx) => (
            <motion.article
              key={category.id}
              layout={!prefersReduced}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              onMouseEnter={() => setHoveredDomain(category.id)}
              onMouseLeave={() => setHoveredDomain(null)}
              className="group border border-white/[0.09] bg-[#121A1D] p-7 transition-colors duration-200 hover:border-white/20 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <span
                    className={`font-mono text-xs ${
                      category.accent === 'lime'
                        ? 'text-[#B6FF4A]'
                        : 'text-[#35D6C3]'
                    }`}
                  >
                    {category.index}. {category.title}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#F5F7F5]">
                    {category.title}
                  </h3>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#929C9A]">
                  {category.skills.length} items
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#929C9A]">
                {category.summary}
              </p>

              {/* Structured hairline typographic skill grid (no pill chips, no fake bars) */}
              <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/[0.07] pt-5 sm:grid-cols-3">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-2 text-sm font-medium text-[#F5F7F5]/90 transition-colors duration-150 group-hover:text-[#F5F7F5]"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1 w-1 shrink-0 ${
                        category.accent === 'lime'
                          ? 'bg-[#B6FF4A]'
                          : 'bg-[#35D6C3]'
                      }`}
                    />
                    <span className="leading-snug">{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
