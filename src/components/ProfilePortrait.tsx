import { useState } from 'react';
import { PROFILE_IMAGE, PROFILE_INFO } from '../config/profile';

interface ProfilePortraitProps {
  variant?: 'hero' | 'about';
  className?: string;
}

export function ProfilePortrait({
  variant = 'hero',
  className = '',
}: ProfilePortraitProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#080B0D] ${
        variant === 'hero'
          ? 'aspect-[4/5] w-full max-w-[440px] lg:aspect-auto lg:h-full lg:max-w-none'
          : 'aspect-[4/5] w-full'
      } ${className}`}
    >
      {/* Subtle architectural rim backdrop behind transparent/cutout studio portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            variant === 'hero'
              ? 'radial-gradient(circle at 62% 32%, rgba(53, 214, 195, 0.14) 0%, rgba(182, 255, 74, 0.05) 38%, rgba(8, 11, 13, 0) 72%)'
              : 'radial-gradient(circle at 50% 30%, rgba(53, 214, 195, 0.11) 0%, rgba(8, 11, 13, 0) 68%)',
        }}
      />

      {/* Precision architectural corner brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-20 h-4 w-4 border-l border-t border-[#B6FF4A]/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 z-20 h-4 w-4 border-r border-t border-white/20"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-20 h-4 w-4 border-b border-l border-white/20"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 z-20 h-4 w-4 border-b border-r border-[#35D6C3]/50"
      />

      {!imageError ? (
        <img
          src={PROFILE_IMAGE}
          alt={`${PROFILE_INFO.fullName} — ${PROFILE_INFO.roleHeadline}`}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="relative z-10 h-full w-full object-cover object-top transition-transform duration-500 ease-out"
        />
      ) : (
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center border border-white/10 bg-[#101619] p-8 text-center">
          <div className="mb-4 flex h-20 w-20 items-center justify-center border border-[#B6FF4A]/30 bg-[#121A1D] font-display text-2xl font-semibold text-[#B6FF4A]">
            US
          </div>
          <p className="font-display text-lg font-semibold text-[#F5F7F5]">
            {PROFILE_INFO.fullName}
          </p>
          <p className="mt-1 text-sm text-[#929C9A]">
            Portrait asset configured via PROFILE_IMAGE
          </p>
        </div>
      )}
    </div>
  );
}
