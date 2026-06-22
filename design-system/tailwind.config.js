/**
 * The Gang Technology — tailwind.config.js
 * Drop-in theme extension. Works with Tailwind v3+.
 * ✅ #193383 confirmed (site theme-color). All other values are derived to
 *    harmonise with it — verify against the live site before brand-critical work.
 */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,vue,svelte,md,mdx}'],
  theme: {
    container: {
      center: true,
      padding: '1.5rem',
      screens: { '2xl': '1200px' }, // brand content max-width
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: '#193383', // ✅
          hover: '#142A6B',
          active: '#0F1F4E',
          50: '#EEF1FA', 100: '#D8DFF3', 200: '#B3C0E7', 300: '#8499D6',
          400: '#5570C2', 500: '#2F4BA8', 600: '#233E96', 700: '#193383',
          800: '#142A6B', 900: '#0F1F4E',
        },
        accent: { DEFAULT: '#2F7BFF', soft: '#EAF1FE' },
        ink: '#0E1320',
        body: '#2B3242',
        muted: '#5C6575',
        line: '#E2E6EE',
        surface: { DEFAULT: '#FFFFFF', subtle: '#F5F7FB' },
        dark: { DEFAULT: '#0F1F4E', alt: '#142A6B', muted: '#AEB8D4' },
        success: { DEFAULT: '#1FA971', soft: '#E7F7F0' },
        error: { DEFAULT: '#DC2B3A', soft: '#FCEBEC' },
        warning: { DEFAULT: '#E0A100', soft: '#FBF3DD' },
        info: { DEFAULT: '#2F7BFF', soft: '#EAF1FE' },
      },
      fontFamily: {
        // ⚠️ confirm exact faces against the live site — all must support Thai + Latin
        display: ['Anuphan', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        body: ['IBM Plex Sans Thai', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display-2xl': ['3.75rem', { lineHeight: '1.05', letterSpacing: '-0.02em', fontWeight: '800' }],
        'display-xl': ['3rem', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-lg': ['2.25rem', { lineHeight: '1.15', letterSpacing: '-0.01em', fontWeight: '700' }],
        eyebrow: ['0.8125rem', { lineHeight: '1', letterSpacing: '0.12em', fontWeight: '600' }],
      },
      borderRadius: { button: '10px', card: '16px', xl: '24px', '2xl': '32px' },
      boxShadow: {
        sm: '0 1px 2px rgba(15,31,78,0.06)',
        md: '0 4px 16px rgba(15,31,78,0.08)',
        lg: '0 12px 32px rgba(15,31,78,0.12)',
        focus: '0 0 0 3px rgba(47,123,255,0.45)',
      },
      spacing: { section: '6rem', 'section-sm': '3.5rem' },
      transitionTimingFunction: { standard: 'cubic-bezier(0.4,0,0.2,1)', out: 'cubic-bezier(0.16,1,0.3,1)' },
      zIndex: { dropdown: '1000', nav: '1100', overlay: '1200', modal: '1300', toast: '1400' },
    },
  },
  plugins: [],
};
