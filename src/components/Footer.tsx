import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { SERVICES } from '../data/services';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1B120D] text-[#EAE2D6] border-t border-[#3D291F]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="font-display text-2xl font-semibold text-[#FAF7F2] tracking-tight inline-block">
              Prime Woodworks
            </Link>
            <p className="text-sm text-[#C9BCAC] leading-relaxed max-w-sm">
              Bespoke kitchens, bedroom wardrobes, solid wooden doors, custom furniture, wall paneling,
              and turnkey interior finishing crafted for residences across Rawalpindi, Islamabad, and Murree.
            </p>
            <div className="pt-2 space-y-2 text-sm text-[#DED3C4]">
              <a
                href={BUSINESS.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#B88A44] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#B88A44] shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{BUSINESS.whatsappDisplay} (WhatsApp & Calls)</span>
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="flex items-center gap-2.5 hover:text-[#B88A44] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#B88A44] shrink-0" aria-hidden="true" />
                <span>{BUSINESS.email}</span>
              </a>
              <div className="flex items-start gap-2.5 text-[#C9BCAC]">
                <MapPin className="w-4 h-4 text-[#B88A44] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Serving Rawalpindi, Islamabad, Murree & Nearby Areas</span>
              </div>
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-lg font-semibold text-[#FAF7F2] mb-4">
              Woodworking & Interior Services
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#C9BCAC]">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={service.slug}
                    className="hover:text-[#FAF7F2] transition-colors inline-block py-0.5"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Service Areas */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#FAF7F2] mb-4">Company</h2>
              <ul className="space-y-2 text-sm text-[#C9BCAC]">
                <li>
                  <Link to="/" className="hover:text-[#FAF7F2] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/#gallery" className="hover:text-[#FAF7F2] transition-colors">
                    Work Gallery
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#FAF7F2] transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#FAF7F2] transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link to="/privacy-policy" className="hover:text-[#FAF7F2] transition-colors">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-lg font-semibold text-[#FAF7F2] mb-4">Service Areas</h2>
              <ul className="space-y-2 text-sm text-[#C9BCAC]">
                <li>Rawalpindi (Bahria, DHA, Chaklala)</li>
                <li>Islamabad (F, G, E, D Sectors, Gulberg)</li>
                <li>Murree & Bhurban</li>
                <li>Taxila, Wah & Nearby</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#3D291F] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A99A88]">
          <p>© {year} Prime Woodworks. Custom Woodworking & Interior Design.</p>
          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-[#FAF7F2] transition-colors">
              Privacy Policy
            </Link>
            <span aria-hidden="true">·</span>
            <a href="/sitemap.xml" className="hover:text-[#FAF7F2] transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
