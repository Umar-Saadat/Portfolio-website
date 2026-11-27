import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Send,
} from 'lucide-react';
import { PROFILE_INFO } from '../config/profile';
import {
  formatContactDraft,
  validateContactForm,
  type ContactFormValues,
} from '../utils/portfolioLogic';
import { Magnetic } from './MagneticButton';

interface ContactSectionProps {
  prefillSubject: string;
}

type SubmissionState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'sent' }
  | { status: 'setup-required'; draft: string }
  | { status: 'error'; message: string };

export function ContactSection({ prefillSubject }: ContactSectionProps) {
  const prefersReduced = useReducedMotion();
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormValues, string>>
  >({});
  const [submission, setSubmission] = useState<SubmissionState>({
    status: 'idle',
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefillSubject) {
      setValues((prev) => ({ ...prev, subject: prefillSubject }));
      setErrors((prev) => ({ ...prev, subject: undefined }));
      setSubmission({ status: 'idle' });
    }
  }, [prefillSubject]);

  const handleFieldChange = (
    field: keyof ContactFormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleFocusForm = () => {
    nameInputRef.current?.focus();
    nameInputRef.current?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'center',
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validation = validateContactForm(values);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmission({ status: 'idle' });
      return;
    }

    setErrors({});
    const endpoint = PROFILE_INFO.contactEndpoint.trim();

    if (!endpoint) {
      // Honest integration point: never pretend a message was delivered without a backend
      setSubmission({
        status: 'setup-required',
        draft: formatContactDraft(values),
      });
      return;
    }

    setSubmission({ status: 'submitting' });
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error(
          `The configured contact endpoint returned HTTP ${response.status}.`
        );
      }

      setSubmission({ status: 'sent' });
      setValues({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setSubmission({
        status: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Unable to send message through the configured endpoint.',
      });
    }
  };

  const handleCopyDraft = async (draft: string) => {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-20 border-t border-white/[0.09] py-24 sm:scroll-mt-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Headline & Direct Channels */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="font-mono text-xs tracking-wider text-[#35D6C3]">
                07. Get In Touch
              </p>
              <h2
                id="contact-heading"
                className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F7F5] sm:text-5xl"
              >
                Have an Idea? Let&apos;s Make It Real.
              </h2>
              <p className="mt-5 text-base leading-[1.75] text-[#929C9A]">
                I&apos;m always interested in discussing innovative ideas, AI
                projects, freelance opportunities, and collaborations.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Magnetic strength={0.18}>
                  <button
                    type="button"
                    onClick={handleFocusForm}
                    className="inline-flex min-h-[46px] items-center gap-2 bg-[#B6FF4A] px-6 py-2.5 text-sm font-semibold text-[#080B0D] transition-colors hover:bg-[#c8ff75] cursor-pointer"
                  >
                    Contact Me
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </Magnetic>
              </div>
            </div>

            {/* Verified Profile Links */}
            <div className="mt-12 border-t border-white/[0.09] pt-8">
              <p className="font-mono text-xs text-[#929C9A]">
                Direct Platforms
              </p>
              <div className="mt-4 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                <a
                  href={PROFILE_INFO.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[52px] items-center justify-between py-3 text-sm font-medium text-[#F5F7F5] transition-colors hover:text-[#35D6C3]"
                >
                  <span>LinkedIn</span>
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-[#929C9A] group-hover:text-[#35D6C3]">
                    Connect
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>

                <a
                  href={PROFILE_INFO.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[52px] items-center justify-between py-3 text-sm font-medium text-[#F5F7F5] transition-colors hover:text-[#B6FF4A]"
                >
                  <span>GitHub</span>
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-[#929C9A] group-hover:text-[#B6FF4A]">
                    @Umar-Saadat
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>

                <a
                  href={PROFILE_INFO.social.fiverr}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[52px] items-center justify-between py-3 text-sm font-medium text-[#F5F7F5] transition-colors hover:text-[#B6FF4A]"
                >
                  <span>Fiverr</span>
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-[#929C9A] group-hover:text-[#B6FF4A]">
                    @umar_saadat
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form & Honest Integration Point */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.5,
              delay: 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="border border-white/[0.09] bg-[#121A1D] p-6 sm:p-10 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs text-[#929C9A]"
                  >
                    Name
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? 'contact-name-error' : undefined
                    }
                    placeholder="Your full name"
                    className={`mt-2 w-full border bg-[#080B0D] px-4 py-3 text-sm text-[#F5F7F5] placeholder:text-[#929C9A]/50 transition-colors focus:outline-none ${
                      errors.name
                        ? 'border-red-400/80'
                        : 'border-white/[0.12] focus:border-[#B6FF4A]'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 text-xs text-red-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs text-[#929C9A]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? 'contact-email-error' : undefined
                    }
                    placeholder="you@domain.com"
                    className={`mt-2 w-full border bg-[#080B0D] px-4 py-3 text-sm text-[#F5F7F5] placeholder:text-[#929C9A]/50 transition-colors focus:outline-none ${
                      errors.email
                        ? 'border-red-400/80'
                        : 'border-white/[0.12] focus:border-[#B6FF4A]'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 text-xs text-red-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs text-[#929C9A]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? 'contact-subject-error' : undefined
                  }
                  placeholder="AI Chatbot, Python Automation, Collaboration..."
                  className={`mt-2 w-full border bg-[#080B0D] px-4 py-3 text-sm text-[#F5F7F5] placeholder:text-[#929C9A]/50 transition-colors focus:outline-none ${
                    errors.subject
                      ? 'border-red-400/80'
                      : 'border-white/[0.12] focus:border-[#B6FF4A]'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-2 flex items-center gap-1.5 text-xs text-red-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs text-[#929C9A]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'contact-message-error' : undefined
                  }
                  placeholder="Share your goals, timeline, and technical requirements..."
                  className={`mt-2 w-full resize-y border bg-[#080B0D] px-4 py-3 text-sm text-[#F5F7F5] placeholder:text-[#929C9A]/50 transition-colors focus:outline-none ${
                    errors.message
                      ? 'border-red-400/80'
                      : 'border-white/[0.12] focus:border-[#B6FF4A]'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-2 flex items-center gap-1.5 text-xs text-red-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={submission.status === 'submitting'}
                  className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#B6FF4A] px-7 py-3 text-sm font-semibold text-[#080B0D] transition-colors hover:bg-[#c8ff75] disabled:opacity-60 cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {submission.status === 'submitting'
                    ? 'Sending Message...'
                    : 'Send Message'}
                </button>

                <span className="font-mono text-[11px] text-[#929C9A]">
                  Validated client-side · Ready for API endpoint
                </span>
              </div>
            </form>

            {/* Honest Feedback Panel: Never fakes email delivery when unconfigured */}
            {submission.status === 'setup-required' && (
              <div
                role="status"
                aria-live="polite"
                className="mt-8 border border-[#35D6C3]/40 bg-[#080B0D] p-6"
              >
                <p className="font-mono text-xs text-[#35D6C3]">
                  Form Validated · Email Backend Not Yet Connected
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#F5F7F5]">
                  Your inquiry passed validation, but no email delivery endpoint
                  is configured yet, so this message has not been sent
                  automatically.
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#929C9A]">
                  To enable automated submissions, set{' '}
                  <code className="font-mono text-[#B6FF4A]">
                    contactEndpoint
                  </code>{' '}
                  in{' '}
                  <code className="font-mono text-[#F5F7F5]">
                    src/config/profile.ts
                  </code>{' '}
                  (e.g., a Formspree or backend API route). Meanwhile, you can
                  copy your formatted message below and reach Umar directly on
                  Fiverr or LinkedIn.
                </p>

                <pre className="mt-4 max-h-40 overflow-auto border border-white/[0.08] bg-[#101619] p-3.5 font-mono text-xs leading-relaxed text-[#929C9A] whitespace-pre-wrap">
                  {submission.draft}
                </pre>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => void handleCopyDraft(submission.draft)}
                    className="inline-flex min-h-[40px] items-center gap-2 border border-white/[0.15] bg-[#121A1D] px-4 py-2 text-xs font-semibold text-[#F5F7F5] transition-colors hover:border-[#B6FF4A] hover:text-[#B6FF4A] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#B6FF4A]" aria-hidden="true" />
                        Message Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy Formatted Message
                      </>
                    )}
                  </button>

                  <a
                    href={PROFILE_INFO.social.fiverr}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#B6FF4A]/40 px-4 py-2 text-xs font-semibold text-[#B6FF4A] transition-colors hover:bg-[#B6FF4A] hover:text-[#080B0D]"
                  >
                    Message on Fiverr
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={PROFILE_INFO.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 border border-white/[0.12] px-4 py-2 text-xs font-medium text-[#F5F7F5] transition-colors hover:border-[#35D6C3] hover:text-[#35D6C3]"
                  >
                    Connect on LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}

            {submission.status === 'sent' && (
              <div
                role="status"
                aria-live="polite"
                className="mt-8 border border-[#B6FF4A]/40 bg-[#080B0D] p-5 text-sm text-[#F5F7F5]"
              >
                <span className="font-semibold text-[#B6FF4A]">
                  Message delivered.
                </span>{' '}
                Thank you for reaching out — Umar will review your inquiry and
                respond soon.
              </div>
            )}

            {submission.status === 'error' && (
              <div
                role="alert"
                className="mt-8 border border-red-400/40 bg-[#080B0D] p-5 text-sm text-red-300"
              >
                {submission.message}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
