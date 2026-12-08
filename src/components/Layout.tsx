import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  CalendarCheck,
  CaretDown,
  Clock,
  EnvelopeSimple,
  Heart,
  Hospital,
  List,
  MapPin,
  PhoneCall,
  Stethoscope,
  X,
} from '@phosphor-icons/react';
import BrandLogo from './BrandLogo';
import { HOSPITAL_INFO, SERVICES } from '../data/hospitalData';
import { RoutePath } from '../types/hospital';

interface LayoutProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
  children: React.ReactNode;
}

export default function Layout({ currentRoute, onNavigate, children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<'services' | null>(null);
  const [openDropdown, setOpenDropdown] = useState<'services' | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      setShowBackTop(window.scrollY > 420);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (route: RoutePath) => {
    setMobileOpen(false);
    setOpenDropdown(null);
    setMobileSubmenu(null);
    onNavigate(route);
  };

  const isActive = (route: RoutePath) => {
    if (route === '/') return currentRoute === '/';
    return currentRoute === route || currentRoute.startsWith(`${route}/`);
  };

  return (
    <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-clip bg-[#FFFFF0] text-[#17324D]">
      {/* Skip to content link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[#1B80F3] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Sticky Main Header */}
      <header
        className={`sticky top-0 z-40 border-b transition-all duration-200 ${
          scrolled ? 'border-slate-200 bg-white shadow-sm' : 'border-slate-200/80 bg-[#FFFFF0]/95 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-2 px-4 sm:h-[76px] sm:px-6 lg:px-10 xl:px-14">
          {/* Left: Hospital Logo */}
          <button
            type="button"
            onClick={() => handleLinkClick('/')}
            aria-label="Life of Wellness Hospital Home"
            className="min-w-0 shrink text-left cursor-pointer"
          >
            <BrandLogo variant="light" />
          </button>

          {/* Centre: Desktop Navigation — Clean Editorial Underline Style */}
          <nav aria-label="Main navigation" className="hidden h-full items-center gap-1 lg:flex">
            <button
              type="button"
              onClick={() => handleLinkClick('/')}
              className={`relative flex h-full items-center px-3.5 text-sm font-medium transition cursor-pointer ${
                isActive('/')
                  ? 'text-[#1B80F3] font-semibold after:absolute after:inset-x-3 after:bottom-0 after:h-[2.5px] after:bg-[#1B80F3]'
                  : 'text-[#17324D] hover:text-[#1B80F3]'
              }`}
            >
              Home
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('/about')}
              className={`relative flex h-full items-center px-3.5 text-sm font-medium transition cursor-pointer ${
                isActive('/about')
                  ? 'text-[#1B80F3] font-semibold after:absolute after:inset-x-3 after:bottom-0 after:h-[2.5px] after:bg-[#1B80F3]'
                  : 'text-[#17324D] hover:text-[#1B80F3]'
              }`}
            >
              About Us
            </button>

            {/* Services Dropdown */}
            <div
              className="relative flex h-full items-center"
              onMouseEnter={() => setOpenDropdown('services')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'services'}
                onClick={() => handleLinkClick('/services')}
                className={`relative flex h-full items-center gap-1 px-3.5 text-sm font-medium transition cursor-pointer ${
                  isActive('/services')
                    ? 'text-[#1B80F3] font-semibold after:absolute after:inset-x-3 after:bottom-0 after:h-[2.5px] after:bg-[#1B80F3]'
                    : 'text-[#17324D] hover:text-[#1B80F3]'
                }`}
              >
                <span>Services</span>
                <CaretDown weight="bold" className="h-3.5 w-3.5 opacity-70" />
              </button>

              {openDropdown === 'services' && (
                <div className="animate-dropdown-in absolute left-0 top-full w-72 pt-0">
                  <div className="rounded-b-2xl border border-t-0 border-slate-200/90 bg-white/98 p-2 shadow-[0_20px_40px_-12px_rgba(23,50,77,0.16)] backdrop-blur-md">
                    <button
                      type="button"
                      onClick={() => handleLinkClick('/services')}
                      className="mb-1 flex w-full items-center justify-between rounded-lg bg-[#F4F7FA] px-3.5 py-2.5 text-left text-xs font-semibold text-[#1B80F3] transition hover:bg-slate-100 cursor-pointer"
                    >
                      <span>View All Clinical Services</span>
                      <span>&rarr;</span>
                    </button>
                    {SERVICES.map((service) => (
                      <button
                        key={service.slug}
                        type="button"
                        onClick={() => handleLinkClick(service.route)}
                        className={`flex w-full items-center justify-between rounded-lg px-3.5 py-2 text-left text-sm transition cursor-pointer ${
                          currentRoute === service.route
                            ? 'bg-[#1B80F3]/8 font-semibold text-[#1B80F3]'
                            : 'text-[#17324D] hover:bg-[#F4F7FA] hover:text-[#1B80F3]'
                        }`}
                      >
                        <span>{service.title}</span>
                        {service.isEmergency && (
                          <span className="h-2 w-2 rounded-full bg-[#EC1C25]" title="24/7 Urgent Care" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleLinkClick('/doctors')}
              className={`relative flex h-full items-center px-3.5 text-sm font-medium transition cursor-pointer ${
                isActive('/doctors')
                  ? 'text-[#1B80F3] font-semibold after:absolute after:inset-x-3 after:bottom-0 after:h-[2.5px] after:bg-[#1B80F3]'
                  : 'text-[#17324D] hover:text-[#1B80F3]'
              }`}
            >
              Doctors
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('/facilities')}
              className={`relative flex h-full items-center px-3.5 text-sm font-medium transition cursor-pointer ${
                isActive('/facilities')
                  ? 'text-[#1B80F3] font-semibold after:absolute after:inset-x-3 after:bottom-0 after:h-[2.5px] after:bg-[#1B80F3]'
                  : 'text-[#17324D] hover:text-[#1B80F3]'
              }`}
            >
              Facilities
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('/news')}
              className={`relative flex h-full items-center px-3.5 text-sm font-medium transition cursor-pointer ${
                isActive('/news')
                  ? 'text-[#1B80F3] font-semibold after:absolute after:inset-x-3 after:bottom-0 after:h-[2.5px] after:bg-[#1B80F3]'
                  : 'text-[#17324D] hover:text-[#1B80F3]'
              }`}
            >
              News &amp; Insights
            </button>
          </nav>

          {/* Right: Contact / Enquiry CTA + Mobile Quick Icons & Menu Toggle */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <a
              href={HOSPITAL_INFO.phoneHref}
              aria-label={`Call 24/7 Emergency Hotline ${HOSPITAL_INFO.phoneDisplay}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#EC1C25] text-white shadow-xs transition hover:bg-[#c8161e] sm:hidden"
            >
              <PhoneCall weight="fill" className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => handleLinkClick('/services')}
              aria-label="Explore clinical services"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1B80F3] text-white shadow-xs transition hover:bg-[#1468C9] sm:hidden cursor-pointer"
            >
              <Heart weight="fill" className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('/contact')}
              className="btn-primary hidden min-h-[42px] px-5 py-2 sm:inline-flex"
            >
              <span>Contact Us</span>
              <ArrowRight weight="bold" className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(!mobileOpen)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#17324D] transition hover:bg-[#F4F7FA] lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X weight="bold" className="h-6 w-6" /> : <List weight="bold" className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Subtle GPU-accelerated Scroll Progress Bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#1B80F3] transition-transform duration-75 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </header>

      {/* Full-Screen Mobile Navigation Overlay */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="animate-menu-in fixed inset-0 z-50 flex h-[100dvh] w-full flex-col overflow-hidden bg-gradient-to-b from-[#17324D] via-[#132B43] to-[#0F2337] text-white lg:hidden"
        >
          {/* Subtle Ambient Brand Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#1B80F3]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 bottom-24 h-64 w-64 rounded-full bg-[#1B80F3]/10 blur-3xl"
          />

          {/* Top Bar */}
          <div className="relative flex h-16 shrink-0 items-center justify-between border-b border-white/10 px-5 sm:h-[76px] sm:px-6">
            <button
              type="button"
              onClick={() => handleLinkClick('/')}
              aria-label="Life of Wellness Hospital Home"
              className="text-left cursor-pointer"
            >
              <BrandLogo variant="dark" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition hover:bg-white hover:text-[#17324D] active:scale-95 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Scrollable Editorial Navigation Body */}
          <div className="relative flex-1 overflow-y-auto px-5 py-5 sm:px-8">
            <div className="mx-auto max-w-lg">
              {/* Primary Navigation List */}
              <nav aria-label="Mobile navigation" className="space-y-1.5">
                {[
                  { label: 'Home', route: '/' as RoutePath },
                  { label: 'About Us', route: '/about' as RoutePath },
                ].map((item) => {
                  const active = isActive(item.route);
                  return (
                    <button
                      key={item.route}
                      type="button"
                      onClick={() => handleLinkClick(item.route)}
                      className={`group flex min-h-[54px] w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition-all duration-200 cursor-pointer ${
                        active
                          ? 'bg-white/12 text-white ring-1 ring-white/15'
                          : 'text-slate-200 hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      <span className="font-[Plus_Jakarta_Sans] text-[1.2rem] font-bold tracking-tight">
                        {item.label}
                      </span>
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
                          active
                            ? 'bg-[#1B80F3] text-white'
                            : 'bg-white/[0.06] text-slate-300 group-hover:bg-white/15 group-hover:text-white'
                        }`}
                      >
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </button>
                  );
                })}

                {/* Expandable Services Drawer */}
                <div className="rounded-2xl transition">
                  <button
                    type="button"
                    aria-expanded={mobileSubmenu === 'services'}
                    onClick={() => setMobileSubmenu(mobileSubmenu === 'services' ? null : 'services')}
                    className={`group flex min-h-[54px] w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition-all duration-200 cursor-pointer ${
                      isActive('/services') || mobileSubmenu === 'services'
                        ? 'bg-white/12 text-white ring-1 ring-white/15'
                        : 'text-slate-200 hover:bg-white/[0.06] hover:text-white'
                    }`}
                  >
                    <span className="font-[Plus_Jakarta_Sans] text-[1.2rem] font-bold tracking-tight">
                      Clinical Services
                    </span>
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
                        mobileSubmenu === 'services'
                          ? 'bg-[#1B80F3] text-white'
                          : 'bg-white/[0.06] text-slate-300 group-hover:bg-white/15'
                      }`}
                    >
                      <CaretDown
                        weight="bold"
                        className={`h-4 w-4 transition-transform duration-200 ${
                          mobileSubmenu === 'services' ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </button>

                  {mobileSubmenu === 'services' && (
                    <div className="mt-2 rounded-2xl border border-white/10 bg-[#0F2337]/80 p-2.5 backdrop-blur-md">
                      <button
                        type="button"
                        onClick={() => handleLinkClick('/services')}
                        className="mb-1.5 flex min-h-[42px] w-full items-center justify-between rounded-xl bg-[#1B80F3]/20 px-3.5 py-2 text-left text-xs font-bold uppercase tracking-wider text-sky-200 transition hover:bg-[#1B80F3]/30 cursor-pointer"
                      >
                        <span>All 7 Clinical Services</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                        {SERVICES.map((service) => (
                          <button
                            key={service.slug}
                            type="button"
                            onClick={() => handleLinkClick(service.route)}
                            className={`flex min-h-[42px] items-center justify-between rounded-xl px-3.5 py-2 text-left text-sm transition cursor-pointer ${
                              currentRoute === service.route
                                ? 'bg-[#1B80F3] font-semibold text-white'
                                : 'text-slate-200 hover:bg-white/10 hover:text-white'
                            }`}
                          >
                            <span>{service.shortTitle}</span>
                            {service.isEmergency && (
                              <span className="h-2 w-2 shrink-0 rounded-full bg-[#EC1C25]" title="24/7 Urgent Care" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {[
                  { label: 'Doctors & Medical Team', route: '/doctors' as RoutePath },
                  { label: 'Facilities', route: '/facilities' as RoutePath },
                  { label: 'Patient Stories', route: '/patient-stories' as RoutePath },
                  { label: 'News & Health Insights', route: '/news' as RoutePath },
                ].map((item) => {
                  const active = isActive(item.route);
                  return (
                    <button
                      key={item.route}
                      type="button"
                      onClick={() => handleLinkClick(item.route)}
                      className={`group flex min-h-[54px] w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition-all duration-200 cursor-pointer ${
                        active
                          ? 'bg-white/12 text-white ring-1 ring-white/15'
                          : 'text-slate-200 hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      <span className="font-[Plus_Jakarta_Sans] text-[1.2rem] font-bold tracking-tight">
                        {item.label}
                      </span>
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
                          active
                            ? 'bg-[#1B80F3] text-white'
                            : 'bg-white/[0.06] text-slate-300 group-hover:bg-white/15 group-hover:text-white'
                        }`}
                      >
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Pinned Bottom Quick-Access Cards & Hospital Details */}
          <div className="relative shrink-0 border-t border-white/10 bg-[#0F2337]/90 px-5 pb-5 pt-4 backdrop-blur-xl sm:px-8">
            <div className="mx-auto max-w-lg">
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={HOSPITAL_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#EC1C25] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_6px_16px_-4px_rgba(236,28,37,0.55)] transition hover:bg-[#c8161e] active:scale-[0.98]"
                >
                  <PhoneCall weight="fill" className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{HOSPITAL_INFO.phoneDisplay}</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleLinkClick('/contact')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#1B80F3] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_6px_16px_-4px_rgba(27,128,243,0.55)] transition hover:bg-[#1468C9] active:scale-[0.98] cursor-pointer"
                >
                  <CalendarCheck weight="fill" className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">Contact Us</span>
                </button>
              </div>

              <div className="mt-3.5 flex flex-col gap-1.5 border-t border-white/10 pt-3 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  <MapPin weight="fill" className="h-3.5 w-3.5 shrink-0 text-[#FFCA02]" />
                  <span>No. 385, Colombo Road, Seeduwa</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock weight="duotone" className="h-3.5 w-3.5 shrink-0 text-[#1B80F3]" />
                  <span>Visiting: 9:00–11:00 AM · 4:00–6:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content with Smooth Route Transition */}
      <main id="main-content" className="w-full max-w-full flex-1 overflow-x-clip">
        <div key={currentRoute} className="animate-page-enter">
          {children}
        </div>
      </main>

      {/* Global Deep Navy Footer */}
      <footer className="bg-[#17324D] pb-20 text-slate-300 sm:pb-0">
        <div className="mx-auto max-w-[1600px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20 xl:px-14">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
            {/* Brand Intro */}
            <div className="sm:col-span-2 lg:col-span-4">
              <BrandLogo variant="dark" />
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:mt-5">
                Operating under the trust of the CGC Foundation in Seeduwa, Sri Lanka, Life of Wellness Hospital is
                dedicated to providing compassionate, free healthcare to people in need—regardless of religion,
                ethnicity, caste, or background.
              </p>
              <p className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#93C5FD]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFCA02]" />
                <span>Your Health, Our Mission</span>
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-[Manrope] text-sm font-bold uppercase tracking-wider text-white">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-1.5 text-sm">
                {[
                  { label: 'Home', route: '/' as RoutePath },
                  { label: 'About Us', route: '/about' as RoutePath },
                  { label: 'Services', route: '/services' as RoutePath },
                  { label: 'Doctors & Team', route: '/doctors' as RoutePath },
                  { label: 'Facilities', route: '/facilities' as RoutePath },
                  { label: 'Patient Stories', route: '/patient-stories' as RoutePath },
                  { label: 'News & Insights', route: '/news' as RoutePath },
                ].map((link) => (
                  <li key={link.route}>
                    <button
                      type="button"
                      onClick={() => handleLinkClick(link.route)}
                      className="inline-flex py-1 text-left transition hover:text-white cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Clinical Services */}
            <div className="lg:col-span-3">
              <h3 className="font-[Manrope] text-sm font-bold uppercase tracking-wider text-white">
                Clinical Services
              </h3>
              <ul className="mt-4 space-y-1.5 text-sm">
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <button
                      type="button"
                      onClick={() => handleLinkClick(service.route)}
                      className="inline-flex py-1 text-left transition hover:text-white cursor-pointer"
                    >
                      {service.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="sm:col-span-2 lg:col-span-3">
              <h3 className="font-[Manrope] text-sm font-bold uppercase tracking-wider text-white">
                Contact &amp; Location
              </h3>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin weight="duotone" className="mt-0.5 h-4 w-4 shrink-0 text-[#1B80F3]" />
                  <p className="leading-relaxed">
                    No. 385, Colombo Road,
                    <br />
                    Mukalangamuwa,
                    <br />
                    Seeduwa, Sri Lanka.
                  </p>
                </div>
                <a
                  href={HOSPITAL_INFO.phoneHref}
                  className="flex min-h-[36px] items-center gap-3 text-white transition hover:text-[#93C5FD]"
                >
                  <PhoneCall weight="duotone" className="h-4 w-4 shrink-0 text-[#1B80F3]" />
                  <span>{HOSPITAL_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={HOSPITAL_INFO.emailHref}
                  className="flex min-h-[36px] items-center gap-3 break-all transition hover:text-white"
                >
                  <EnvelopeSimple weight="duotone" className="h-4 w-4 shrink-0 text-[#1B80F3]" />
                  <span>{HOSPITAL_INFO.email}</span>
                </a>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/contact')}
                    className="btn-primary min-h-[42px] w-full px-5 py-2.5 text-xs sm:w-auto"
                  >
                    <span>Enquiry &amp; Directions</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:mt-14 sm:flex-row sm:items-center sm:pt-8">
            <p>
              &copy; {new Date().getFullYear()} Life of Wellness Hospital, Seeduwa, Sri Lanka. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <button
                type="button"
                onClick={() => handleLinkClick('/privacy-policy')}
                className="py-1 transition hover:text-white cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('/services/emergency')}
                className="py-1 transition hover:text-white cursor-pointer"
              >
                Emergency Guidance
              </button>
              <a
                href={HOSPITAL_INFO.officialWebsite}
                target="_blank"
                rel="noreferrer"
                className="py-1 transition hover:text-white"
              >
                Official Reference
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Floating Quick-Action Dock */}
      <nav
        aria-label="Mobile quick actions"
        className="fixed inset-x-3 bottom-3 z-30 rounded-2xl border border-slate-200/90 bg-white/92 px-2 py-2 shadow-[0_12px_32px_rgba(23,50,77,0.16)] backdrop-blur-xl sm:hidden"
      >
        <div className="grid grid-cols-4 gap-1">
          <button
            type="button"
            onClick={() => handleLinkClick('/facilities')}
            className={`flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-semibold transition-all duration-150 active:scale-95 cursor-pointer ${
              isActive('/facilities') ? 'bg-[#F4F7FA] text-[#1B80F3]' : 'text-[#17324D]'
            }`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#17324D] text-white shadow-xs transition-transform">
              <Hospital weight="fill" className="h-4 w-4" />
            </span>
            <span>Facilities</span>
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('/services')}
            className={`flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-semibold transition-all duration-150 active:scale-95 cursor-pointer ${
              isActive('/services') ? 'bg-[#F4F7FA] text-[#1B80F3]' : 'text-[#17324D]'
            }`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1B80F3] text-white shadow-xs transition-transform">
              <Stethoscope weight="duotone" className="h-4 w-4" />
            </span>
            <span>Services</span>
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('/contact')}
            className={`flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-semibold transition-all duration-150 active:scale-95 cursor-pointer ${
              isActive('/contact') ? 'bg-[#F4F7FA] text-[#1B80F3]' : 'text-[#17324D]'
            }`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFCA02] text-[#17324D] shadow-xs transition-transform">
              <CalendarCheck weight="fill" className="h-4 w-4" />
            </span>
            <span>Enquire</span>
          </button>

          <a
            href={HOSPITAL_INFO.phoneHref}
            className="flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-semibold text-[#17324D] transition-all duration-150 active:scale-95"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EC1C25] text-white shadow-xs transition-transform">
              <PhoneCall weight="fill" className="h-4 w-4" />
            </span>
            <span>Emergency</span>
          </a>
        </div>
      </nav>

      {/* Back to Top Button */}
      {showBackTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-24 right-4 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-[#1B80F3] text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#1468C9] sm:bottom-6 sm:right-6 cursor-pointer"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
