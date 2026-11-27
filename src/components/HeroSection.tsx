import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Terminal } from 'lucide-react';
import { IDENTITY_MARQUEE_ITEMS } from '../data/portfolioData';
import { PROFILE_INFO } from '../config/profile';
import { Magnetic } from './MagneticButton';
import { ProfilePortrait } from './ProfilePortrait';

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const portraitY = useTransform(scrollY, [0, 600], [0, prefersReduced ? 0 : 28]);

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-24 sm:pt-28 lg:pt-32"
    >
      {/* Subtle architectural background grid & restrained argon illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 argon-grid-bg opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[480px] w-[480px] rounded-full opacity-25 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(53,214,195,0.28) 0%, rgba(182,255,74,0.08) 50%, rgba(8,11,13,0) 75%)',
        }}
      />

      <div className="relative mx-auto max-w-[1240px] px-5 pb-16 sm:px-8 lg:pb-24">
        {/* Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Typography Hierarchy & CTAs */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs tracking-wider text-[#35D6C3]"
            >
              <span>Hello, I&apos;m Umar Saadat</span>
              <span aria-hidden="true" className="text-white/25">
                /
              </span>
              <span className="text-[#929C9A]">
                {PROFILE_INFO.location} · {PROFILE_INFO.education.degree}
              </span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              initial={prefersReduced ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="font-display text-[clamp(2.6rem,5.4vw,4.75rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#F5F7F5]"
            >
              Building Intelligent{' '}
              <span className="text-[#B6FF4A]">Digital</span> Experiences.
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.16,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-7 max-w-[58ch] text-base leading-[1.7] text-[#929C9A] sm:text-lg"
            >
              I&apos;m an AI developer and Python engineer passionate about
              building intelligent applications, machine learning solutions,
              automation systems, and modern digital products.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.24,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Magnetic strength={0.2}>
                <button
                  type="button"
                  onClick={() => scrollToSection('#projects')}
                  className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#B6FF4A] px-7 py-3 text-sm font-semibold text-[#080B0D] transition-colors duration-150 hover:bg-[#c8ff75] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore My Work
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </Magnetic>

              <Magnetic strength={0.14}>
                <button
                  type="button"
                  onClick={() => scrollToSection('#contact')}
                  className="inline-flex min-h-[48px] items-center gap-2.5 border border-white/[0.14] bg-[#101619] px-7 py-3 text-sm font-semibold text-[#F5F7F5] transition-colors duration-150 hover:border-[#35D6C3]/60 hover:text-[#35D6C3] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Let&apos;s Collaborate
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </Magnetic>
            </motion.div>

            {/* Clean unboxed focus metadata row */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-12 grid grid-cols-1 gap-4 border-t border-white/[0.09] pt-6 sm:grid-cols-3"
            >
              <div>
                <p className="font-mono text-xs text-[#929C9A]">Academic Base</p>
                <p className="mt-1 text-sm font-medium text-[#F5F7F5]">
                  COMSATS Wah · BS AI
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-[#929C9A]">Core Stack</p>
                <p className="mt-1 text-sm font-medium text-[#F5F7F5]">
                  Python · ML · LLMs · FastAPI
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-[#929C9A]">Availability</p>
                <p className="mt-1 flex items-center gap-2 text-sm font-medium text-[#B6FF4A]">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 bg-[#B6FF4A]"
                  />
                  Open for Freelance
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Studio Portrait Focal Anchor + Subtle Code Detail */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.14,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{ y: portraitY }}
            className="relative flex flex-col justify-between lg:col-span-5"
          >
            <div className="relative mx-auto w-full max-w-[440px] flex-1 border border-white/[0.09] bg-[#0B1013] p-3 lg:max-w-none">
              <ProfilePortrait variant="hero" />

              {/* Subtle floating code-inspired technical card anchored cleanly inside bottom margin */}
              <div className="relative z-20 -mt-12 mx-3 border border-white/[0.09] bg-[#101619]/95 px-4 py-3.5 backdrop-blur-md">
                <div className="flex items-center justify-between gap-4 border-b border-white/[0.07] pb-2 font-mono text-[11px] text-[#929C9A]">
                  <span className="inline-flex items-center gap-1.5 text-[#35D6C3]">
                    <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                    umar_saadat.py
                  </span>
                  <span className="tabular-nums">2024–2028</span>
                </div>
                <pre className="mt-2.5 overflow-x-auto font-mono text-xs leading-relaxed text-[#F5F7F5]">
                  <code>
                    <span className="text-[#35D6C3]">focus</span> = [
                    <span className="text-[#B6FF4A]">&quot;AI Agents&quot;</span>,{' '}
                    <span className="text-[#B6FF4A]">&quot;ML&quot;</span>,{' '}
                    <span className="text-[#B6FF4A]">&quot;Python&quot;</span>]
                  </code>
                </pre>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Editorial Marquee Section Divider */}
      <div
        aria-hidden="true"
        className="border-y border-white/[0.09] bg-[#101619]/70 py-3.5"
      >
        <div className="flex w-max animate-argon-marquee items-center gap-10">
          {[...IDENTITY_MARQUEE_ITEMS, ...IDENTITY_MARQUEE_ITEMS].map(
            (item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex items-center gap-10 font-mono text-xs tracking-wide text-[#929C9A]"
              >
                <span className="whitespace-nowrap">{item}</span>
                <span className="text-[#B6FF4A]/70">·</span>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
