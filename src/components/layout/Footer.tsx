import { ArrowRight, EnvelopeSimple, MapPin, PhoneCall } from '@phosphor-icons/react';
import { HOSPITAL_INFO } from '../../data/hospitalData';
import { SERVICES } from '../../data/servicesData';
import { RoutePath } from '../../types/navigation';
import BrandLogo from '../BrandLogo';

export default function Footer({ onLinkClick }: { onLinkClick: (route: RoutePath) => void }) {
  return (
    <footer className="bg-[#17324D] text-slate-300">
      <div className="mx-auto max-w-[1600px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20 xl:px-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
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

          <div className="lg:col-span-2">
            <h3 className="font-[Manrope] text-sm font-bold uppercase tracking-wider text-white">Quick Links</h3>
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
                    onClick={() => onLinkClick(link.route)}
                    className="inline-flex py-1 text-left transition hover:text-white cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-[Manrope] text-sm font-bold uppercase tracking-wider text-white">
              Clinical Services
            </h3>
            <ul className="mt-4 space-y-1.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <button
                    type="button"
                    onClick={() => onLinkClick(service.route)}
                    className="inline-flex py-1 text-left transition hover:text-white cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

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
              <a href={HOSPITAL_INFO.phoneHref} className="flex min-h-[36px] items-center gap-3 transition hover:text-white">
                <PhoneCall weight="duotone" className="h-4 w-4 shrink-0 text-[#1B80F3]" />
                <span>{HOSPITAL_INFO.phoneDisplay}</span>
              </a>
              <a href={HOSPITAL_INFO.emailHref} className="flex min-h-[36px] items-center gap-3 break-all transition hover:text-white">
                <EnvelopeSimple weight="duotone" className="h-4 w-4 shrink-0 text-[#1B80F3]" />
                <span>{HOSPITAL_INFO.email}</span>
              </a>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onLinkClick('/contact')}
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
          <p>&copy; {new Date().getFullYear()} Life of Wellness Hospital, Seeduwa, Sri Lanka. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <button
              type="button"
              onClick={() => onLinkClick('/privacy-policy')}
              className="py-1 transition hover:text-white cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onLinkClick('/services/emergency')}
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
  );
}
