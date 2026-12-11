import { CalendarCheck, House, Minus, PhoneCall, Plus, X } from '@phosphor-icons/react';
import { HOSPITAL_INFO } from '../../data/hospitalData';
import { MegaMenuItem, MegaMenuKey, RoutePath } from '../../types/navigation';
import { isRouteActive } from '../../utils/helpers';
import { NAV_MEGA_MENUS } from './Navbar';

interface MobileMenuProps {
  open: boolean;
  currentRoute: RoutePath;
  mobileSubmenu: MegaMenuKey | 'contact' | null;
  setMobileSubmenu: (key: MegaMenuKey | 'contact' | null) => void;
  onClose: () => void;
  onLinkClick: (route: RoutePath) => void;
  onMenuItemClick: (item: MegaMenuItem) => void;
}

export default function MobileMenu({
  open,
  currentRoute,
  mobileSubmenu,
  setMobileSubmenu,
  onClose,
  onLinkClick,
  onMenuItemClick,
}: MobileMenuProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      onClick={onClose}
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
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#17324D] transition hover:bg-slate-100 cursor-pointer"
          >
            <X weight="bold" className="h-5 w-5" />
          </button>
        </div>

        {/* Accordion Navigation List */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          <nav aria-label="Mobile navigation" className="space-y-1">
            <button
              type="button"
              onClick={() => onLinkClick('/')}
              className={`flex min-h-[46px] w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-left text-[15px] transition cursor-pointer ${
                isRouteActive(currentRoute, '/')
                  ? 'bg-[#1B80F3]/10 font-semibold text-[#1B80F3]'
                  : 'font-medium text-[#17324D] hover:bg-slate-50'
              }`}
            >
              <House
                weight={isRouteActive(currentRoute, '/') ? 'fill' : 'regular'}
                className="h-[18px] w-[18px] shrink-0"
              />
              <span>Home</span>
            </button>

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
                            onClick={() => onMenuItemClick(item)}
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

            <div>
              <button
                type="button"
                aria-expanded={mobileSubmenu === 'contact'}
                onClick={() => setMobileSubmenu(mobileSubmenu === 'contact' ? null : 'contact')}
                className={`flex min-h-[46px] w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-[15px] transition cursor-pointer ${
                  mobileSubmenu === 'contact' || isRouteActive(currentRoute, '/contact')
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
                    onClick={() => onLinkClick('/contact')}
                    className={`flex min-h-[40px] w-full items-center rounded-lg px-3 py-2 text-left text-sm transition cursor-pointer ${
                      isRouteActive(currentRoute, '/contact')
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

        {/* Bottom Emergency & Contact Bar */}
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
              onClick={() => onLinkClick('/contact')}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#1B80F3] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#1468C9] cursor-pointer"
            >
              <CalendarCheck weight="fill" className="h-3.5 w-3.5 shrink-0" />
              <span>Contact Us</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
