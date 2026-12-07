import { PageHero, VerificationNotice } from '../components/UI';
import { HOSPITAL_INFO } from '../data/hospitalData';
import { RoutePath } from '../types/hospital';

export default function PrivacyPolicyPage({ onNavigate }: { onNavigate: (route: RoutePath) => void }) {
  return (
    <div>
      <PageHero
        eyebrow="Legal & Data Protection"
        title="Privacy Policy"
        subtitle="How Life of Wellness Hospital respects your personal information, website enquiries, and patient confidentiality."
        breadcrumbs={[{ label: 'Home', route: '/' }, { label: 'Privacy Policy' }]}
        onNavigate={onNavigate}
      />

      <section className="bg-[#FFFFF0] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:space-y-8 sm:rounded-3xl sm:p-10 lg:p-12">
            <div>
              <h2 className="font-[Manrope] text-2xl font-bold text-[#17324D]">1. Commitment to Privacy</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                Life of Wellness Hospital (No. 385, Colombo Road, Mukalangamuwa, Seeduwa, Sri Lanka) respects the
                dignity, privacy, and confidentiality of every visitor, patient, and family member who interacts with
                our website.
              </p>
            </div>

            <div>
              <h2 className="font-[Manrope] text-2xl font-bold text-[#17324D]">2. Website Enquiry Information</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                When you submit a general enquiry through our Contact form, we collect only the contact information you
                voluntarily provide—such as your name, telephone number, email address, and enquiry topic—solely to
                respond to your request for hospital information.
              </p>
            </div>

            <div>
              <h2 className="font-[Manrope] text-2xl font-bold text-[#17324D]">
                3. Do Not Submit Sensitive Medical Information Online
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                Our general website enquiry form is not designed to collect medical histories, laboratory reports,
                clinical photographs, or emergency medical requests. Please discuss personal clinical matters directly
                with a qualified healthcare professional at the hospital.
              </p>
            </div>

            <div>
              <h2 className="font-[Manrope] text-2xl font-bold text-[#17324D]">4. Patient Testimonials &amp; Media</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                Patient stories, photographs, and names are published on our website only after obtaining clear,
                documented consent from the patient or authorised representative.
              </p>
            </div>

            <div>
              <h2 className="font-[Manrope] text-2xl font-bold text-[#17324D]">5. Privacy Contact</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                For questions regarding this Privacy Policy or to request correction or deletion of enquiry contact
                details, please contact Life of Wellness Hospital at{' '}
                <a href={HOSPITAL_INFO.emailHref} className="font-semibold text-[#1B80F3] underline">
                  {HOSPITAL_INFO.email}
                </a>{' '}
                or call{' '}
                <a href={HOSPITAL_INFO.phoneHref} className="font-semibold text-[#1B80F3] underline">
                  {HOSPITAL_INFO.phoneDisplay}
                </a>
                .
              </p>
            </div>

            <VerificationNotice message="This Privacy Policy template should be reviewed and approved by Life of Wellness Hospital legal and data-protection advisors in alignment with Sri Lanka's Personal Data Protection Act (PDPA) prior to production launch." />
          </div>
        </div>
      </section>
    </div>
  );
}
