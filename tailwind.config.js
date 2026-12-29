/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'Poppins', 'system-ui', 'sans-serif'],
        heading: ['Poppins', '"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        obsidian: '#050509',
        charcoal: '#0A0B12',
        surface: '#0F111B',
        'surface-light': '#151827',
        electric: '#8B5CF6',
        violetGlow: '#A855F7',
        deepBlue: '#2563EB',
        cyanGlow: '#22D3EE',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #A855F7 0%, #6366F1 50%, #22D3EE 100%)',
        'brand-gradient-soft': 'linear-gradient(135deg, rgba(168,85,247,0.18) 0%, rgba(37,99,235,0.14) 55%, rgba(34,211,238,0.12) 100%)',
        'card-sheen': 'linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.015) 100%)',
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(139, 92, 246, 0.45)',
        'glow-cyan': '0 0 40px -12px rgba(34, 211, 238, 0.35)',
        glass: '0 8px 32px rgba(0, 0, 0, 0.35)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -10px, 0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.75' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'float-delayed': 'floatSlow 7.5s ease-in-out 1.2s infinite',
        'pulse-soft': 'pulseSoft 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
