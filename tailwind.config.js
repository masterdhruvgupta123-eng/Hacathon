/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#FF6B35',
        secondary: '#00B4D8',
        accent: {
          yellow: '#FFD60A',
          pink: '#FF006E',
          blue: '#0077B6',
          green: '#06D6A0',
          purple: '#8338EC',
        },
        dark: {
          bg: '#16213E',
          surface: '#1A1A2E',
          card: '#0F3460',
        },
        light: {
          bg: '#F8F9FA',
          surface: '#FFFFFF',
          secondary: '#E9ECEF',
        },
        success: '#06D6A0',
        warning: '#FFD60A',
        error: '#EF476F',
      },
      fontFamily: {
        heading: ['Space Grotesk', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        marker: ['Permanent Marker', 'cursive'],
      },
      boxShadow: {
        'neo-sm': '3px 3px 0px 0px #1A1A2E',
        'neo-md': '5px 5px 0px 0px #1A1A2E',
        'neo-lg': '8px 8px 0px 0px #1A1A2E',
        'neo-xl': '10px 10px 0px 0px #1A1A2E',
      },
      borderWidth: {
        '3': '3px',
      },
      borderRadius: {
        'neo': '8px',
        'neo-lg': '12px',
      },
    },
  },
  plugins: [],
}