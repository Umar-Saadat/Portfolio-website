import { ArrowLeft } from 'lucide-react';
import { PROFILE_INFO } from '../config/profile';

interface NotFoundViewProps {
  onReturnHome: () => void;
}

export function NotFoundView({ onReturnHome }: NotFoundViewProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#080B0D] px-6 text-center">
      <p className="font-mono text-xs tracking-wider text-[#35D6C3]">
        404 · Route Not Found
      </p>
      <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#F5F7F5] sm:text-6xl">
        Page Not Found.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[#929C9A] sm:text-base">
        The route you requested does not exist on {PROFILE_INFO.fullName}
        &apos;s portfolio. Return to the main page to explore projects, skills,
        and contact details.
      </p>
      <button
        type="button"
        onClick={onReturnHome}
        className="mt-8 inline-flex min-h-[46px] items-center gap-2 bg-[#B6FF4A] px-6 py-3 text-sm font-semibold text-[#080B0D] transition-colors hover:bg-[#c8ff75] cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Return to Portfolio
      </button>
    </main>
  );
}
