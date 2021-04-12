const defaultTheme = require('tailwindcss/defaultTheme');

const config = {
  // mode: 'jit',
  plugins: [require('@tailwindcss/aspect-ratio'), require('@tailwindcss/typography')],
  purge: [
    // './site/src/index.html',
    // './sites/src/scripts/app.tsx'
    './site/src/**/*.html',
    './site/src/**/*.tsx'
  ],
  theme: {
    extend: {
      // https://maketintsandshades.com/
      colors: {
        complementary: '#7759D8',
        monochromatic: '#A9CE30',
        'primary-50': '#e6efef',
        'primary-100': '#b4d0d0',
        'primary-200': '#82b1b1',
        'primary-300': '#4f9291',
        'primary-400': '#368281',
        'primary-500': '#046362',
        'primary-600': '#034f4e',
        'primary-700': '#034545',
        'primary-800': '#023b3b',
        'primary-900': '#023231',
        secondary: '#5B4A42'
      },
      fontFamily: {
        sans: ['Inter var', ...defaultTheme.fontFamily.sans]
      }
    }
  }
};

module.exports = config;
