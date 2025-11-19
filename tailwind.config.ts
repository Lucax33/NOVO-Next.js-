import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        rose: {
          50: '#fff0f3',
          100: '#ffe4e9',
          200: '#fecdd6',
          300: '#fea3b4',
          gold: '#B76E79', // Brand Color
          dark: '#9e5a64',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#F4D06F',
        },
        gray: {
          900: '#2D2D2D', // Softer black
          800: '#4A4A4A',
          600: '#666666',
          50: '#FAFAFA', 
        }
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 20px 40px -10px rgba(183, 110, 121, 0.1)',
        'card': '0 10px 30px -5px rgba(0, 0, 0, 0.03)',
        'glow': '0 0 20px rgba(183, 110, 121, 0.15)'
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    }
  },
  plugins: [],
};
export default config;