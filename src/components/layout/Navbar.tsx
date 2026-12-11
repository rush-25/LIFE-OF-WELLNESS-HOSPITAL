import { SERVICES } from '../../data/servicesData';
import { MegaMenuConfig, MegaMenuItem, MegaMenuKey, RoutePath } from '../../types/navigation';
import { isRouteActive } from '../../utils/helpers';

export const NAV_MEGA_MENUS: Record<MegaMenuKey, MegaMenuConfig> = {
  about: {
    title: 'About Us',
    image: '/images/hospital/campus/reception-lounge.webp',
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
    image: '/images/hospital/patient-care/opd-nurse-patient.webp',
    items: [
      { label: 'All Clinical Services', route: '/services' },
      ...SERVICES.map((s) => ({ label: s.title, route: s.route, isEmergency: s.isEmergency })),
    ],
  },
  doctors: {
    title: 'Medical Team',
    image: '/images/hospital/doctors/team-opd-care.webp',
    items: [
      { label: 'All Medical Specialists', route: '/doctors' },
      { label: 'Outpatient Department Lead', route: '/doctors/opd-medical-officer' },
      { label: 'Nephrology & Dialysis Lead', route: '/doctors/nephrology-dialysis-lead' },
      { label: 'Cardiology & Cardiac Care Lead', route: '/doctors/cardiology-lead' },
      { label: 'Dental Department Lead', route: '/doctors/dental-department-lead' },
      { label: 'Diagnostics Unit Lead', route: '/doctors/diagnostics-lead' },
      { label: 'Counselling & Support Lead', route: '/doctors/counselling-support-lead' },
    ],
  },
  facilities: {
    title: 'Our Facilities',
    image: '/images/hospital/campus/campus-exterior.webp',
    items: [
      { label: 'All Hospital Facilities', route: '/facilities', facilityCategory: 'All' },
      {
        label: 'Campus & Main Entrance',
        route: '/facilities',
        facilityCategory: 'Campus',
        sectionId: 'facilities-gallery',
      },
      {
        label: 'Clinical Suites & Cath Lab',
        route: '/facilities',
        facilityCategory: 'Clinical Suites',
        sectionId: 'facilities-gallery',
      },
      {
        label: 'Inpatient & Dialysis Care',
        route: '/facilities',
        facilityCategory: 'Patient Care',
        sectionId: 'facilities-gallery',
      },
      {
        label: 'Reception & Support Spaces',
        route: '/facilities',
        facilityCategory: 'Support Spaces',
        sectionId: 'facilities-gallery',
      },
    ],
  },
  news: {
    title: 'News & Insights',
    image: '/images/hospital/patient-care/community-care.webp',
    items: [
      { label: 'All Health Insights', route: '/news' },
      { label: 'Preventive Health Check-Ups', route: '/news/understanding-preventive-health-checkups' },
      { label: 'Kidney Dialysis Family Guide', route: '/news/supporting-loved-ones-through-kidney-dialysis' },
      { label: 'Heart Health & Cardiac Recovery', route: '/news/heart-health-and-preparing-for-cardiac-recovery' },
      { label: 'Emotional Wellbeing Support', route: '/news/caring-for-emotional-wellbeing-during-illness' },
    ],
  },
};

interface NavbarProps {
  currentRoute: RoutePath;
  openDropdown: MegaMenuKey | null;
  setOpenDropdown: (key: MegaMenuKey | null) => void;
  onLinkClick: (route: RoutePath) => void;
  onMenuItemClick: (item: MegaMenuItem) => void;
}

export function Navbar({
  currentRoute,
  openDropdown,
  setOpenDropdown,
  onLinkClick,
}: NavbarProps) {
  return (
    <nav aria-label="Main navigation" className="hidden h-full items-center gap-1 lg:flex">
      <button
        type="button"
        onMouseEnter={() => setOpenDropdown(null)}
        onClick={() => onLinkClick('/')}
        className={`relative flex h-full items-center px-3.5 text-sm font-medium transition cursor-pointer ${
          isRouteActive(currentRoute, '/')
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
          onClick={() => onLinkClick(tab.route)}
          className={`relative flex h-full items-center px-3.5 text-sm font-medium transition cursor-pointer ${
            isRouteActive(currentRoute, tab.route) || openDropdown === tab.key
              ? 'text-[#1B80F3] font-semibold after:absolute after:inset-x-3 after:bottom-0 after:h-[2.5px] after:bg-[#1B80F3]'
              : 'text-[#17324D] hover:text-[#1B80F3]'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}

export function MegaMenuPanel({
  currentRoute,
  openDropdown,
  onMenuItemClick,
}: {
  currentRoute: RoutePath;
  openDropdown: MegaMenuKey | null;
  onMenuItemClick: (item: MegaMenuItem) => void;
}) {
  if (!openDropdown) return null;

  return (
    <div className="absolute left-1/2 top-full z-50 hidden w-full max-w-[820px] -translate-x-1/2 px-4 pt-2 lg:block">
      <div className="animate-dropdown-in relative flex min-h-[320px] overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-15px_rgba(23,50,77,0.24)]">
        {/* Right-Aligned Feature Photograph */}
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[64%] overflow-hidden bg-[#F4F7FA]">
          <img
            src={NAV_MEGA_MENUS[openDropdown].image}
            alt={NAV_MEGA_MENUS[openDropdown].title}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0F2337]/35 to-transparent" />
        </div>

        {/* Ultra-Smooth Multi-Stop White Feather Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 35%, rgba(255,255,255,0.96) 43%, rgba(255,255,255,0.72) 53%, rgba(255,255,255,0.22) 65%, rgba(255,255,255,0) 76%)',
          }}
        />

        {/* Left: Clean Navigation Links */}
        <div className="relative z-10 flex w-[46%] flex-col justify-center px-7 py-6">
          <ul className="space-y-1">
            {NAV_MEGA_MENUS[openDropdown].items.map((item) => {
              const activeItem = !item.sectionId && !item.facilityCategory && currentRoute === item.route;
              return (
                <li key={`${item.route}-${item.label}`}>
                  <button
                    type="button"
                    onClick={() => onMenuItemClick(item)}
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

        {/* Bottom-Center Section Title */}
        <span className="pointer-events-none absolute bottom-4 left-[44%] z-10 font-[Plus_Jakarta_Sans] text-base font-bold text-white drop-shadow-[0_2px_8px_rgba(15,35,55,0.75)]">
          {NAV_MEGA_MENUS[openDropdown].title}
        </span>
      </div>
    </div>
  );
}

export default Navbar;
