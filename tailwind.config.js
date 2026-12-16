/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Color System — Radiant Orange (color.md)
      colors: {
        accent: 'var(--color-accent)',
        background: 'var(--color-background)',
        surface: 'var(--color-surface)',
        'text-primary': 'var(--color-text-primary)',
        'text-secondary': 'var(--color-text-secondary)',
        'accent-tint': 'var(--color-accent-tint)',
        'on-dark-soft': 'var(--color-on-dark-soft)',
        'on-dark-line': 'var(--color-on-dark-line)',
        hairline: 'var(--color-hairline)',
        line: 'var(--color-line)',
      },
      boxShadow: {
        soft: 'var(--shadow-soft)',
        lift: 'var(--shadow-lift)',
        card: 'var(--shadow-card)',
        'card-hover': 'var(--shadow-card-hover)',
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(135deg, var(--color-accent), var(--color-accent-deep))',
        featured: 'linear-gradient(to top, color-mix(in srgb, var(--color-text-primary) 85%, transparent), transparent)',
      },

      // Typography image — font families and weights
      fontFamily: {
        heading: 'var(--font-heading)',
        body: 'var(--font-body)',
      },
      fontWeight: {
        regular: 'var(--font-weight-regular)',
        medium: 'var(--font-weight-medium)',
        semibold: 'var(--font-weight-semibold)',
        bold: 'var(--font-weight-bold)',
      },

      fontSize: {
        // Size scale tokens from the typography image
        xs: 'var(--font-size-xs)',
        sm: 'var(--font-size-sm)',
        md: 'var(--font-size-md)',
        lg: 'var(--font-size-lg)',
        xl: 'var(--font-size-xl)',
        '2xl': 'var(--font-size-2xl)',
        '3xl': 'var(--font-size-3xl)',
        '4xl': 'var(--font-size-4xl)',
        '5xl': 'var(--font-size-5xl)',
        '6xl': 'var(--font-size-6xl)',
        '7xl': 'var(--font-size-7xl)',
        '8xl': 'var(--font-size-8xl)',

        // Display text styles. Heading sizes follow the responsive table in
        // the typography image via --heading-* (mobile / tablet / desktop).
        'display-1': ['var(--heading-display-1)', { lineHeight: '1.15', letterSpacing: '-1.5px', fontWeight: '700' }],
        'display-2': ['var(--heading-display-2)', { lineHeight: '1.15', letterSpacing: '-1px', fontWeight: '600' }],
        'display-3': ['var(--heading-display-3)', { lineHeight: '1.166667', letterSpacing: '-0.75px', fontWeight: '600' }],
        'h1': ['var(--heading-h1)', { lineHeight: '1.2', letterSpacing: '-0.75px', fontWeight: '600' }],
        'h2': ['var(--heading-h2)', { lineHeight: '1.25', letterSpacing: '-0.5px', fontWeight: '600' }],
        'h3': ['var(--heading-h3)', { lineHeight: '1.285714', letterSpacing: '-0.4px', fontWeight: '600' }],
        'h4': ['var(--heading-h4)', { lineHeight: '1.333333', letterSpacing: '-0.25px', fontWeight: '500' }],
        'h5': ['var(--heading-h5)', { lineHeight: '1.4', letterSpacing: '-0.15px', fontWeight: '500' }],
        'h6': ['var(--heading-h6)', { lineHeight: '1.444444', letterSpacing: '0px', fontWeight: '500' }],

        // Paragraph text styles
        'paragraph-lg': ['15px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '400' }],
        'paragraph-md': ['14px', { lineHeight: '22px', letterSpacing: '0px', fontWeight: '400' }],
        'paragraph-sm': ['12px', { lineHeight: '19px', letterSpacing: '0px', fontWeight: '400' }],
        'paragraph-xs': ['10px', { lineHeight: '15px', letterSpacing: '0.1px', fontWeight: '400' }],

        // Label text styles
        'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '600' }],
        'label-md': ['12px', { lineHeight: '17px', letterSpacing: '0px', fontWeight: '500' }],
        'label-sm': ['10px', { lineHeight: '15px', letterSpacing: '0.2px', fontWeight: '500' }],
        overline: ['10px', { lineHeight: '14px', letterSpacing: '0.8px', fontWeight: '700' }],

        // Button text styles
        'button-lg': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '600' }],
        'button-md': ['13px', { lineHeight: '18px', letterSpacing: '0px', fontWeight: '600' }],
        'button-sm': ['12px', { lineHeight: '16px', letterSpacing: '0px', fontWeight: '600' }],

        // Navigation text styles
        'nav-lg': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '500' }],
        'nav-md': ['13px', { lineHeight: '18px', letterSpacing: '0px', fontWeight: '500' }],
        'nav-sm': ['11px', { lineHeight: '16px', letterSpacing: '0px', fontWeight: '500' }],

        // Utility text styles
        caption: ['10px', { lineHeight: '15px', letterSpacing: '0px', fontWeight: '400' }],
        helper: ['10px', { lineHeight: '15px', letterSpacing: '0px', fontWeight: '400' }],
        tooltip: ['10px', { lineHeight: '14px', letterSpacing: '0px', fontWeight: '500' }],
        badge: ['10px', { lineHeight: '14px', letterSpacing: '0.2px', fontWeight: '600' }],
        breadcrumb: ['11px', { lineHeight: '17px', letterSpacing: '0px', fontWeight: '500' }],
        'table-header': ['11px', { lineHeight: '17px', letterSpacing: '0px', fontWeight: '600' }],
        'table-body': ['12px', { lineHeight: '19px', letterSpacing: '0px', fontWeight: '400' }],

        // Form text styles
        'input-text': ['12px', { lineHeight: '17px', letterSpacing: '0px', fontWeight: '400' }],
        'input-placeholder': ['12px', { lineHeight: '17px', letterSpacing: '0px', fontWeight: '400' }],
        'input-label': ['12px', { lineHeight: '17px', letterSpacing: '0px', fontWeight: '500' }],
        'input-helper': ['10px', { lineHeight: '15px', letterSpacing: '0px', fontWeight: '400' }],
        'input-error': ['10px', { lineHeight: '15px', letterSpacing: '0px', fontWeight: '500' }],
        'input-success': ['10px', { lineHeight: '15px', letterSpacing: '0px', fontWeight: '500' }],
      },
    },
  },
  plugins: [],
}
