import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Info,
  Loader2,
  Send,
  ShieldAlert,
  X,
} from 'lucide-react';
import { FacilityPhoto, FaqItem, RoutePath } from '../types/hospital';

export function Reveal({
  children,
  className = '',
  delayMs = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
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
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delayMs}ms`,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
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
        className={`text-xs font-semibold uppercase tracking-[0.14em] ${
          light ? 'text-sky-300' : 'text-[#1B80F3]'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-2 font-[Plus_Jakarta_Sans] text-2xl font-extrabold leading-tight tracking-tight sm:mt-2.5 sm:text-4xl lg:text-[2.45rem] lg:leading-[1.15] ${
          light ? 'text-white' : 'text-[#17324D]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-sm leading-relaxed sm:mt-3.5 sm:text-base lg:text-lg ${
            light ? 'text-slate-300' : 'text-[#64748B]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  onNavigate,
  image,
  imageAlt,
  isEmergency = false,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbs: { label: string; route?: RoutePath }[];
  onNavigate: (route: RoutePath) => void;
  image?: string;
  imageAlt?: string;
  isEmergency?: boolean;
}) {
  return (
    <section
      className={`relative overflow-hidden border-b ${
        isEmergency
          ? 'bg-[#17324D] border-[#EC1C25]/40 text-white'
          : 'bg-[#17324D] border-white/10 text-white'
      }`}
    >
      {image && (
        <>
          <img
            src={image}
            alt={imageAlt || title}
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <div
            className={`absolute inset-0 ${
              isEmergency
                ? 'bg-gradient-to-r from-[#0F2337] via-[#17324D]/92 to-[#17324D]/75'
                : 'bg-gradient-to-r from-[#0F2337] via-[#17324D]/90 to-[#17324D]/65'
            }`}
          />
        </>
      )}
      <div className="relative mx-auto max-w-[1600px] px-4 py-10 sm:px-6 sm:py-16 lg:px-10 lg:py-20 xl:px-14">
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-300 sm:mb-5">
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={`${crumb.label}-${idx}`}>
              {idx > 0 && <span className="text-slate-500">/</span>}
              {crumb.route ? (
                <button
                  type="button"
                  onClick={() => onNavigate(crumb.route!)}
                  className="py-0.5 transition hover:text-white cursor-pointer"
                >
                  {crumb.label}
                </button>
              ) : (
                <span className="text-white">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <div className="max-w-3xl">
          <p
            className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] ${
              isEmergency ? 'text-red-300' : 'text-sky-300'
            }`}
          >
            {isEmergency && <AlertTriangle className="h-3.5 w-3.5 shrink-0" />}
            <span>{eyebrow}</span>
          </p>
          <h1 className="mt-2.5 font-[Plus_Jakarta_Sans] text-[1.75rem] font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            {title}
          </h1>
          <p className="mt-3.5 text-sm leading-relaxed text-slate-200 sm:mt-4 sm:text-lg">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}

export function VerificationNotice({
  title = 'Information Verification Notice',
  message,
  tone = 'info',
}: {
  title?: string;
  message: string;
  tone?: 'info' | 'emergency';
}) {
  const isEmergency = tone === 'emergency';
  return (
    <div
      role={isEmergency ? 'alert' : 'note'}
      className={`flex items-start gap-3.5 rounded-xl border p-4 sm:p-5 ${
        isEmergency
          ? 'border-[#EC1C25]/35 bg-[#EC1C25]/5 text-[#17324D]'
          : 'border-[#1B80F3]/25 bg-[#F4F7FA] text-[#17324D]'
      }`}
    >
      {isEmergency ? (
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#EC1C25]" />
      ) : (
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1B80F3]" />
      )}
      <div className="text-sm leading-relaxed">
        <p className={`font-semibold ${isEmergency ? 'text-[#EC1C25]' : 'text-[#17324D]'}`}>{title}</p>
        <p className="mt-1 text-[#64748B]">{message}</p>
      </div>
    </div>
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
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#1B80F3] transition-transform duration-300 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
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
          <CheckCircle2 className="h-6 w-6" />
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
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#1B80F3]" />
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
            className={`mt-1.5 min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-base text-[#17324D] transition placeholder:text-slate-400 focus:border-[#1B80F3] focus:outline-none sm:px-4 sm:text-sm ${
              errors.fullName ? 'border-[#EC1C25] bg-[#EC1C25]/5' : 'border-slate-300 bg-white'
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
            className={`mt-1.5 min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-base text-[#17324D] transition placeholder:text-slate-400 focus:border-[#1B80F3] focus:outline-none sm:px-4 sm:text-sm ${
              errors.phone ? 'border-[#EC1C25] bg-[#EC1C25]/5' : 'border-slate-300 bg-white'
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
            className={`mt-1.5 min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-base text-[#17324D] transition placeholder:text-slate-400 focus:border-[#1B80F3] focus:outline-none sm:px-4 sm:text-sm ${
              errors.email ? 'border-[#EC1C25] bg-[#EC1C25]/5' : 'border-slate-300 bg-white'
            }`}
          />
          {errors.email && <p className="mt-1 text-xs text-[#EC1C25]">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="enquiry-subject" className="block text-sm font-medium text-[#17324D]">
            Subject <span className="text-[#EC1C25]">*</span>
          </label>
          <select
            id="enquiry-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            aria-invalid={Boolean(errors.subject)}
            className={`mt-1.5 min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-base text-[#17324D] transition focus:border-[#1B80F3] focus:outline-none sm:px-4 sm:text-sm ${
              errors.subject ? 'border-[#EC1C25] bg-[#EC1C25]/5' : 'border-slate-300 bg-white'
            }`}
          >
            <option value="">Select enquiry topic</option>
            <option value="General Hospital Information">General Hospital Information</option>
            <option value="Outpatient Department (OPD)">Outpatient Department (OPD)</option>
            <option value="Kidney Dialysis Enquiry">Kidney Dialysis Enquiry</option>
            <option value="Cardiology & Bypass Care">Cardiology &amp; Bypass Care</option>
            <option value="Dental & Diagnostic Services">Dental &amp; Diagnostic Services</option>
            <option value="Counselling & Patient Support">Counselling &amp; Patient Support</option>
            <option value="Visiting Hours & Directions">Visiting Hours &amp; Directions</option>
          </select>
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
          className={`mt-1.5 w-full rounded-lg border px-3.5 py-3 text-base text-[#17324D] transition placeholder:text-slate-400 focus:border-[#1B80F3] focus:outline-none sm:px-4 sm:text-sm ${
            errors.message ? 'border-[#EC1C25] bg-[#EC1C25]/5' : 'border-slate-300 bg-white'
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
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Validating Enquiry...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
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
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((currentIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentIndex, photos.length, onClose, onChangeIndex]);

  if (currentIndex === null) return null;
  const photo = photos[currentIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2337]/92 p-2.5 backdrop-blur-sm sm:p-4"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative max-h-[92dvh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-[#17324D] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery lightbox"
          className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white transition hover:bg-black/80 sm:right-4 sm:top-4 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative aspect-[4/3] w-full bg-black sm:aspect-[16/10]">
          <img src={photo.image} alt={photo.alt} className="h-full w-full object-cover" />
          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onChangeIndex((currentIndex - 1 + photos.length) % photos.length)}
                aria-label="Previous photograph"
                className="absolute left-2.5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition hover:bg-[#1B80F3] sm:left-3 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((currentIndex + 1) % photos.length)}
                aria-label="Next photograph"
                className="absolute right-2.5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition hover:bg-[#1B80F3] sm:right-3 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        <div className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD] sm:text-xs">
              {photo.category} · {currentIndex + 1} / {photos.length}
            </span>
            <h3 className="mt-1 font-[Manrope] text-lg font-bold text-white sm:text-xl">{photo.title}</h3>
            <p className="mt-1 text-xs text-slate-300 sm:text-sm">{photo.caption}</p>
            <p className="mt-1 text-[11px] text-slate-400 sm:text-xs">{photo.verificationNote}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
