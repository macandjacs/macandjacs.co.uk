const defaultTheme = require('tailwindcss/defaultTheme');

const config = {
  plugins: [require('@tailwindcss/aspect-ratio'), require('@tailwindcss/typography')],
  purge: ['./src/index.html'],
  theme: {
    extend: {
      colors: {
        complementary: '#7759D8',
        monochromatic: '#A9CE30',
        'primary-50': '#f1f7de',
        'primary-100': '#eaf3cd',
        'primary-200': '#ddecac',
        'primary-300': '#cfe48b',
        'primary-400': '#c8e07a',
        'primary-500': '#bad859',
        'primary-600': '#95ad47',
        'primary-700': '#82973e',
        'primary-800': '#4a5624',
        'primary-900': '#252b12'
      },
      fontFamily: {
        sans: ['Inter var', ...defaultTheme.fontFamily.sans]
      }
    }
  }
};

module.exports = config;
