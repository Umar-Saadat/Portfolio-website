import { PROFILE_INFO } from '../config/profile';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.09] bg-[#080B0D] py-14">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-[#F5F7F5]">
              UMAR SAADAT
            </p>
            <p className="mt-2 text-sm text-[#929C9A]">
              &ldquo;Building intelligent solutions, one idea at a time.&rdquo;
            </p>
          </div>

          <nav
            aria-label="Social links"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[#929C9A]"
          >
            <a
              href={PROFILE_INFO.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#35D6C3]"
            >
              LinkedIn
            </a>
            <span aria-hidden="true" className="text-white/20">
              |
            </span>
            <a
              href={PROFILE_INFO.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#B6FF4A]"
            >
              GitHub
            </a>
            <span aria-hidden="true" className="text-white/20">
              |
            </span>
            <a
              href={PROFILE_INFO.social.fiverr}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#B6FF4A]"
            >
              Fiverr
            </a>
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/[0.07] pt-6 text-xs text-[#929C9A] sm:flex-row sm:items-center">
          <p>&copy; 2026 Umar Saadat. All rights reserved.</p>
          <p className="font-mono text-[11px] text-[#929C9A]/80">
            BS Artificial Intelligence · COMSATS University Islamabad, Wah Campus
          </p>
        </div>
      </div>
    </footer>
  );
}
