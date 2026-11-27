/**
 * Central Profile & Asset Configuration
 * ---------------------------------------------------------------------------
 * Uses Umar Saadat's uploaded photograph directly without modifications.
 * To swap the portrait later, update `PROFILE_IMAGE` below. Every section
 * (Hero, About) reads from this single configuration constant.
 */
export const PROFILE_IMAGE =
  '/assets/aistudio/WhatsApp_Image_2026-11-27_at_9.40.20_AM_5365a6cd.jpeg';

export const PROFILE_INFO = {
  brandLogo: 'UMAR.S',
  fullName: 'Umar Saadat',
  roleHeadline: 'AI Developer & Python Engineer',
  location: 'Pakistan',
  education: {
    degree: 'BS Artificial Intelligence',
    institution: 'COMSATS University Islamabad, Wah Campus',
    period: '2024–2028',
  },
  availabilityLabel: 'Available for Freelance Work',
  githubUsername: 'Umar-Saadat',
  social: {
    linkedin: 'https://www.linkedin.com/in/umar-saadat-463647342',
    github: 'https://github.com/Umar-Saadat',
    fiverr: 'https://www.fiverr.com/umar_saadat',
  },
  /**
   * Contact form delivery endpoint integration point.
   * Leave empty (`""`) until a real backend (e.g. Formspree, Resend, or custom
   * Express API route) is configured. When empty, the form validates inputs
   * and gives the visitor an honest copy/mailto handoff instead of faking delivery.
   */
  contactEndpoint: '',
  contactEmailFallback: '',
} as const;
