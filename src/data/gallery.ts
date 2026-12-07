import { MEDIA, type MediaKey } from './media';

export const GALLERY_CATEGORIES = [
  'All',
  'Kitchens',
  'Wardrobes',
  'Doors',
  'Furniture',
  'Ceilings',
  'Wall Panels',
  'Complete Interiors',
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  mediaKey: MediaKey;
  dimensions: string;
  finish: string;
  description: string;
  serviceSlug: string;
  sampleNotice: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-kitchen-walnut',
    title: 'Two-Tone Walnut & Cream Modular Kitchen',
    category: 'Kitchens',
    mediaKey: 'kitchens',
    dimensions: '14 ft × 11 ft L-Layout + Island',
    finish: 'UV Matte Cream & Natural Walnut Veneer',
    description:
      'Moisture-resistant carcass construction with soft-close concealed hinges, deep pot drawers, and under-cabinet warm LED channels.',
    serviceSlug: '/kitchen-cabinets',
    sampleNotice: 'Sample design visualization — actual project photography added upon client consent.',
  },
  {
    id: 'gal-wardrobe-almari',
    title: 'Walk-In Walnut Wardrobe & Brass Dressing Unit',
    category: 'Wardrobes',
    mediaKey: 'wardrobes',
    dimensions: '10 ft Height × 12 ft Span',
    finish: 'Smoked Walnut Laminate & Bronze Tinted Glass',
    description:
      'Floor-to-ceiling almari featuring velvet-lined accessory trays, sensor-lit hanging bays, and heavy-duty full-extension drawer channels.',
    serviceSlug: '/wardrobes-almari',
    sampleNotice: 'Sample design visualization — tailored per bedroom measurements.',
  },
  {
    id: 'gal-door-fluted',
    title: 'Fluted Solid Wood Entrance Door with Brass Inlay',
    category: 'Doors',
    mediaKey: 'doors',
    dimensions: '8 ft × 4.5 ft Double Leaf Frame',
    finish: 'Kiln-Dried Ash / Teak with PU Matte Seal',
    description:
      'Heavy solid-timber door leaf built against seasonal warping, paired with solid wood chowkat and concealed architectural hinges.',
    serviceSlug: '/wooden-doors',
    sampleNotice: 'Sample design visualization — available in Sheesham, Diar, Ash, and Burma Teak.',
  },
  {
    id: 'gal-furniture-dining',
    title: 'Sculpted Solid Walnut Eight-Seater Dining Table',
    category: 'Furniture',
    mediaKey: 'furniture',
    dimensions: '8 ft × 3.5 ft Dining Footprint',
    finish: 'Hand-Rubbed Matte Lacquer & Linen Upholstery',
    description:
      'Precision mortise-and-tenon joinery crafted in seasoned hardwood for long-term stability in Rawalpindi, Islamabad, and Murree climates.',
    serviceSlug: '/custom-furniture',
    sampleNotice: 'Sample design visualization — custom lengths and seating counts built to order.',
  },
  {
    id: 'gal-ceiling-coffered',
    title: 'Coffered Timber Ceiling with Concealed Cove Light',
    category: 'Ceilings',
    mediaKey: 'ceilings',
    dimensions: '18 ft × 22 ft Drawing Room',
    finish: 'Natural Walnut Veneer & Gypsum Border',
    description:
      'Lightweight suspended framing combined with real wood veneer coffers and recessed aluminum LED channels for warm ambient illumination.',
    serviceSlug: '/ceiling-wall-panels',
    sampleNotice: 'Sample design visualization — engineered to house AC diffusers and lighting.',
  },
  {
    id: 'gal-wall-panels',
    title: 'Vertical Fluted Wood & PVC Feature Wall',
    category: 'Wall Panels',
    mediaKey: 'ceilings',
    dimensions: '10 ft × 14 ft Feature Elevation',
    finish: 'Fluted WPC / Natural Walnut Battens',
    description:
      'Moisture-tolerant vertical slat wall paneling with recessed display niches, suited for lounges, bedrooms, and Murree hill residences.',
    serviceSlug: '/wallpaper-pvc',
    sampleNotice: 'Sample design visualization — available in solid timber slats or fluted PVC.',
  },
  {
    id: 'gal-complete-interior',
    title: 'Turnkey Living, Cabinetry & Wall Panel Residence',
    category: 'Complete Interiors',
    mediaKey: 'hero',
    dimensions: 'Full Ground Floor Remodel',
    finish: 'Unified Walnut, Cream Limewash & Brass Hardware',
    description:
      'Coordinated kitchen cabinetry, media console, fluted wall cladding, wood polish, and bespoke seating delivered by one workshop team.',
    serviceSlug: '/home-interiors',
    sampleNotice: 'Sample design visualization — full turnkey coordination available across twin cities.',
  },
];

export function getGalleryImage(key: MediaKey) {
  return MEDIA[key];
}
