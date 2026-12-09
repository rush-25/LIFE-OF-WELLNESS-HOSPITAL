import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  CalendarCheck,
  EnvelopeSimple,
  Heart,
  House,
  List,
  MapPin,
  Minus,
  PhoneCall,
  Plus,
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

type MegaMenuKey = 'about' | 'services' | 'doctors' | 'facilities' | 'news';

interface MegaMenuItem {
  label: string;
  route: RoutePath;
  isEmergency?: boolean;
  sectionId?: string;
  facilityCategory?: 'All' | 'Campus' | 'Clinical Suites' | 'Patient Care' | 'Support Spaces';
}

interface MegaMenuConfig {
  title: string;
  image: string;
  items: MegaMenuItem[];
}

const NAV_MEGA_MENUS: Record<MegaMenuKey, MegaMenuConfig> = {
  about: {
    title: 'About Us',
    image: '/images/hospital/reception-lounge.webp',
    items: [
      { label: 'About Us', route: '/about' },
      { label: 'Founding Vision & Leadership', route: '/about', sectionId: 'about-founding-vision' },
      { label: 'CGC Foundation Governing Board', route: '/about', sectionId: 'about-governing-board' },
      { label: 'Hospital Phases of Operation', route: '/about', sectionId: 'about-phases' },
      { label: 'Patient Stories', route: '/patient-stories' },
    ],
  },
  services: {
    title: 'Clinical Services',
    image: '/images/hospital/opd-nurse-patient.webp',
    items: [
      { label: 'All Clinical Services', route: '/services' },
      ...SERVICES.map((s) => ({ label: s.title, route: s.route, isEmergency: s.isEmergency })),
    ],
  },
  doctors: {
    title: 'Medical Team',
    image: '/images/hospital/team-opd-care.webp',
    items: [
      { label: 'All Medical Specialists', route: '/doctors' },
      { label: 'Outpatient Department Lead', route: '/doctors/outpatient-department-lead' },
      { label: 'Nephrology & Dialysis Lead', route: '/doctors/nephrology-dialysis-lead' },
      { label: 'Cardiology & Cardiac Care Lead', route: '/doctors/cardiology-cardiac-care-lead' },
      { label: 'Dental Department Lead', route: '/doctors/dental-department-lead' },
      { label: 'Diagnostics Unit Lead', route: '/doctors/diagnostics-unit-lead' },
      { label: 'Counselling & Support Lead', route: '/doctors/counselling-support-lead' },
    ],
  },
  facilities: {
    title: 'Our Facilities',
    image: '/images/hospital/campus-exterior.webp',
    items: [
      { label: 'All Hospital Facilities', route: '/facilities', facilityCategory: 'All' },
      { label: 'Campus & Main Entrance', route: '/facilities', facilityCategory: 'Campus', sectionId: 'facilities-gallery' },
      { label: 'Clinical Suites & Cath Lab', route: '/facilities', facilityCategory: 'Clinical Suites', sectionId: 'facilities-gallery' },
      { label: 'Inpatient & Dialysis Care', route: '/facilities', facilityCategory: 'Patient Care', sectionId: 'facilities-gallery' },
      { label: 'Reception & Support Spaces', route: '/facilities', facilityCategory: 'Support Spaces', sectionId: 'facilities-gallery' },
    ],
  },
  news: {
    title: 'News & Insights',
    image: '/images/hospital/community-care.webp',
    items: [
      { label: 'All Health Insights', route: '/news' },
      { label: 'Preventive Health Check-Ups', route: '/news/understanding-preventive-health-checkups' },
      { label: 'Kidney Dialysis Family Guide', route: '/news/supporting-loved-ones-through-kidney-dialysis' },
      { label: 'Heart Health & Cardiac Recovery', route: '/news/heart-health-and-preparing-for-cardiac-recovery' },
      { label: 'Emotional Wellbeing Support', route: '/news/caring-for-emotional-wellbeing-during-illness' },
    ],
  },
};

