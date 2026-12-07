import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { ServiceFaq } from '../data/services';

interface FaqAccordionProps {
  items: ServiceFaq[];
  heading?: string;
}

export function FaqAccordion({ items, heading = 'Frequently Asked Questions' }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section aria-label={heading}>
      <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E140F] mb-8">
        {heading}
      </h2>
      <div className="border-t border-[#E5DDD1] divide-y divide-[#E5DDD1]">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.question} className="py-5">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-4 text-left text-base sm:text-lg font-medium text-[#1E140F] hover:text-[#9B7132] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A44] rounded-sm"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#7B6557] shrink-0 transition-transform duration-150 ${
                    isOpen ? 'rotate-180 text-[#9B7132]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <p className="mt-3 text-sm sm:text-base text-[#5C4438] leading-relaxed max-w-3xl">
                  {item.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
