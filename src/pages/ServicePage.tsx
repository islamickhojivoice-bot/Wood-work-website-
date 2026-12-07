import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';
import { MEDIA } from '../data/media';
import { getServiceBySlug, SERVICES, type ServiceData } from '../data/services';
import { SeoHead } from '../components/SeoHead';
import { OptimizedImage } from '../components/OptimizedImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { ProjectInquiryForm } from '../components/ProjectInquiryForm';

interface ServicePageProps {
  slug: string;
}

export function ServicePage({ slug }: ServicePageProps) {
  const service: ServiceData = getServiceBySlug(slug) ?? SERVICES[0];
  const heroMedia = MEDIA[service.mediaKey];
  const relatedServices = service.relatedSlugs
    .map((relSlug) => getServiceBySlug(relSlug))
    .filter((item): item is ServiceData => Boolean(item));

  const whatsappServiceUrl = buildWhatsAppUrl(
    `Hello Prime Woodworks, I am interested in ${service.name}. Please share guidance and site visit availability.`
  );

  return (
    <>
      <SeoHead
        title={service.seoTitle}
        description={service.seoDescription}
        canonicalPath={service.slug}
        serviceName={service.name}
        ogImage={heroMedia.src}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: service.name, path: service.slug },
        ]}
        faqs={service.faqs}
      />

      {/* Breadcrumb + Service Hero */}
      <section className="py-12 lg:py-20 bg-[#F3EDE3] border-b border-[#E5DDD1]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-[#7B6557] mb-6 flex items-center gap-2">
            <Link to="/" className="hover:text-[#1E140F] transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#1E140F] font-medium">{service.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-xs font-semibold tracking-wide text-[#9B7132]">
                {service.index} {service.heroKicker}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#1E140F] leading-[1.12]">
                {service.h1}
              </h1>
              <p className="text-base sm:text-lg text-[#4A382E] leading-relaxed">
                {service.summary}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#service-quote"
                  className="inline-flex items-center justify-center px-6 py-3 bg-[#2A1C15] text-[#FAF7F2] text-sm font-medium rounded-md hover:bg-[#3D291F] transition-colors whitespace-nowrap shrink-0"
                >
                  Request Free Measurement
                </a>
                <a
                  href={whatsappServiceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#2A1C15]/25 text-[#2A1C15] text-sm font-medium rounded-md hover:bg-[#FAF7F2] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 text-[#9B7132]" aria-hidden="true" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] sm:min-h-[360px] rounded-lg overflow-hidden border border-[#E5DDD1] bg-[#EAE2D6]">
                <OptimizedImage
                  src={heroMedia.src}
                  alt={heroMedia.alt}
                  loading="eager"
                  fallbackTitle={service.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 sm:p-5">
                  <p className="text-xs text-[#FAF7F2]/90">
                    {heroMedia.sampleLabel} · {heroMedia.caption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Description & Technical Specifications */}
      <section className="py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E140F]">
              Craftsmanship & Material Standards
            </h2>
            {service.editorialParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="text-base text-[#4A382E] leading-relaxed">
                {paragraph}
              </p>
            ))}
            <div className="pt-2 text-sm text-[#5C4438]">
              Available across{' '}
              <span className="font-medium text-[#1E140F]">
                {BUSINESS.primaryAreas.join(', ')}
              </span>{' '}
              and nearby sectors.
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-[#F3EDE3] border border-[#E5DDD1] rounded-lg p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-[#1E140F] mb-5">
                Technical Specifications
              </h2>
              <dl className="divide-y divide-[#E5DDD1]">
                {service.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 text-sm"
                  >
                    <dt className="font-semibold text-[#1E140F]">{spec.label}</dt>
                    <dd className="sm:col-span-2 text-[#4A382E] tabular-nums">{spec.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-14 lg:py-20 bg-[#F3EDE3] border-y border-[#E5DDD1]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E140F]">
              Key Benefits & Features
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {service.benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="bg-[#FAF7F2] border border-[#E5DDD1] rounded-lg p-6 space-y-2"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#9B7132] shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-xl font-semibold text-[#1E140F]">
                    {benefit.title}
                  </h3>
                </div>
                <p className="text-sm text-[#5C4438] leading-relaxed pl-7">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 lg:py-20">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={service.faqs} heading={`${service.name} FAQs`} />
        </div>
      </section>

      {/* Direct Quote Form */}
      <section id="service-quote" className="py-14 lg:py-20 border-t border-[#E5DDD1]">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
          <ProjectInquiryForm defaultService={service.name} />
        </div>
      </section>

      {/* Related Services Internal Linking */}
      <section className="py-14 lg:py-20 bg-[#F3EDE3] border-t border-[#E5DDD1]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-[#1E140F] mb-8">
            Related Woodworking & Interior Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                to={rel.slug}
                className="group bg-[#FAF7F2] border border-[#E5DDD1] rounded-lg p-6 flex flex-col justify-between gap-4 hover:border-[#B88A44] transition-colors"
              >
                <div>
                  <span className="text-xs font-medium text-[#7B6557] tabular-nums">
                    {rel.index}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#1E140F] mt-1 group-hover:text-[#9B7132] transition-colors">
                    {rel.name}
                  </h3>
                  <p className="text-sm text-[#5C4438] mt-2 leading-relaxed">{rel.summary}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2A1C15]">
                  <span>View Service</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
