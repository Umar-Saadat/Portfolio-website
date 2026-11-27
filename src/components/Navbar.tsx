import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';
import { PROFILE_INFO } from '../config/profile';
import { Magnetic } from './MagneticButton';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith('#')) return;
    event.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-white/[0.09] bg-[#080B0D]/90 backdrop-blur-md'
          : 'border-b border-transparent bg-[#080B0D]/60 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-6 px-5 sm:h-20 sm:px-8 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="font-display text-lg font-bold tracking-tight text-[#F5F7F5] transition-colors hover:text-[#B6FF4A] whitespace-nowrap shrink-0"
        >
          {PROFILE_INFO.brandLogo}
        </a>

        {/* Zone 2: Clean single-line navigation links with animated active indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#F5F7F5]'
                    : 'text-[#929C9A] hover:text-[#F5F7F5]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="argon-nav-indicator"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 32,
                    }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#B6FF4A]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Availability text & Primary Action */}
        <div className="hidden items-center gap-6 md:flex shrink-0">
          <span className="hidden items-center gap-2 font-mono text-xs text-[#929C9A] xl:inline-flex whitespace-nowrap shrink-0">
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 bg-[#B6FF4A]"
            />
            {PROFILE_INFO.availabilityLabel}
          </span>
          <Magnetic strength={0.18}>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="inline-flex h-10 items-center gap-2 bg-[#B6FF4A] px-5 text-sm font-semibold text-[#080B0D] transition-colors duration-150 hover:bg-[#c8ff75] whitespace-nowrap shrink-0"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Magnetic>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center border border-white/[0.09] bg-[#101619] text-[#F5F7F5] transition-colors hover:border-[#B6FF4A]/40 md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Custom Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-white/[0.09] bg-[#080B0D] px-5 pb-6 pt-4 md:hidden"
          >
            <div className="mb-4 flex items-center gap-2 font-mono text-xs text-[#929C9A]">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 bg-[#B6FF4A]"
              />
              <span>{PROFILE_INFO.availabilityLabel}</span>
            </div>
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`flex min-h-[44px] items-center justify-between border-b border-white/[0.06] py-3 text-base font-medium transition-colors ${
                      isActive ? 'text-[#B6FF4A]' : 'text-[#F5F7F5]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="font-mono text-xs text-[#B6FF4A]">
                        Active
                      </span>
                    )}
                  </a>
                );
              })}
            </nav>
            <div className="mt-5">
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#B6FF4A] px-5 py-3 text-sm font-semibold text-[#080B0D] transition-colors hover:bg-[#c8ff75]"
              >
                Let&apos;s Talk
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
