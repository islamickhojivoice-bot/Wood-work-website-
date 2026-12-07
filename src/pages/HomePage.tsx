import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Hammer,
  MapPin,
  MessageCircle,
  Ruler,
  ShieldCheck,
} from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';
import { MEDIA } from '../data/media';
import { SERVICES, type ServiceFaq } from '../data/services';
import { SeoHead } from '../components/SeoHead';
import { OptimizedImage } from '../components/OptimizedImage';
import { GallerySection } from '../components/GallerySection';
import { FaqAccordion } from '../components/FaqAccordion';
import { ProjectInquiryForm } from '../components/ProjectInquiryForm';

const HOME_FAQS: ServiceFaq[] = [
  {
    question: 'Which areas do you serve for site measurements and installation?',
    answer:
      'Prime Woodworks serves Rawalpindi (including Bahria Town, DHA, and Chaklala), Islamabad (F, G, E, D sectors and Gulberg), Murree (including Bhurban and nearby hill areas), and surrounding localities.',
  },
  {
    question: 'How do I get a free quote for kitchen cabinets, wardrobes, or doors?',
    answer:
      'Submit the inquiry form below with your city, service type, and approximate dimensions, or message us directly on WhatsApp (+92 320 9839180). We review your details and schedule an on-site measurement.',
  },
  {
    question: 'Do you work with both new house construction and home renovations?',
    answer:
      'Yes. We execute complete woodwork packages for newly built 5-marla, 10-marla, and 1-kanal houses as well as single-room kitchen remodels, wardrobe upgrades, wall paneling, and door re-polishing.',
  },
  {
    question: 'What timber and board materials do you recommend?',
    answer:
      'Depending on application and budget, we work with seasoned Sheesham, Diar (Cedar), American Ash, Burma Teak, moisture-resistant HDMR/marine plywood carcasses, UV/acrylic shutters, and WPC fluted panels.',
  },
];

const SAMPLE_TESTIMONIAL_SLOTS = [
  {
    slotLabel: 'Sample Placeholder 01 · Kitchen & Pantry Remodel',
    area: 'Islamabad (Sector Placeholder)',
    placeholderQuote:
      'Client review placeholder: This space is reserved for a verified homeowner review covering kitchen measurement accuracy, hardware finish, and installation timeline once genuine feedback is supplied.',
    projectScope: 'Custom Kitchen Cabinets · Sample Layout',
  },
  {
    slotLabel: 'Sample Placeholder 02 · Bedroom Wardrobes & Doors',
    area: 'Rawalpindi (Bahria / DHA Placeholder)',
    placeholderQuote:
      'Client review placeholder: Reserved for an authentic customer testimonial detailing wardrobe storage customization, solid wood door joinery, and site cleanliness upon handover.',
    projectScope: 'Wardrobes & Wooden Doors · Sample Layout',
  },
  {
    slotLabel: 'Sample Placeholder 03 · Ceilings & Wood Polishing',
    area: 'Murree & Nearby Hills Placeholder',
    placeholderQuote:
      'Client review placeholder: Reserved for verified client remarks regarding timber ceiling craftsmanship, weather-sealed PU wood polish, and team coordination.',
    projectScope: 'Ceilings, Wall Panels & Polish · Sample Layout',
  },
];

