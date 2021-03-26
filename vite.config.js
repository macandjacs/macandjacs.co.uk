/**
 * @type {import('vite').UserConfig}
 */
const config = {
  root: `${__dirname}/src`,
  build: {
    emptyOutDir: true,
    outDir: '../dist'
  }
};

export default config;
