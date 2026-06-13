/** @type {import('tailwindcss').Config} */
// Tailwind configuration — design tokens for the "minimal luxury corporate" theme
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      // Brand color palette: deep navy, soft lavender, white, light gray
      colors: {
        navy: {
          DEFAULT: '#0f172a',
          50: '#f1f5fb',
          100: '#e2e8f5',
          200: '#c5d0e8',
          300: '#9aafd4',
          400: '#6982b8',
          500: '#47609e',
          600: '#374b82',
          700: '#2e3d6a',
          800: '#1d2747',
          900: '#0f172a',
          950: '#080d1a',
        },
        lavender: {
          DEFAULT: '#b9a8f0',
          50: '#f6f4fd',
          100: '#efeafc',
          200: '#e0d8f8',
          300: '#cabbf2',
          400: '#b9a8f0',
          500: '#9c80e6',
          600: '#8662d6',
          700: '#724fbc',
          800: '#5f4399',
          900: '#4f397d',
        },
        cloud: '#f7f8fb',
        mist: '#eef1f6',
      },
      fontFamily: {
        // Inter for body text, Poppins for display/headings
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -15px rgba(15, 23, 42, 0.18)',
        'soft-lg': '0 24px 70px -25px rgba(15, 23, 42, 0.28)',
        glow: '0 0 60px -10px rgba(156, 128, 230, 0.45)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      backgroundImage: {
        // Vibrant primary gradient (violet → indigo → blue) — replaces the
        // muted navy/lavender mix so brand elements read bright, not dull.
        'gradient-brand':
          'linear-gradient(135deg, #7c3aed 0%, #6366f1 50%, #2563eb 100%)',
        'gradient-soft': 'linear-gradient(135deg, #ddd6fe 0%, #c7d2fe 100%)',
      },
      keyframes: {
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -40px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.95)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        blob: 'blob 18s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 8s ease infinite',
      },
    },
  },
  plugins: [],
}
