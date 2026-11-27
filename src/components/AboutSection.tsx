import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, GraduationCap, MapPin, Briefcase } from 'lucide-react';
import { PROFILE_INFO } from '../config/profile';
import { ProfilePortrait } from './ProfilePortrait';

export function AboutSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-20 py-24 sm:scroll-mt-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-white/[0.09] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#35D6C3]">
              01. Profile &amp; Background
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F7F5] sm:text-5xl"
            >
              A Little About Me.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#929C9A]">
            Combining academic rigor in Artificial Intelligence with hands-on
            freelance engineering for real-world software products.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Portrait & Factual Identity Block */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="border border-white/[0.09] bg-[#101619] p-3">
              <ProfilePortrait variant="about" />
            </div>

            {/* Clean factual metadata table below portrait */}
            <dl className="mt-6 divide-y divide-white/[0.09] border-y border-white/[0.09]">
              <div className="flex items-start justify-between gap-4 py-4">
                <dt className="inline-flex items-center gap-2 font-mono text-xs text-[#929C9A]">
                  <GraduationCap
                    className="h-3.5 w-3.5 text-[#35D6C3]"
                    aria-hidden="true"
                  />
                  Education
                </dt>
                <dd className="text-right text-sm font-medium text-[#F5F7F5]">
                  {PROFILE_INFO.education.degree}
                  <span className="block text-xs font-normal text-[#929C9A]">
                    {PROFILE_INFO.education.institution}
                  </span>
                  <span className="mt-0.5 block font-mono text-xs tabular-nums text-[#B6FF4A]">
                    {PROFILE_INFO.education.period}
                  </span>
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4 py-4">
                <dt className="inline-flex items-center gap-2 font-mono text-xs text-[#929C9A]">
                  <Briefcase
                    className="h-3.5 w-3.5 text-[#35D6C3]"
                    aria-hidden="true"
                  />
                  Freelance
                </dt>
                <dd className="text-right text-sm font-medium text-[#F5F7F5]">
                  <a
                    href={PROFILE_INFO.social.fiverr}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#B6FF4A]"
                  >
                    Fiverr (@umar_saadat)
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4 py-4">
                <dt className="inline-flex items-center gap-2 font-mono text-xs text-[#929C9A]">
                  <MapPin
                    className="h-3.5 w-3.5 text-[#35D6C3]"
                    aria-hidden="true"
                  />
                  Location
                </dt>
                <dd className="text-right text-sm font-medium text-[#F5F7F5]">
                  {PROFILE_INFO.location}
                </dd>
              </div>
            </dl>
          </motion.div>

          {/* Right Column: Editorial Prose & Focus Disciplines */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.55,
              delay: 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div className="space-y-6 text-base leading-[1.8] text-[#929C9A] sm:text-[17px]">
              <p className="text-xl font-medium leading-[1.6] text-[#F5F7F5] sm:text-2xl">
                I&apos;m Umar Saadat, a BS Artificial Intelligence student at
                COMSATS University Islamabad, Wah Campus. I enjoy transforming
                ideas into practical software solutions using Python, artificial
                intelligence, machine learning, and modern development
                technologies.
              </p>

              <p>
                My interests include intelligent automation, AI-powered
                applications, backend development, natural language processing,
                and building useful products that solve real-world problems.
              </p>

              <p>
                Alongside my academic journey, I work as a freelancer, helping
                clients with chatbot development, Python automation, web
                scraping, desktop applications, and custom software solutions.
              </p>

              <p>
                I believe in continuous learning, practical problem-solving, and
                building technology that makes a difference.
              </p>
            </div>

            {/* Structured Engineering Pillars (clean grid, no pill badges) */}
            <div className="mt-12 grid grid-cols-1 gap-6 border-t border-white/[0.09] pt-10 sm:grid-cols-2">
              <div className="border border-white/[0.09] bg-[#121A1D] p-6">
                <p className="font-mono text-xs text-[#B6FF4A]">
                  01 · Intelligent Systems
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#F5F7F5]">
                  Applied AI &amp; Machine Learning
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#929C9A]">
                  Designing end-to-end ML models, natural language interfaces,
                  RAG workflows, and Gemini-powered conversational systems.
                </p>
              </div>

              <div className="border border-white/[0.09] bg-[#121A1D] p-6">
                <p className="font-mono text-xs text-[#35D6C3]">
                  02 · Practical Software
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#F5F7F5]">
                  Python Backends &amp; Automation
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#929C9A]">
                  Shipping reliable FastAPI services, n8n automations, MySQL
                  desktop software, and structured data extraction tools.
                </p>
              </div>
            </div>

            {/* Direct links to verified profiles */}
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-medium">
              <a
                href={PROFILE_INFO.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#F5F7F5] transition-colors hover:text-[#B6FF4A]"
              >
                GitHub Profile
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#F5F7F5] transition-colors hover:text-[#35D6C3]"
              >
                LinkedIn Profile
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#timeline"
                className="inline-flex items-center gap-1.5 text-[#929C9A] transition-colors hover:text-[#F5F7F5]"
              >
                View Academic &amp; Freelance Timeline
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
