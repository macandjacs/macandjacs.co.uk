const defaultTheme = require('tailwindcss/defaultTheme');

const config = {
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

return config;
