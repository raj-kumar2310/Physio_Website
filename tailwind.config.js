/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f0f9f8",
          100: "#dbeef9",
          400: "#0f8b7d",
          500: "#0A6B6B",
          600: "#054545",
          700: "#033b3b",
          800: "#021e1e",
          900: "#010f0f",
        },
        secondary: {
          50: "#fff4e6",
          100: "#ffe0b2",
          400: "#ff8a50",
          500: "#FF6B35",
          600: "#f55a1b",
          700: "#e64a0a",
        },
        accent: {
          50: "#fffef9",
          100: "#f5f5dc",
          200: "#f0f0d0",
        },
        neutral: {
          50: "#f9f9f9",
          100: "#f0f0f0",
          200: "#e5e5e5",
          400: "#888880",
          600: "#5f5e5a",
          700: "#444441",
          800: "#2c2c2a",
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
      spacing: {
        "128": "32rem",
        "144": "36rem",
      },
      borderRadius: {
        "md": "0.5rem",
        "lg": "0.75rem",
        "xl": "1rem",
        "2xl": "1.5rem",
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern': "url('/patterns/hero-bg.svg')",
      },
      boxShadow: {
        'clinic': '0 4px 24px rgba(10, 107, 107, 0.15)',
        'card-hover': '0 12px 40px rgba(10, 107, 107, 0.2)',
        'orange': '0 4px 20px rgba(255, 107, 53, 0.3)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
