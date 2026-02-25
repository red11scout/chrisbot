export const brand = {
  name: 'BlueAlly',
  fullName: 'BlueAlly AI Consulting',
  tagline: 'Enterprise AI Transformation',

  logos: {
    dark: '/assets/logos/blueally-logo-dark.png',
    white: '/assets/logos/blueally-logo-white.svg',
    blue: '/assets/logos/blueally-logo-blue.svg',
    iconDark: '/assets/logos/blueally-icon-dark.svg',
    iconWhite: '/assets/logos/blueally-icon-white.svg',
    iconBlue: '/assets/logos/blueally-icon-blue.svg',
  },

  colors: {
    primary: { navy: '#003366', blue: '#0066CC', sky: '#00A3E0' },
    semantic: { success: '#059669', warning: '#D97706', error: '#DC2626', info: '#0284C7' },
  },

  gradients: {
    primary: 'linear-gradient(135deg, #003366 0%, #0066CC 100%)',
    hero: 'linear-gradient(135deg, #003366 0%, #0066CC 50%, #00A3E0 100%)',
    dark: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
  },
};

export type BrandLogos = typeof brand.logos;
