const defaultTheme = require('tailwindcss/defaultTheme');

const config = {
  plugins: [require('@tailwindcss/aspect-ratio')],
  purge: ['./src/index.html'],
  theme: {
    extend: {
      colors: {
        primary: '#bad859'
      },
      fontFamily: {
        sans: ['Inter var', ...defaultTheme.fontFamily.sans]
      }
    }
  }
};

module.exports = config;
