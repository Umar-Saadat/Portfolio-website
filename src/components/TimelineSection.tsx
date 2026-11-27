import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { TIMELINE_ENTRIES } from '../data/portfolioData';

export function TimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="timeline"
      aria-labelledby="timeline-heading"
      className="relative scroll-mt-20 border-t border-white/[0.09] bg-[#101619]/45 py-24 sm:scroll-mt-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-white/[0.09] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#35D6C3]">
              06. Journey &amp; Education
            </p>
            <h2
              id="timeline-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F7F5] sm:text-5xl"
            >
              Academic &amp; Engineering Path.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#929C9A]">
            Grounded in verified milestones across university study, practical
            software projects, and independent freelance delivery.
          </p>
        </div>

        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          {/* Static background rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[7px] top-2 w-px bg-white/[0.12] sm:left-[11px]"
          />

          {/* Scroll-driven Neon Argon progress trace */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: prefersReduced ? 1 : lineScale }}
            className="absolute bottom-0 left-[7px] top-2 w-px origin-top bg-[#B6FF4A] sm:left-[11px]"
          />

          <ol className="space-y-10">
            {TIMELINE_ENTRIES.map((entry, idx) => (
              <motion.li
                key={entry.id}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative"
              >
                {/* Node marker */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-8 top-2 h-3.5 w-3.5 border sm:-left-12 ${
                    entry.current
                      ? 'border-[#B6FF4A] bg-[#080B0D]'
                      : 'border-[#35D6C3] bg-[#080B0D]'
                  }`}
                >
                  <span
                    className={`absolute inset-[3px] ${
                      entry.current ? 'bg-[#B6FF4A]' : 'bg-[#35D6C3]'
                    }`}
                  />
                </span>

                <div className="grid grid-cols-1 gap-4 border border-white/[0.09] bg-[#121A1D] p-6 sm:p-8 lg:grid-cols-12 lg:gap-8">
                  <div className="lg:col-span-4">
                    <p className="font-mono text-xs tabular-nums text-[#B6FF4A]">
                      {entry.period}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold text-[#F5F7F5]">
                      {entry.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#35D6C3]">
                      {entry.organization}
                    </p>
                  </div>

                  <div className="lg:col-span-8 lg:flex lg:items-center">
                    <p className="text-sm leading-[1.75] text-[#929C9A] sm:text-base">
                      {entry.description}
                    </p>
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
