/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./pages/**/*.html"
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F5F1E8',
          dark: '#EAE4D8'
        },
        gold: {
          DEFAULT: '#D4AF37',
          dark: '#B8860B'
        },
        taupe: {
          DEFAULT: '#8B7D6B',
          light: '#A39485',
          dark: '#6B5D52'
        },
        charcoal: {
          DEFAULT: '#3D3D3D',
          light: '#5A5A5A'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        script: ['Dancing Script', 'cursive']
      },
      animation: {
        'float-slow': 'float-slow 8s ease-in-out infinite',
        'float-slower': 'float-slower 10s ease-in-out infinite',
        'progress': 'progress 2s ease-out forwards',
        'fade-in': 'fadeIn 1s ease-out forwards',
        'fade-in-delay': 'fadeIn 1s ease-out 0.3s forwards'
      },
      keyframes: {
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        },
        'float-slower': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' }
        },
        progress: {
          'from': { width: '0%' },
          'to': { width: '85%' }
        },
        fadeIn: {
          'from': {
            opacity: '0',
            transform: 'translateY(20px)'
          },
          'to': {
            opacity: '1',
            transform: 'translateY(0)'
          }
        }
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(61, 61, 61, 0.08)',
        'gold-glow': '0 4px 20px rgba(212, 175, 55, 0.3)',
        'gold-glow-hover': '0 8px 30px rgba(212, 175, 55, 0.5)'
      },
      backdropBlur: {
        xs: '2px'
      }
    }
  },
  plugins: []
}