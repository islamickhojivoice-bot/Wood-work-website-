import { Link } from 'react-router-dom';
import { CheckCircle2, Compass, Hammer, Ruler, ShieldCheck } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';
import { MEDIA } from '../data/media';
import { SeoHead } from '../components/SeoHead';
import { OptimizedImage } from '../components/OptimizedImage';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Prime Woodworks | Custom Woodworking & Interiors in Rawalpindi & Islamabad"
        description="Learn about Prime Woodworks—our workshop craftsmanship, seasoned timber standards, and turnkey interior services across Rawalpindi, Islamabad, and Murree."
        canonicalPath="/about"
        ogImage={MEDIA.furniture.src}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ]}
      />

      <section className="py-12 lg:py-20 bg-[#F3EDE3] border-b border-[#E5DDD1]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-[#7B6557] mb-6 flex items-center gap-2">
            <Link to="/" className="hover:text-[#1E140F]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#1E140F] font-medium">About Us</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-xs font-semibold tracking-wide text-[#9B7132]">
                Our Craft & Standards · Rawalpindi, Islamabad & Murree
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1E140F] leading-[1.12]">
                Independent Woodworking Studio Built on Precision Joinery
              </h1>
              <p className="text-base sm:text-lg text-[#4A382E] leading-relaxed">
                Prime Woodworks is a full-service custom woodworking and interior finishing company
                serving homeowners, architects, and businesses across Rawalpindi, Islamabad, and
                Murree.
              </p>
              <p className="text-base text-[#5C4438] leading-relaxed">
                From moisture-resistant modular kitchens and floor-to-ceiling wardrobes to solid
                hardwood doors, coffered ceilings, and hand-rubbed wood polish, we unite traditional
                carpentry discipline with clean contemporary architecture.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] rounded-lg overflow-hidden border border-[#E5DDD1] bg-[#EAE2D6]">
                <OptimizedImage
                  src={MEDIA.furniture.src}
                  alt={MEDIA.furniture.alt}
                  loading="eager"
                  fallbackTitle="Prime Woodworks Craftsmanship"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E140F]">
              How We Maintain Material & Finishing Quality
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Ruler,
                title: 'Measured On Site',
                text: 'Every project starts with physical site verification of wall plumb, floor levels, and electrical/plumbing points.',
              },
              {
                icon: Hammer,
                title: 'Seasoned Timber & Boards',
                text: 'We specify kiln-dried hardwoods and verified HDMR, marine ply, and UV sheets suited to local temperatures and Murree humidity.',
              },
              {
                icon: ShieldCheck,
                title: 'Clean Hardware Tiers',
                text: 'We quote exact hinge, drawer channel, and lock specifications upfront so there are no surprise substitutions.',
              },
              {
                icon: Compass,
                title: 'Supervised Handover',
                text: 'Shutters are aligned, gaps balanced, edges sealed, and work zones cleaned before final inspection.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#F3EDE3] border border-[#E5DDD1] rounded-lg p-6 space-y-3"
                >
                  <Icon className="w-6 h-6 text-[#9B7132]" aria-hidden="true" />
                  <h3 className="font-display text-xl font-semibold text-[#1E140F]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#5C4438] leading-relaxed">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F3EDE3] border-t border-[#E5DDD1]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E140F]">
              Ready to Discuss Your Residence or Commercial Space?
            </h2>
            <p className="text-base text-[#4A382E] leading-relaxed">
              Send your room measurements or architectural drawings on WhatsApp or schedule a site
              visit in Rawalpindi, Islamabad, or Murree.
            </p>
            <ul className="space-y-2 text-sm text-[#4A382E] pt-1">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#9B7132]" aria-hidden="true" />
                <span>Direct WhatsApp communication on {BUSINESS.whatsappDisplay}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#9B7132]" aria-hidden="true" />
                <span>Email inquiries answered at {BUSINESS.email}</span>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-4">
            <Link
              to="/contact#quote-form"
              className="inline-flex items-center justify-center px-6 py-3 bg-[#2A1C15] text-[#FAF7F2] text-sm font-medium rounded-md hover:bg-[#3D291F] transition-colors"
            >
              Get a Free Quote
            </Link>
            <a
              href={buildWhatsAppUrl('Hello Prime Woodworks, I would like to discuss a new woodworking project.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 border border-[#2A1C15]/30 text-[#2A1C15] text-sm font-medium rounded-md hover:bg-[#FAF7F2] transition-colors"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
