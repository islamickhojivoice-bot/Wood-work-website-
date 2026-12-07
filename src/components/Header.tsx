import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { SERVICES } from '../data/services';

export function Header() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E5DDD1]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          className="font-display text-2xl font-semibold tracking-tight text-[#1E140F] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A44] rounded-sm"
        >
          Prime Woodworks
        </Link>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-[#4A382E]"
        >
          <Link
            to="/"
            className="whitespace-nowrap shrink-0 hover:text-[#1E140F] transition-colors py-1 border-b border-transparent hover:border-[#B88A44] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A44] rounded-sm"
          >
            Home
          </Link>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 hover:text-[#1E140F] transition-colors py-1 border-b border-transparent hover:border-[#B88A44] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A44] rounded-sm"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div
                role="menu"
                aria-label="Woodworking Services"
                className="absolute left-0 top-full mt-3 w-[340px] bg-[#FAF7F2] border border-[#E5DDD1] rounded-lg shadow-lg p-3 grid grid-cols-1 gap-1"
              >
                {SERVICES.map((service) => (
                  <Link
                    key={service.slug}
                    role="menuitem"
                    to={service.slug}
                    className="flex items-baseline justify-between px-3 py-2 rounded-md text-sm text-[#2A1C15] hover:bg-[#F3EDE3] transition-colors"
                  >
                    <span className="font-medium">{service.name}</span>
                    <span className="text-xs text-[#7B6557] tabular-nums">{service.index}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/#gallery"
            className="whitespace-nowrap shrink-0 hover:text-[#1E140F] transition-colors py-1 border-b border-transparent hover:border-[#B88A44] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A44] rounded-sm"
          >
            Gallery
          </Link>

          <Link
            to="/about"
            className="whitespace-nowrap shrink-0 hover:text-[#1E140F] transition-colors py-1 border-b border-transparent hover:border-[#B88A44] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A44] rounded-sm"
          >
            About Us
          </Link>

          <Link
            to="/contact"
            className="whitespace-nowrap shrink-0 hover:text-[#1E140F] transition-colors py-1 border-b border-transparent hover:border-[#B88A44] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A44] rounded-sm"
          >
            Contact Us
          </Link>
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact#quote-form"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs md:text-sm font-medium bg-[#2A1C15] text-[#FAF7F2] rounded-md hover:bg-[#3D291F] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A44]"
          >
            Get a Free Quote
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#E5DDD1] text-[#2A1C15] hover:bg-[#F3EDE3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A44]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#E5DDD1] bg-[#FAF7F2] px-4 py-4 max-h-[80vh] overflow-y-auto"
        >
          <div className="flex flex-col gap-1">
            <Link
              to="/"
              className="px-3 py-2.5 text-sm font-medium text-[#1E140F] rounded-md hover:bg-[#F3EDE3]"
            >
              Home
            </Link>
            <Link
              to="/#gallery"
              className="px-3 py-2.5 text-sm font-medium text-[#1E140F] rounded-md hover:bg-[#F3EDE3]"
            >
              Project Gallery
            </Link>
            <Link
              to="/about"
              className="px-3 py-2.5 text-sm font-medium text-[#1E140F] rounded-md hover:bg-[#F3EDE3]"
            >
              About Us
            </Link>
            <Link
              to="/contact"
              className="px-3 py-2.5 text-sm font-medium text-[#1E140F] rounded-md hover:bg-[#F3EDE3]"
            >
              Contact Us
            </Link>
            <Link
              to="/privacy-policy"
              className="px-3 py-2.5 text-sm font-medium text-[#1E140F] rounded-md hover:bg-[#F3EDE3]"
            >
              Privacy Policy
            </Link>

            <div className="mt-3 pt-3 border-t border-[#E5DDD1]">
              <p className="px-3 pb-1.5 text-xs font-semibold text-[#7B6557]">Services</p>
              <div className="grid grid-cols-1 gap-1">
                {SERVICES.map((service) => (
                  <Link
                    key={service.slug}
                    to={service.slug}
                    className="px-3 py-2 text-sm text-[#2A1C15] rounded-md hover:bg-[#F3EDE3] flex items-center justify-between"
                  >
                    <span>{service.name}</span>
                    <span className="text-xs text-[#7B6557] tabular-nums">{service.index}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#E5DDD1]">
              <Link
                to="/contact#quote-form"
                className="w-full inline-flex items-center justify-center px-4 py-3 text-sm font-medium bg-[#2A1C15] text-[#FAF7F2] rounded-md hover:bg-[#3D291F]"
              >
                Get a Free Quote
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
