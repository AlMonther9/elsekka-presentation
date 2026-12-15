/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        cairo: ['Cairo', 'Segoe UI', 'Tahoma', 'system-ui', 'sans-serif'],
      },
      colors: {
        svnu: {
          gold: '#886717',
          'gold-hover': '#9a7520',
          'gold-active': '#755811',
          metallic: '#b8860b',
          champagne: '#d6ae47',
          'champagne-hover': '#c49d35',
          obsidian: '#1a1a1a',
          charcoal: '#2d2d2d',
          espresso: '#3a2f16',
          canvas: '#f4f5f7',
          cream: '#fefce8',
          slate: '#1f2937',
        },
      },
      keyframes: {
        'pulse-ring': {
          '0%': { boxShadow: '0 0 0 0 rgba(214, 174, 71, 0.7)' },
          '70%': { boxShadow: '0 0 0 10px rgba(214, 174, 71, 0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(214, 174, 71, 0)' },
        },
        'slide-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'heat-pulse': {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.68' },
          '50%': { transform: 'scale(1.16)', opacity: '0.35' },
        },
      },
      animation: {
        'pulse-ring': 'pulse-ring 1.6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-in': 'slide-in 0.28s ease-out both',
        'heat-pulse': 'heat-pulse 2.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

