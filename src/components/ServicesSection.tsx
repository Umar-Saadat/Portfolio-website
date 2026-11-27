import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { FREELANCE_SERVICES } from '../data/portfolioData';
import { PROFILE_INFO } from '../config/profile';
import { Magnetic } from './MagneticButton';

interface ServicesSectionProps {
  onSelectService: (subject: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative scroll-mt-20 border-t border-white/[0.09] bg-[#101619]/45 py-24 sm:scroll-mt-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-8 border-b border-white/[0.09] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wider text-[#35D6C3]">
              04. Freelance Services
            </p>
            <h2
              id="services-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F7F5] sm:text-5xl"
            >
              Let&apos;s Build Something Intelligent.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#929C9A]">
              Practical engineering for startups, founders, and businesses
              looking to ship chatbots, Python automation, scraping pipelines,
              and machine learning applications.
            </p>
          </div>

          <div className="shrink-0">
            <Magnetic strength={0.18}>
              <a
                href={PROFILE_INFO.social.fiverr}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#B6FF4A] px-7 py-3 text-sm font-semibold text-[#080B0D] transition-colors duration-150 hover:bg-[#c8ff75] whitespace-nowrap"
              >
                Hire Me on Fiverr
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Services Editorial Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FREELANCE_SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: (idx % 3) * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative flex flex-col border border-white/[0.09] bg-[#121A1D] p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#B6FF4A]/45"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-[#35D6C3]">
                  {service.index}. Service
                </span>
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-white/15 transition-colors duration-200 group-hover:bg-[#B6FF4A]"
                />
              </div>

              <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#F5F7F5] transition-colors group-hover:text-[#B6FF4A]">
                {service.title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-[1.7] text-[#929C9A]">
                {service.description}
              </p>

              <p className="mt-5 border-t border-white/[0.07] pt-4 font-mono text-[11px] leading-relaxed text-[#929C9A]">
                {service.deliverables}
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onSelectService(service.inquirySubject)}
                  aria-label={`Discuss ${service.title}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[#F5F7F5] transition-colors duration-150 hover:text-[#B6FF4A] cursor-pointer"
                >
                  Discuss This Service
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
