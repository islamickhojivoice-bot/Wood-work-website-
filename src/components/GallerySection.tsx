import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  getGalleryImage,
  type GalleryCategory,
  type GalleryItem,
} from '../data/gallery';
import { buildWhatsAppUrl } from '../data/business';
import { OptimizedImage } from './OptimizedImage';

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setActiveItem(null);
      }
    }
    if (activeItem) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeItem]);

  return (
    <section id="gallery" className="py-16 lg:py-24 border-t border-[#E5DDD1]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#9B7132] mb-2">
              Project Gallery · Illustrative Design Concepts
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E140F]">
              Crafted Woodwork & Interior Concepts
            </h2>
            <p className="text-sm sm:text-base text-[#5C4438] mt-3 leading-relaxed">
              Explore sample finishes, cabinetry elevations, and timber profiles we fabricate to
              order. Images below are illustrative architectural visualizations provided as design
              references until your site measurement.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs (Functional Interactive Buttons) */}
        <div
          role="tablist"
          aria-label="Filter gallery by woodwork category"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F3EDE3] border border-[#E5DDD1] rounded-lg mb-10"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A44] ${
                  isActive
                    ? 'bg-[#2A1C15] text-[#FAF7F2]'
                    : 'text-[#4A382E] hover:text-[#1E140F] hover:bg-[#FAF7F2]/70'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {visibleItems.map((item) => {
            const media = getGalleryImage(item.mediaKey);
            return (
              <article
                key={item.id}
                className="group bg-[#FAF7F2] border border-[#E5DDD1] rounded-lg overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-[#EAE2D6] overflow-hidden">
                  <OptimizedImage
                    src={media.src}
                    alt={media.alt}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <button
                    type="button"
                    onClick={() => setActiveItem(item)}
                    aria-label={`Inspect ${item.title}`}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1B120D]/85 text-[#FAF7F2] text-xs font-medium rounded-md hover:bg-[#1B120D] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A44]"
                  >
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>View Spec</span>
                  </button>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#7B6557] mb-1.5">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>Sample Visualization</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#1E140F] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#5C4438] mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E5DDD1] flex items-center justify-between gap-3 text-xs">
                    <span className="text-[#5C4438] truncate">{item.finish}</span>
                    <Link
                      to={item.serviceSlug}
                      className="inline-flex items-center gap-1 font-medium text-[#2A1C15] hover:text-[#9B7132] whitespace-nowrap shrink-0"
                    >
                      <span>Service</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Inspection Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 bg-[#1B120D]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="bg-[#FAF7F2] border border-[#E5DDD1] rounded-lg max-w-3xl w-full overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-[#EAE2D6]">
              <OptimizedImage
                src={getGalleryImage(activeItem.mediaKey).src}
                alt={getGalleryImage(activeItem.mediaKey).alt}
                fallbackTitle={activeItem.title}
                loading="eager"
              />
              <button
                type="button"
                aria-label="Close design specification"
                onClick={() => setActiveItem(null)}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[#1B120D]/85 text-[#FAF7F2] flex items-center justify-center hover:bg-[#1B120D]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#7B6557]">
                <span>{activeItem.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{activeItem.dimensions}</span>
                <span aria-hidden="true">·</span>
                <span>{activeItem.sampleNotice}</span>
              </div>

              <h3 id="gallery-modal-title" className="font-display text-2xl sm:text-3xl font-semibold text-[#1E140F]">
                {activeItem.title}
              </h3>

              <p className="text-sm sm:text-base text-[#5C4438] leading-relaxed">
                {activeItem.description}
              </p>

              <p className="text-xs text-[#4A382E]">
                <strong className="font-semibold text-[#1E140F]">Finish Specification:</strong>{' '}
                {activeItem.finish}
              </p>

              <div className="pt-4 border-t border-[#E5DDD1] flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Hello Prime Woodworks, I would like a quote similar to the "${activeItem.title}" (${activeItem.category}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#2A1C15] text-[#FAF7F2] text-sm font-medium rounded-md hover:bg-[#3D291F] transition-colors"
                >
                  Inquire on WhatsApp
                </a>
                <Link
                  to={activeItem.serviceSlug}
                  onClick={() => setActiveItem(null)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#D8CBB8] text-[#2A1C15] text-sm font-medium rounded-md hover:bg-[#F3EDE3] transition-colors"
                >
                  Explore {activeItem.category} Service
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
