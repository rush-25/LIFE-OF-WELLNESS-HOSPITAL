import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowSquareOut,
  CaretDown,
  CaretLeft,
  CaretRight,
  CheckCircle,
  NavigationArrow,
  PaperPlaneTilt,
  SpinnerGap,
  Warning,
  WarningCircle,
  X,
} from '@phosphor-icons/react';
import { FacilityPhoto, FaqItem, RoutePath } from '../types/hospital';
import SelectDropdown from './ui/SelectDropdown';

export { SelectDropdown };

export type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'scale';

const HIDDEN_STATE: Record<RevealDirection, string> = {
  up: 'opacity-0 translate-y-9',
  down: 'opacity-0 -translate-y-9',
  left: 'opacity-0 -translate-x-10',
  right: 'opacity-0 translate-x-10',
  scale: 'opacity-0 scale-[0.95]',
};

const MOBILE_SAME_SIDE_STATE: Record<RevealDirection, string> = {
  up: 'opacity-0 translate-y-9',
  down: 'opacity-0 -translate-y-9',
  left: 'opacity-0 translate-y-8 md:translate-y-0 md:-translate-x-10',
  right: 'opacity-0 translate-y-8 md:translate-y-0 md:translate-x-10',
  scale: 'opacity-0 scale-[0.95]',
};

