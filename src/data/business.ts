export const BUSINESS = {
  name: 'Prime Woodworks',
  tagline: 'Custom Woodworking, Kitchens, Wardrobes & Interior Design',
  whatsappDisplay: '+92 320 9839180',
  whatsappNumber: '923209839180',
  whatsappBaseUrl: 'https://wa.me/923209839180',
  email: 'syawan484@gmail.com',
  primaryAreas: ['Rawalpindi', 'Islamabad', 'Murree'],
  nearbyAreas: [
    'Bahria Town Rawalpindi & Islamabad',
    'DHA Islamabad & Rawalpindi',
    'Chaklala Scheme III',
    'Gulberg Greens',
    'F-6, F-7, F-8, F-10 & F-11',
    'G-9, G-11, E-11 & D-12',
    'Murree Hills, Bhurban & Patriata',
  ],
  siteUrl: 'https://primewoodworks.pk',
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `${BUSINESS.whatsappBaseUrl}?text=${encoded}`;
}
