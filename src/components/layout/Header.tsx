import { ArrowRight, Heart, List, PhoneCall, X } from '@phosphor-icons/react';
import { HOSPITAL_INFO } from '../../data/hospitalData';
import { MegaMenuItem, MegaMenuKey, RoutePath } from '../../types/navigation';
import BrandLogo from '../BrandLogo';
import { MegaMenuPanel, Navbar } from './Navbar';

interface HeaderProps {
  currentRoute: RoutePath;
  scrolled: boolean;
  scrollProgress: number;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
  openDropdown: MegaMenuKey | null;
  setOpenDropdown: (key: MegaMenuKey | null) => void;
  onLinkClick: (route: RoutePath) => void;
  onMenuItemClick: (item: MegaMenuItem) => void;
}

export default function Header({
  currentRoute,
  scrolled,
  scrollProgress,
  mobileOpen,
  setMobileOpen,
  openDropdown,
  setOpenDropdown,
  onLinkClick,
  onMenuItemClick,
}: HeaderProps) {
  return (
    <header
      onMouseLeave={() => setOpenDropdown(null)}
      className={`sticky top-0 z-40 border-b transition-all duration-200 ${
        scrolled ? 'border-slate-200 bg-white shadow-sm' : 'border-slate-200/80 bg-[#FFFFF0]/95 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-2 px-4 sm:h-[76px] sm:px-6 lg:px-10 xl:px-14">
        <button
          type="button"
          onClick={() => onLinkClick('/')}
          aria-label="Life of Wellness Hospital Home"
          className="min-w-0 shrink text-left cursor-pointer"
        >
          <BrandLogo variant="light" />
        </button>

        <Navbar
          currentRoute={currentRoute}
          openDropdown={openDropdown}
          setOpenDropdown={setOpenDropdown}
          onLinkClick={onLinkClick}
          onMenuItemClick={onMenuItemClick}
        />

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
            onClick={() => onLinkClick('/services')}
            aria-label="Explore clinical services"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1B80F3] text-white shadow-xs transition hover:bg-[#1468C9] sm:hidden cursor-pointer"
          >
            <Heart weight="fill" className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => onLinkClick('/contact')}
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

      {/* Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#1B80F3] transition-transform duration-75 ease-out"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <MegaMenuPanel
        currentRoute={currentRoute}
        openDropdown={openDropdown}
        onMenuItemClick={onMenuItemClick}
      />
    </header>
  );
}