export function Reveal({
  children,
  className = '',
  delayMs = 0,
  direction = 'up',
  durationMs = 1550,
  mobileSameSide = false,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  direction?: RevealDirection;
  durationMs?: number;
  mobileSameSide?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenClass = mobileSameSide ? MOBILE_SAME_SIDE_STATE[direction] : HIDDEN_STATE[direction];

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${durationMs}ms`,
        transitionDelay: visible ? `${delayMs}ms` : '0ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`transition-all will-change-transform ${
        visible ? 'opacity-100 translate-x-0 translate-y-0 scale-100' : hiddenClass
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p
        className={`text-xs font-semibold uppercase tracking-[0.14em] ${light ? 'text-sky-300' : 'text-[#1B80F3]'
          }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-2 font-[Plus_Jakarta_Sans] text-2xl font-extrabold leading-tight tracking-tight sm:mt-2.5 sm:text-4xl lg:text-[2.45rem] lg:leading-[1.15] ${light ? 'text-white' : 'text-[#17324D]'
          }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-sm leading-relaxed sm:mt-3.5 sm:text-base lg:text-lg ${light ? 'text-slate-300' : 'text-[#64748B]'
            }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function PageHero({
  title,
  subtitle,
  image,
  imageAlt,
  isEmergency = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: { label: string; route?: RoutePath }[];
  onNavigate?: (route: RoutePath) => void;
  image?: string;
  imageAlt?: string;
  isEmergency?: boolean;
}) {
  return (
    <>
      {/* Mobile & Tablet Hero: Bright Top Image + Overlapping White Card with Yellow Top Bar */}
      <section className="bg-[#FFFFF0] pb-6 lg:hidden">
        {image ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#17324D] sm:aspect-[16/9]">
            <img src={image} alt={imageAlt || title} className="h-full w-full object-cover object-center" />
          </div>
        ) : (
          <div className="h-14 w-full bg-[#17324D]" />
        )}

        <div
          className={`relative z-10 mx-4 -mt-8 rounded-2xl border border-slate-200/80 border-t-4 ${isEmergency ? 'border-t-[#EC1C25]' : 'border-t-[#FFCA02]'
            } bg-white px-5 py-7 text-center shadow-[0_18px_42px_-14px_rgba(23,50,77,0.16)] sm:mx-6 sm:-mt-10 sm:px-8 sm:py-9`}
        >
          <h1 className="animate-hero-1 font-[Plus_Jakarta_Sans] text-[1.65rem] font-extrabold leading-[1.16] tracking-tight text-[#17324D] sm:text-3xl">
            {title}
          </h1>
          {subtitle && (
            <p className="animate-hero-2 mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">{subtitle}</p>
          )}
        </div>
      </section>

      {/* Desktop Full-Screen Editorial Hero */}
      <section
        className={`relative hidden min-h-[calc(100svh-76px)] items-center justify-center overflow-hidden border-b lg:flex ${isEmergency ? 'bg-[#17324D] border-[#EC1C25]/40 text-white' : 'bg-[#17324D] border-white/10 text-white'
          }`}
      >
        {image && (
          <>
            <img
              src={image}
              alt={imageAlt || title}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              className={`absolute inset-0 ${isEmergency
                  ? 'bg-gradient-to-b from-[#0F2337]/48 via-[#17324D]/35 to-[#0F2337]/58'
                  : 'bg-gradient-to-b from-[#0F2337]/38 via-[#0F2337]/25 to-[#0F2337]/50'
                }`}
            />
          </>
        )}

        <div className="relative mx-auto w-full max-w-[1600px] px-10 py-16 text-center xl:px-14">
          <div className="mx-auto flex max-w-4xl flex-col items-center">
            <h1 className="animate-hero-1 font-[Plus_Jakarta_Sans] text-5xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-[0_3px_14px_rgba(15,35,55,0.7)] xl:text-6xl">
              {title}
            </h1>

            {subtitle && (
              <p className="animate-hero-2 mt-4 max-w-2xl text-lg leading-relaxed text-white/95 drop-shadow-[0_2px_10px_rgba(15,35,55,0.75)]">
                {subtitle}
              </p>
            )}

            <div className="animate-hero-3 mt-5 h-[3px] w-14 rounded-full bg-[#FFCA02] shadow-sm" />
          </div>
        </div>
      </section>
    </>
  );
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200/80 bg-white">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex min-h-[52px] w-full items-center justify-between gap-4 px-4 py-4 text-left transition hover:bg-[#F4F7FA]/60 sm:px-6 sm:py-5 cursor-pointer"
            >
              <span className="font-[Plus_Jakarta_Sans] text-sm font-semibold text-[#17324D] sm:text-base">
                {item.question}
              </span>
              <CaretDown
                weight="bold"
                className={`h-5 w-5 shrink-0 text-[#1B80F3] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''
                  }`}
              />
            </button>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
            >
              <div className="overflow-hidden">
                <div className="px-4 pb-4 text-sm leading-relaxed text-[#64748B] sm:px-6 sm:pb-5 sm:text-base">
                  {item.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function EnquiryForm({
  defaultSubject = '',
  onNavigatePrivacy,
}: {
  defaultSubject?: string;
  onNavigatePrivacy: () => void;
}) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(defaultSubject);
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!phone.trim() || phone.replace(/[^0-9+]/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid telephone number.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!subject.trim()) {
      nextErrors.subject = 'Please select or enter an enquiry subject.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please provide a brief message (at least 10 characters).';
    }
    if (!consent) {
      nextErrors.consent = 'Please confirm your consent to our Privacy Policy before submitting.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 650);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#1B80F3]/25 bg-white p-8 shadow-sm">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1B80F3]/10 text-[#1B80F3]">
          <CheckCircle weight="duotone" className="h-7 w-7" />
        </div>
        <h3 className="mt-4 font-[Manrope] text-2xl font-bold text-[#17324D]">
          Enquiry Recorded (Interactive Prototype)
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
          Thank you, <span className="font-semibold text-[#17324D]">{fullName}</span>. Your general enquiry regarding{' '}
          <span className="font-semibold text-[#17324D]">{subject}</span> has been validated on screen.
        </p>
        <div className="mt-4 rounded-xl bg-[#F4F7FA] p-4 text-xs leading-relaxed text-[#64748B]">
          <strong className="text-[#17324D]">Prototype notice:</strong> No backend email server is connected in this
          preview. For real hospital assistance, please call{' '}
          <a href="tel:+94112260369" className="font-semibold text-[#1B80F3] underline">
            0112 260 369
          </a>{' '}
          or email{' '}
          <a href="mailto:info@cgchospital.com" className="font-semibold text-[#1B80F3] underline">
            info@cgchospital.com
          </a>
          .
        </div>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFullName('');
            setPhone('');
            setEmail('');
            setSubject(defaultSubject);
            setMessage('');
            setConsent(false);
            setErrors({});
          }}
          className="btn-secondary mt-6"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-8"
    >
      <div className="mb-5 flex items-start gap-3 rounded-xl border border-[#1B80F3]/20 bg-[#F4F7FA] p-3.5 text-xs leading-relaxed text-[#64748B] sm:mb-6 sm:p-4">
        <WarningCircle weight="duotone" className="mt-0.5 h-4 w-4 shrink-0 text-[#1B80F3]" />
        <p>
          <strong className="text-[#17324D]">General enquiries only:</strong> Please do not submit sensitive medical
          records, clinical diagnoses, or urgent emergency requests through this form.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        <div>
          <label htmlFor="enquiry-name" className="block text-sm font-medium text-[#17324D]">
            Full Name <span className="text-[#EC1C25]">*</span>
          </label>
          <input
            id="enquiry-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            className={`mt-1.5 min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-base text-[#17324D] transition placeholder:text-slate-400 focus:border-[#1B80F3] focus:outline-none sm:px-4 sm:text-sm ${errors.fullName ? 'border-[#EC1C25] bg-[#EC1C25]/5' : 'border-slate-300 bg-white'
              }`}
          />
          {errors.fullName && <p className="mt-1 text-xs text-[#EC1C25]">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="enquiry-phone" className="block text-sm font-medium text-[#17324D]">
            Phone Number <span className="text-[#EC1C25]">*</span>
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 07X XXX XXXX"
            aria-invalid={Boolean(errors.phone)}
            className={`mt-1.5 min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-base text-[#17324D] transition placeholder:text-slate-400 focus:border-[#1B80F3] focus:outline-none sm:px-4 sm:text-sm ${errors.phone ? 'border-[#EC1C25] bg-[#EC1C25]/5' : 'border-slate-300 bg-white'
              }`}
          />
          {errors.phone && <p className="mt-1 text-xs text-[#EC1C25]">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="enquiry-email" className="block text-sm font-medium text-[#17324D]">
            Email Address <span className="text-[#EC1C25]">*</span>
          </label>
          <input
            id="enquiry-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            aria-invalid={Boolean(errors.email)}
            className={`mt-1.5 min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-base text-[#17324D] transition placeholder:text-slate-400 focus:border-[#1B80F3] focus:outline-none sm:px-4 sm:text-sm ${errors.email ? 'border-[#EC1C25] bg-[#EC1C25]/5' : 'border-slate-300 bg-white'
              }`}
          />
          {errors.email && <p className="mt-1 text-xs text-[#EC1C25]">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="enquiry-subject" className="block text-sm font-medium text-[#17324D]">
            Subject <span className="text-[#EC1C25]">*</span>
          </label>
          <SelectDropdown
            id="enquiry-subject"
            value={subject}
            onChange={setSubject}
            hasError={Boolean(errors.subject)}
            placeholder="Select enquiry topic"
            className="mt-1.5"
            options={[
              'General Hospital Information',
              'Outpatient Department (OPD)',
              'Kidney Dialysis Enquiry',
              'Cardiology & Bypass Care',
              'Dental & Diagnostic Services',
              'Counselling & Patient Support',
              'Visiting Hours & Directions',
            ]}
          />
          {errors.subject && <p className="mt-1 text-xs text-[#EC1C25]">{errors.subject}</p>}
        </div>
      </div>

      <div className="mt-4 sm:mt-5">
        <label htmlFor="enquiry-message" className="block text-sm font-medium text-[#17324D]">
          Message <span className="text-[#EC1C25]">*</span>
        </label>
        <textarea
          id="enquiry-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How may our hospital reception team assist you?"
          aria-invalid={Boolean(errors.message)}
          className={`mt-1.5 w-full rounded-lg border px-3.5 py-3 text-base text-[#17324D] transition placeholder:text-slate-400 focus:border-[#1B80F3] focus:outline-none sm:px-4 sm:text-sm ${errors.message ? 'border-[#EC1C25] bg-[#EC1C25]/5' : 'border-slate-300 bg-white'
            }`}
        />
        {errors.message && <p className="mt-1 text-xs text-[#EC1C25]">{errors.message}</p>}
      </div>

      <div className="mt-4 sm:mt-5">
        <label className="flex items-start gap-3 text-xs leading-relaxed text-[#64748B] cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-300 text-[#1B80F3] focus:ring-[#1B80F3]"
          />
          <span>
            I agree to the handling of my contact details in accordance with the{' '}
            <button
              type="button"
              onClick={onNavigatePrivacy}
              className="font-semibold text-[#1B80F3] underline cursor-pointer"
            >
              Privacy Policy
            </button>{' '}
            and confirm that I have not included sensitive medical information.
          </span>
        </label>
        {errors.consent && <p className="mt-1.5 text-xs text-[#EC1C25]">{errors.consent}</p>}
      </div>

      <div className="mt-6">
        <button
          type="submit"
          disabled={submitting}
          className="btn-primary w-full disabled:opacity-60 sm:w-auto"
        >
          {submitting ? (
            <>
              <SpinnerGap weight="bold" className="h-4 w-4 animate-spin" />
              <span>Validating Enquiry...</span>
            </>
          ) : (
            <>
              <PaperPlaneTilt weight="fill" className="h-4 w-4" />
              <span>Submit Enquiry</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}

export function LightboxModal({
  photos,
  currentIndex,
  onClose,
  onChangeIndex,
}: {
  photos: FacilityPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}) {
  useEffect(() => {
    if (currentIndex === null) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((currentIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [currentIndex, photos.length, onClose, onChangeIndex]);

  if (currentIndex === null) return null;
  const photo = photos[currentIndex];

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#0F2337]/92 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative flex max-h-[90dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-[#17324D] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery lightbox"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white transition hover:bg-black/80 sm:right-4 sm:top-4 cursor-pointer"
        >
          <X weight="bold" className="h-5 w-5" />
        </button>

        <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-black">
          <img
            src={photo.image}
            alt={photo.alt}
            className="max-h-[calc(90dvh-6rem)] w-full object-contain"
          />
          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onChangeIndex((currentIndex - 1 + photos.length) % photos.length)}
                aria-label="Previous photograph"
                className="absolute left-2.5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition hover:bg-[#1B80F3] sm:left-3 sm:h-11 sm:w-11 cursor-pointer"
              >
                <CaretLeft weight="bold" className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((currentIndex + 1) % photos.length)}
                aria-label="Next photograph"
                className="absolute right-2.5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition hover:bg-[#1B80F3] sm:right-3 sm:h-11 sm:w-11 cursor-pointer"
              >
                <CaretRight weight="bold" className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        <div className="shrink-0 px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-[Manrope] text-base font-bold text-white sm:text-lg">{photo.title}</h3>
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD] sm:text-xs">
              {photo.category} · {currentIndex + 1} / {photos.length}
            </span>
          </div>
          <p className="mt-1 line-clamp-1 text-xs text-slate-300 sm:text-sm">{photo.caption}</p>
        </div>
      </div>
    </div>,
    document.body
  );
}

export function HospitalMapSection({ className = '' }: { className?: string }) {
  const [mapType, setMapType] = useState<'m' | 'k'>('m');
  const [mapSizeKey, setMapSizeKey] = useState(0);
  const mapWrapperRef = useRef<HTMLDivElement | null>(null);
  const lastWidthRef = useRef<number>(0);

  useEffect(() => {
    const el = mapWrapperRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    lastWidthRef.current = el.clientWidth;
    const observer = new ResizeObserver((entries) => {
      const nextWidth = Math.round(entries[0]?.contentRect.width || 0);
      if (lastWidthRef.current > 0 && Math.abs(nextWidth - lastWidthRef.current) > 60) {
        lastWidthRef.current = nextWidth;
        setMapSizeKey((k) => k + 1);
      } else if (lastWidthRef.current === 0 && nextWidth > 0) {
        lastWidthRef.current = nextWidth;
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const mapPlaceQuery = encodeURIComponent('Wellness Hospital, Seeduwa, Sri Lanka');
  const embedSrc = `https://www.google.com/maps?q=${mapPlaceQuery}&t=${mapType}&z=16&iwloc=A&output=embed`;
  const openMapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapPlaceQuery}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapPlaceQuery}`;

  return (
    <section className={`border-t border-slate-200/80 bg-[#FFFFF0] py-12 sm:py-16 lg:py-20 ${className}`}>
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
        {/* Top Location Bar */}
        <Reveal direction="left" durationMs={1500}>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1B80F3]">
              <span className="h-[1.5px] w-6 bg-[#FFCA02]" />
              <span>Hospital Location</span>
            </div>
            <h2 className="mt-2 font-[Plus_Jakarta_Sans] text-xl font-bold tracking-tight text-[#17324D] sm:text-2xl lg:text-[1.75rem]">
              Seeduwa, Sri Lanka — No. 385, Colombo Road, Mukalangamuwa
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Map / Satellite Pill Toggle */}
            <div
              role="group"
              aria-label="Map view mode"
              className="inline-flex w-fit items-center rounded-full border border-slate-200 bg-white p-1 shadow-xs"
            >
              <button
                type="button"
                onClick={() => setMapType('m')}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${mapType === 'm'
                  ? 'bg-[#17324D] text-white shadow-xs'
                  : 'text-[#64748B] hover:text-[#17324D]'
                  }`}
              >
                LK · Map View
              </button>
              <button
                type="button"
                onClick={() => setMapType('k')}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${mapType === 'k'
                  ? 'bg-[#17324D] text-white shadow-xs'
                  : 'text-[#64748B] hover:text-[#17324D]'
                  }`}
              >
                Satellite
              </button>
            </div>

            <a
              href={openMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full bg-[#1B80F3] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#1468C9]"
            >
              <ArrowSquareOut weight="bold" className="h-3.5 w-3.5" />
              <span>Open in Maps</span>
            </a>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Get directions to Life of Wellness Hospital"
              title="Get Directions"
              className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-[#1B80F3] shadow-xs transition hover:border-[#1B80F3] hover:bg-[#1B80F3] hover:text-white"
            >
              <NavigationArrow weight="fill" className="h-4 w-4" />
            </a>
          </div>
          </div>
        </Reveal>

        {/* Full-Width Interactive Map Container */}
        <Reveal direction="up" delayMs={140} durationMs={1600}>
          <div
            ref={mapWrapperRef}
            className="relative mt-6 h-[320px] w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-[#F4F7FA] shadow-[0_14px_36px_-14px_rgba(23,50,77,0.16)] sm:h-[440px] lg:h-[480px]"
          >
            <iframe
              key={`${mapType}-${mapSizeKey}`}
              title="Life of Wellness Hospital — No. 385, Colombo Road, Mukalangamuwa, Seeduwa"
              src={embedSrc}
              width="100%"
              height="100%"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 block h-full w-full border-0"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
