/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0b0a08',
          900: '#12100c',
          850: '#17140f',
          800: '#1d1913',
          700: '#2a241a',
          600: '#3a3224',
        },
        gold: {
          300: '#e8cf8f',
          400: '#dcbd74',
          500: '#c9a454',
          600: '#a8853d',
          700: '#856729',
        },
        parchment: {
          100: '#f4ead2',
          200: '#e6d7b4',
          300: '#c9b689',
          400: '#a5936a',
        },
        blood: {
          500: '#a43b32',
          600: '#842c25',
        },
        arcane: {
          400: '#9b87d6',
          500: '#7d68b8',
        },
      },
      fontFamily: {
        display: ['Cinzel', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 0 rgba(201,164,84,0.12), 0 10px 30px rgba(0,0,0,0.5)',
        glow: '0 0 30px rgba(201,164,84,0.15)',
      },
      backgroundImage: {
        'grain': "radial-gradient(ellipse at top, rgba(201,164,84,0.06), transparent 60%)",
      },
    },
  },
  plugins: [],
}
