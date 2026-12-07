import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';
import { SeoHead } from '../components/SeoHead';
import { ProjectInquiryForm } from '../components/ProjectInquiryForm';

export function ContactPage() {
  return (
    <>
      <SeoHead
        title="Contact Prime Woodworks | Free Quote in Rawalpindi, Islamabad & Murree"
        description="Contact Prime Woodworks on WhatsApp (+92 320 9839180) or email syawan484@gmail.com to book a free site measurement in Rawalpindi, Islamabad, and Murree."
        canonicalPath="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ]}
      />

      <section className="py-12 lg:py-16 bg-[#F3EDE3] border-b border-[#E5DDD1]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-[#7B6557] mb-6 flex items-center gap-2">
            <Link to="/" className="hover:text-[#1E140F]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#1E140F] font-medium">Contact Us</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold tracking-wide text-[#9B7132]">
              Book a Consultation · Rawalpindi, Islamabad & Murree
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1E140F]">
              Contact Prime Woodworks for a Free Quote
            </h1>
            <p className="text-base sm:text-lg text-[#4A382E] leading-relaxed">
              Share your kitchen, wardrobe, wooden door, furniture, ceiling, or interior finish
              requirements below to send an organized project brief directly to our WhatsApp desk.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#F3EDE3] border border-[#E5DDD1] rounded-lg p-6 space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#1E140F]">
                Direct Channels
              </h2>

              <div className="space-y-4 text-sm text-[#4A382E]">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#9B7132] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#1E140F]">WhatsApp & Phone</p>
                    <a
                      href={buildWhatsAppUrl('Hello Prime Woodworks, I would like to discuss a project.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#2A1C15] hover:text-[#9B7132] underline underline-offset-4 tabular-nums"
                    >
                      {BUSINESS.whatsappDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#9B7132] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#1E140F]">Email</p>
                    <a
                      href={`mailto:${BUSINESS.email}`}
                      className="text-[#2A1C15] hover:text-[#9B7132] underline underline-offset-4"
                    >
                      {BUSINESS.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#9B7132] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#1E140F]">Consultation Hours</p>
                    <p>Monday – Saturday: 9:00 AM – 8:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#9B7132] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#1E140F]">Service Coverage</p>
                    <ul className="mt-1 space-y-1 text-xs text-[#5C4438]">
                      {BUSINESS.nearbyAreas.map((area) => (
                        <li key={area}>{area}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={buildWhatsAppUrl('Hello Prime Woodworks, I would like to book a site visit.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#2A1C15] text-[#FAF7F2] text-sm font-medium rounded-md hover:bg-[#3D291F] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Chat Directly on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Functional Inquiry Form */}
          <div className="lg:col-span-8">
            <ProjectInquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