export default function Layout({ currentRoute, onNavigate, children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<MegaMenuKey | 'contact' | null>(null);
  const [openDropdown, setOpenDropdown] = useState<MegaMenuKey | null>(null);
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

  const handleMenuItemClick = (item: MegaMenuItem) => {
    if (item.facilityCategory) {
      sessionStorage.setItem('lowh_facility_cat', item.facilityCategory);
      window.dispatchEvent(new CustomEvent('lowh:select-facility-cat', { detail: item.facilityCategory }));
    }
    handleLinkClick(item.route);
    if (item.sectionId) {
      window.setTimeout(() => {
        const target = document.getElementById(item.sectionId!);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 140);
    }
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
        onMouseLeave={() => setOpenDropdown(null)}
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

          {/* Centre: Desktop Navigation — Clean Editorial Underline Style with Mega Menu */}
          <nav aria-label="Main navigation" className="hidden h-full items-center gap-1 lg:flex">
            <button
              type="button"
              onMouseEnter={() => setOpenDropdown(null)}
              onClick={() => handleLinkClick('/')}
              className={`relative flex h-full items-center px-3.5 text-sm font-medium transition cursor-pointer ${
                isActive('/')
                  ? 'text-[#1B80F3] font-semibold after:absolute after:inset-x-3 after:bottom-0 after:h-[2.5px] after:bg-[#1B80F3]'
                  : 'text-[#17324D] hover:text-[#1B80F3]'
              }`}
            >
              Home
            </button>

            {(
              [
                { key: 'about', label: 'About Us', route: '/about' },
                { key: 'services', label: 'Services', route: '/services' },
                { key: 'doctors', label: 'Doctors', route: '/doctors' },
                { key: 'facilities', label: 'Facilities', route: '/facilities' },
                { key: 'news', label: 'News & Insights', route: '/news' },
              ] as { key: MegaMenuKey; label: string; route: RoutePath }[]
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                aria-expanded={openDropdown === tab.key}
                onMouseEnter={() => setOpenDropdown(tab.key)}
                onFocus={() => setOpenDropdown(tab.key)}
                onClick={() => handleLinkClick(tab.route)}
                className={`relative flex h-full items-center px-3.5 text-sm font-medium transition cursor-pointer ${
                  isActive(tab.route) || openDropdown === tab.key
                    ? 'text-[#1B80F3] font-semibold after:absolute after:inset-x-3 after:bottom-0 after:h-[2.5px] after:bg-[#1B80F3]'
                    : 'text-[#17324D] hover:text-[#1B80F3]'
                }`}
              >
                {tab.label}
              </button>
            ))}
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

        {/* Desktop Split Mega-Menu Dropdown (All Tabs Except Home) */}
        {openDropdown && (
          <div className="absolute left-1/2 top-full z-50 hidden w-full max-w-[780px] -translate-x-1/2 px-4 pt-2 lg:block">
            <div className="animate-dropdown-in relative grid grid-cols-12 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-15px_rgba(23,50,77,0.24)]">
              {/* Left: Clean Navigation Links */}
              <div className="col-span-5 flex flex-col justify-center px-7 py-6">
                <ul className="space-y-1">
                  {NAV_MEGA_MENUS[openDropdown].items.map((item) => {
                    const activeItem =
                      !item.sectionId && !item.facilityCategory && currentRoute === item.route;
                    return (
                      <li key={`${item.route}-${item.label}`}>
                        <button
                          type="button"
                          onClick={() => handleMenuItemClick(item)}
                          className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-[15px] transition-all cursor-pointer ${
                            activeItem
                              ? 'font-semibold text-[#1B80F3]'
                              : 'font-medium text-[#17324D] hover:translate-x-1 hover:text-[#1B80F3]'
                          }`}
                        >
                          <span>{item.label}</span>
                          {item.isEmergency && (
                            <span className="h-2 w-2 shrink-0 rounded-full bg-[#EC1C25]" title="24/7 Urgent Care" />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Right: Blended Feature Photograph + Close Button + Title */}
              <div className="relative col-span-7 min-h-[310px] overflow-hidden bg-[#F4F7FA]">
                <img
                  src={NAV_MEGA_MENUS[openDropdown].image}
                  alt={NAV_MEGA_MENUS[openDropdown].title}
                  className="h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-white via-white/75 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0F2337]/65 via-[#0F2337]/25 to-transparent" />

                <span className="pointer-events-none absolute bottom-4 left-6 font-[Plus_Jakarta_Sans] text-base font-bold text-white drop-shadow-[0_2px_8px_rgba(15,35,55,0.7)]">
                  {NAV_MEGA_MENUS[openDropdown].title}
                </span>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Right-Side Slide-Over Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-50 flex justify-end bg-[#0F2337]/45 backdrop-blur-[2px] lg:hidden"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-in flex h-[100dvh] w-[82%] max-w-[340px] flex-col bg-white text-[#17324D] shadow-2xl"
          >
            {/* Drawer Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-5 py-4">
              <span className="font-[Plus_Jakarta_Sans] text-base font-bold text-[#17324D]">Menu</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#17324D] transition hover:bg-slate-100 cursor-pointer"
              >
                <X weight="bold" className="h-5 w-5" />
              </button>
            </div>

            {/* Accordion Navigation List */}
            <div className="flex-1 overflow-y-auto px-4 py-4">
              <nav aria-label="Mobile navigation" className="space-y-1">
                {/* Home */}
                <button
                  type="button"
                  onClick={() => handleLinkClick('/')}
                  className={`flex min-h-[46px] w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-left text-[15px] transition cursor-pointer ${
                    isActive('/')
                      ? 'bg-[#1B80F3]/10 font-semibold text-[#1B80F3]'
                      : 'font-medium text-[#17324D] hover:bg-slate-50'
                  }`}
                >
                  <House weight={isActive('/') ? 'fill' : 'regular'} className="h-[18px] w-[18px] shrink-0" />
                  <span>Home</span>
                </button>

                {/* Expandable Sections (All Tabs Except Home) */}
                {(
                  [
                    { key: 'about', label: 'About Us' },
                    { key: 'services', label: 'Services' },
                    { key: 'doctors', label: 'Doctors' },
                    { key: 'facilities', label: 'Facilities' },
                    { key: 'news', label: 'News & Insights' },
                  ] as { key: MegaMenuKey; label: string }[]
                ).map((section) => {
                  const isExpanded = mobileSubmenu === section.key;
                  const config = NAV_MEGA_MENUS[section.key];
                  return (
                    <div key={section.key}>
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => setMobileSubmenu(isExpanded ? null : section.key)}
                        className={`flex min-h-[46px] w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-[15px] transition cursor-pointer ${
                          isExpanded
                            ? 'bg-[#1B80F3]/8 font-semibold text-[#1B80F3]'
                            : 'font-medium text-[#17324D] hover:bg-slate-50'
                        }`}
                      >
                        <span>{section.label}</span>
                        {isExpanded ? (
                          <Minus weight="bold" className="h-3.5 w-3.5 shrink-0 text-[#1B80F3]" />
                        ) : (
                          <Plus weight="bold" className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        )}
                      </button>

                      {isExpanded && (
                        <div className="ml-3.5 mt-1 space-y-0.5 border-l border-slate-200 pl-3">
                          {config.items.map((item) => {
                            const activeItem =
                              !item.sectionId && !item.facilityCategory && currentRoute === item.route;
                            return (
                              <button
                                key={`${item.route}-${item.label}`}
                                type="button"
                                onClick={() => handleMenuItemClick(item)}
                                className={`flex min-h-[40px] w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition cursor-pointer ${
                                  activeItem
                                    ? 'bg-[#1B80F3]/10 font-semibold text-[#1B80F3]'
                                    : 'font-medium text-[#17324D] hover:bg-slate-50 hover:text-[#1B80F3]'
                                }`}
                              >
                                <span>{item.label}</span>
                                {item.isEmergency && (
                                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#EC1C25]" title="24/7 Urgent Care" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Expandable Contact Us */}
                <div>
                  <button
                    type="button"
                    aria-expanded={mobileSubmenu === 'contact'}
                    onClick={() => setMobileSubmenu(mobileSubmenu === 'contact' ? null : 'contact')}
                    className={`flex min-h-[46px] w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-[15px] transition cursor-pointer ${
                      mobileSubmenu === 'contact' || isActive('/contact')
                        ? 'bg-[#1B80F3]/8 font-semibold text-[#1B80F3]'
                        : 'font-medium text-[#17324D] hover:bg-slate-50'
                    }`}
                  >
                    <span>Contact Us</span>
                    {mobileSubmenu === 'contact' ? (
                      <Minus weight="bold" className="h-3.5 w-3.5 shrink-0 text-[#1B80F3]" />
                    ) : (
                      <Plus weight="bold" className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    )}
                  </button>

                  {mobileSubmenu === 'contact' && (
                    <div className="ml-3.5 mt-1 space-y-0.5 border-l border-slate-200 pl-3">
                      <button
                        type="button"
                        onClick={() => handleLinkClick('/contact')}
                        className={`flex min-h-[40px] w-full items-center rounded-lg px-3 py-2 text-left text-sm transition cursor-pointer ${
                          isActive('/contact')
                            ? 'bg-[#1B80F3]/10 font-semibold text-[#1B80F3]'
                            : 'font-medium text-[#17324D] hover:bg-slate-50 hover:text-[#1B80F3]'
                        }`}
                      >
                        Contact &amp; Enquiry Desk
                      </button>
                      <a
                        href={HOSPITAL_INFO.phoneHref}
                        className="flex min-h-[40px] w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-semibold text-[#EC1C25] transition hover:bg-red-50"
                      >
                        <span>24/7 Hotline: {HOSPITAL_INFO.phoneDisplay}</span>
                        <PhoneCall weight="fill" className="h-4 w-4 shrink-0" />
                      </a>
                    </div>
                  )}
                </div>
              </nav>
            </div>

            {/* Subtle Bottom Emergency Bar */}
            <div className="shrink-0 border-t border-slate-100 bg-[#F4F7FA] px-4 py-3.5">
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={HOSPITAL_INFO.phoneHref}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#EC1C25] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#c8161e]"
                >
                  <PhoneCall weight="fill" className="h-3.5 w-3.5 shrink-0" />
                  <span>{HOSPITAL_INFO.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleLinkClick('/contact')}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#1B80F3] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#1468C9] cursor-pointer"
                >
                  <CalendarCheck weight="fill" className="h-3.5 w-3.5 shrink-0" />
                  <span>Contact Us</span>
                </button>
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
      <footer className="bg-[#17324D] text-slate-300">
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

      {/* Back to Top Button */}
      {showBackTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-5 right-4 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-[#1B80F3] text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#1468C9] sm:bottom-6 sm:right-6 cursor-pointer"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