export function HomePage() {
  return (
    <>
      <SeoHead
        title="Prime Woodworks – Custom Woodwork & Interior Design in Rawalpindi, Islamabad & Murree"
        description="Transform your home with bespoke kitchen cabinets, wardrobes, solid wooden doors, custom furniture, PVC wall panels, ceilings, and wood polish in Rawalpindi, Islamabad, and Murree."
        canonicalPath="/"
        ogImage={MEDIA.hero.src}
        breadcrumbs={[{ name: 'Home', path: '/' }]}
        faqs={HOME_FAQS}
      />

      {/* 1. Hero Section */}
      <section className="relative bg-[#FAF7F2] pt-10 pb-16 lg:pt-14 lg:pb-24 border-b border-[#E5DDD1]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#9B7132]">
                Rawalpindi · Islamabad · Murree
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold text-[#1E140F] leading-[1.08] tracking-tight">
                Transform Your Space with Premium Woodwork &amp; Interior Design
              </h1>
              <p className="text-base sm:text-lg text-[#4A382E] leading-relaxed max-w-xl">
                Prime Woodworks crafts made-to-measure kitchen cabinets, floor-to-ceiling wardrobes,
                solid wooden doors, bespoke furniture, ceilings, wall panels, and fine wood
                polishing tailored to Pakistani homes.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <a
                  href="#quote-form"
                  className="inline-flex items-center justify-center px-6 py-3.5 bg-[#2A1C15] text-[#FAF7F2] text-sm font-medium rounded-md hover:bg-[#3D291F] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A44]"
                >
                  Get a Free Quote
                </a>

                <a
                  href={buildWhatsAppUrl(
                    'Hello Prime Woodworks, I would like a free consultation and quote for my woodwork project.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-[#2A1C15]/25 text-[#2A1C15] text-sm font-medium rounded-md hover:bg-[#F3EDE3] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A44]"
                >
                  <MessageCircle className="w-4 h-4 text-[#9B7132]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[300px] sm:min-h-[420px] rounded-lg overflow-hidden border border-[#E5DDD1] bg-[#EAE2D6]">
                <OptimizedImage
                  src={MEDIA.hero.src}
                  alt={MEDIA.hero.alt}
                  loading="eager"
                  fallbackTitle="Prime Woodworks Custom Interiors"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 sm:p-6">
                  <p className="text-xs text-[#FAF7F2]/90">
                    {MEDIA.hero.sampleLabel} · {MEDIA.hero.caption}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Grounded 4-column craft specification strip below hero split */}
          <div className="mt-12 pt-8 border-t border-[#E5DDD1] grid grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            <div>
              <p className="font-display text-2xl font-semibold text-[#1E140F] tabular-nums">
                8 Core Crafts
              </p>
              <p className="text-xs text-[#5C4438] mt-1">
                Kitchens, wardrobes, doors, furniture, panels &amp; polish
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-[#1E140F]">
                On-Site Measurement
              </p>
              <p className="text-xs text-[#5C4438] mt-1">
                Laser-verified dimensions before workshop cutting
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-[#1E140F]">
                Climate-Suited Spec
              </p>
              <p className="text-xs text-[#5C4438] mt-1">
                HDMR, marine ply &amp; seasoned hardwood for twin cities &amp; hills
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-[#1E140F] tabular-nums">
                +92 320 9839180
              </p>
              <p className="text-xs text-[#5C4438] mt-1">
                Direct WhatsApp desk for drawings &amp; rapid estimates
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Services (All 8 Services) */}
      <section id="services" className="py-16 lg:py-24 bg-[#F3EDE3] border-b border-[#E5DDD1]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#9B7132] mb-2">
                Our Craftsmanship Services
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E140F]">
                Specialized Woodworking &amp; Interior Finishing
              </h2>
            </div>
            <Link
              to="/contact#quote-form"
              className="text-sm font-medium text-[#2A1C15] hover:text-[#9B7132] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <span>Request Custom Estimate</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service) => {
              const img = MEDIA[service.mediaKey];
              return (
                <article
                  key={service.slug}
                  className="group bg-[#FAF7F2] border border-[#E5DDD1] rounded-lg overflow-hidden flex flex-col hover:border-[#B88A44] transition-colors"
                >
                  <Link to={service.slug} className="block aspect-[4/3] bg-[#EAE2D6] overflow-hidden">
                    <OptimizedImage
                      src={img.src}
                      alt={img.alt}
                      fallbackTitle={service.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <span className="text-xs font-medium text-[#7B6557] tabular-nums">
                        {service.index}
                      </span>
                      <h3 className="font-display text-2xl font-semibold text-[#1E140F] mt-1">
                        <Link
                          to={service.slug}
                          className="hover:text-[#9B7132] transition-colors focus-visible:outline-none focus-visible:underline"
                        >
                          {service.name}
                        </Link>
                      </h3>
                      <p className="text-sm text-[#5C4438] mt-2 leading-relaxed">
                        {service.summary}
                      </p>
                    </div>

                    <Link
                      to={service.slug}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2A1C15] group-hover:text-[#9B7132] transition-colors"
                    >
                      <span>Explore {service.shortTitle}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Why Choose Prime Woodworks */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold tracking-wide text-[#9B7132]">
                Why Choose Prime Woodworks
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E140F]">
                Built for Structural Longevity, Not Shortcut Finishes
              </h2>
              <p className="text-base text-[#5C4438] leading-relaxed">
                Woodwork should stay aligned, quiet, and solid years after move-in day. We verify
                board densities, seal damp-prone edges, and quote hardware tiers transparently before
                a single sheet is cut.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#2A1C15] hover:text-[#9B7132] underline underline-offset-4"
                >
                  <span>Read about our workshop standards</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  icon: ShieldCheck,
                  title: 'Verified Material Grades',
                  desc: 'Clear distinction between HDMR, marine ply, solid Sheesham, Ash, and Teak—never hidden substitutions.',
                },
                {
                  icon: Ruler,
                  title: 'Precision Wall & Plumb Fit',
                  desc: 'Cabinetry, door frames, and wardrobes are scribed cleanly to masonry variations for hairline gaps.',
                },
                {
                  icon: Hammer,
                  title: 'Clean Edge & Polish Craft',
                  desc: 'PVC edge sealing around wet zones and multi-coat PU or lacquer finishes for enduring protection.',
                },
                {
                  icon: Compass,
                  title: 'Dedicated Regional Crews',
                  desc: 'Responsive measurement and installation teams across Rawalpindi, Islamabad, and Murree.',
                },
              ].map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="bg-[#F3EDE3] border border-[#E5DDD1] rounded-lg p-6 space-y-2.5"
                  >
                    <Icon className="w-5 h-5 text-[#9B7132]" aria-hidden="true" />
                    <h3 className="font-display text-xl font-semibold text-[#1E140F]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#5C4438] leading-relaxed">{pillar.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Filterable Work Gallery */}
      <GallerySection />

      {/* 5. Project Process */}
      <section className="py-16 lg:py-24 bg-[#F3EDE3] border-y border-[#E5DDD1]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-wide text-[#9B7132] mb-2">
              Project Process
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E140F]">
              From Initial Measurement to Clean Handover
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01.',
                title: 'Consultation & Site Survey',
                desc: 'We discuss your needs on WhatsApp or in person, measure every wall, and inspect moisture and utility points.',
              },
              {
                step: '02.',
                title: 'Material & Quote Approval',
                desc: 'Choose board grades, timber species, hardware tiers, and polish swatches with an itemized written estimate.',
              },
              {
                step: '03.',
                title: 'Workshop Fabrication',
                desc: 'Cabinets, doors, and furniture joinery are cut, edge-banded, and pre-fitted in our workshop to minimize site mess.',
              },
              {
                step: '04.',
                title: 'Installation & Finishing',
                desc: 'Installed cleanly on site, hinges and channels leveled, wood polished or sprayed, and checked before handover.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-[#FAF7F2] border border-[#E5DDD1] rounded-lg p-6 space-y-3"
              >
                <span className="font-display text-3xl font-semibold text-[#9B7132] tabular-nums block">
                  {item.step}
                </span>
                <h3 className="font-display text-xl font-semibold text-[#1E140F]">{item.title}</h3>
                <p className="text-sm text-[#5C4438] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Customer Testimonials (Explicitly Labeled Sample Placeholders) */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-wide text-[#9B7132] mb-2">
              Client Testimonials · Sample Placeholder Section
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E140F]">
              Client Reviews (Sample Placeholders)
            </h2>
            <p className="text-sm sm:text-base text-[#5C4438] mt-2 leading-relaxed">
              We do not publish fabricated customer reviews. The cards below are clearly marked
              sample placeholders ready to be replaced with verified client feedback as projects
              are published.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SAMPLE_TESTIMONIAL_SLOTS.map((slot) => (
              <blockquote
                key={slot.slotLabel}
                className="bg-[#F3EDE3] border border-[#E5DDD1] rounded-lg p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-[#9B7132]">{slot.slotLabel}</p>
                  <p className="text-sm text-[#4A382E] leading-relaxed italic">
                    “{slot.placeholderQuote}”
                  </p>
                </div>
                <footer className="pt-4 border-t border-[#E5DDD1] text-xs text-[#5C4438] space-y-0.5">
                  <p className="font-semibold text-[#1E140F]">{slot.area}</p>
                  <p>{slot.projectScope}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Service Areas */}
      <section className="py-16 lg:py-20 bg-[#2A1C15] text-[#FAF7F2]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold tracking-wide text-[#D7AC65]">
              Regional Coverage
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF7F2]">
              Woodworking &amp; Interior Crews Across Rawalpindi, Islamabad &amp; Murree
            </h2>
            <p className="text-sm sm:text-base text-[#DED3C4] leading-relaxed">
              We bring material sample boards directly to your site and oversee delivery and
              fitting throughout the twin cities and hill stations.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {BUSINESS.nearbyAreas.map((area) => (
              <div
                key={area}
                className="flex items-center gap-2.5 px-4 py-3 bg-[#1B120D]/60 border border-[#4A382E] rounded-md text-sm text-[#EAE2D6]"
              >
                <MapPin className="w-4 h-4 text-[#D7AC65] shrink-0" aria-hidden="true" />
                <span>{area}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQs */}
      <section className="py-16 lg:py-20">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={HOME_FAQS} heading="Frequently Asked Questions" />
        </div>
      </section>

      {/* 9. Functional Customer Quote / WhatsApp Order Form */}
      <section className="py-16 lg:py-24 border-t border-[#E5DDD1]">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E140F]">
                Start Your Custom Woodwork Project
              </h2>
              <p className="text-sm text-[#5C4438] mt-1">
                Submit your measurements and preferences below to open a formatted quote message on
                WhatsApp.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#4A382E]">
              <CheckCircle2 className="w-4 h-4 text-[#9B7132]" aria-hidden="true" />
              <span>Free site estimate across Rawalpindi &amp; Islamabad</span>
            </div>
          </div>

          <ProjectInquiryForm />
        </div>
      </section>
    </>
  );
}
