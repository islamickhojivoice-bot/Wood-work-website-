import { Link } from 'react-router-dom';
import { BUSINESS } from '../data/business';
import { SeoHead } from '../components/SeoHead';

export function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | Prime Woodworks"
        description="Read how Prime Woodworks handles project inquiry details, WhatsApp messages, and website analytics transparency."
        canonicalPath="/privacy-policy"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy' },
        ]}
      />

      <section className="py-12 lg:py-16 bg-[#F3EDE3] border-b border-[#E5DDD1]">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-[#7B6557] mb-6 flex items-center gap-2">
            <Link to="/" className="hover:text-[#1E140F]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#1E140F] font-medium">Privacy Policy</span>
          </nav>

          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1E140F]">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#5C4438] mt-3">
            Effective Date: December 2026 · Prime Woodworks
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-[#4A382E] leading-relaxed">
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[#1E140F]">
              1. Information You Provide via Inquiry Forms
            </h2>
            <p>
              When you fill out the project quote form on Prime Woodworks (including your name,
              phone number, city/area, service selection, measurements, budget range, and project
              description), your browser formats that information locally into a WhatsApp message
              addressed to <span className="font-medium text-[#1E140F]">{BUSINESS.whatsappDisplay}</span>.
            </p>
            <p>
              This static website does not store your form submissions or uploaded photo files in a
              hidden server database. Any reference images you select remain on your device until
              you voluntarily attach and send them inside your WhatsApp conversation or email to{' '}
              <span className="font-medium text-[#1E140F]">{BUSINESS.email}</span>.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[#1E140F]">
              2. How We Use Your Contact Details
            </h2>
            <p>
              Contact details shared over WhatsApp, phone, or email are used strictly to prepare
              woodworking quotations, coordinate site measurements in Rawalpindi, Islamabad, Murree,
              or nearby areas, and manage active fabrication or installation schedules. We never sell
              or rent customer contact information to third parties.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[#1E140F]">
              3. Third-Party Services & Optional Analytics
            </h2>
            <p>
              Clicking a WhatsApp link redirects you to WhatsApp (operated by Meta Platforms) under
              their privacy terms. If the website administrator enables Google Analytics or Google
              Search Console in production configuration, aggregated traffic insights may be
              collected in accordance with Google’s privacy policy.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[#1E140F]">
              4. Contact for Privacy Questions
            </h2>
            <p>
              If you have questions about this policy or wish to update or remove inquiry details
              you previously shared with us via chat or email, contact Prime Woodworks at{' '}
              <a
                href={`mailto:${BUSINESS.email}`}
                className="text-[#2A1C15] underline underline-offset-4"
              >
                {BUSINESS.email}
              </a>{' '}
              or WhatsApp{' '}
              <span className="tabular-nums font-medium text-[#1E140F]">
                {BUSINESS.whatsappDisplay}
              </span>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
