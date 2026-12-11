import React, { useEffect, useState } from 'react';
import { MegaMenuItem, MegaMenuKey, RoutePath } from '../../types/navigation';
import { scrollToElementById } from '../../utils/helpers';
import BackToTop from '../common/BackToTop';
import Footer from './Footer';
import Header from './Header';
import MobileMenu from './MobileMenu';

interface LayoutProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
  children: React.ReactNode;
}

export default function Layout({ currentRoute, onNavigate, children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<MegaMenuKey | 'contact' | null>(null);
  const [openDropdown, setOpenDropdown] = useState<MegaMenuKey | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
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
      scrollToElementById(item.sectionId);
    }
  };

  return (
    <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-clip bg-[#FFFFF0] text-[#17324D]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[#1B80F3] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header
        currentRoute={currentRoute}
        scrolled={scrolled}
        scrollProgress={scrollProgress}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        openDropdown={openDropdown}
        setOpenDropdown={setOpenDropdown}
        onLinkClick={handleLinkClick}
        onMenuItemClick={handleMenuItemClick}
      />

      <MobileMenu
        open={mobileOpen}
        currentRoute={currentRoute}
        mobileSubmenu={mobileSubmenu}
        setMobileSubmenu={setMobileSubmenu}
        onClose={() => setMobileOpen(false)}
        onLinkClick={handleLinkClick}
        onMenuItemClick={handleMenuItemClick}
      />

      <main id="main-content" className="w-full max-w-full flex-1 overflow-x-clip">
        <div key={currentRoute} className="animate-page-enter">
          {children}
        </div>
      </main>

      <Footer onLinkClick={handleLinkClick} />
      <BackToTop />
    </div>
  );
}
