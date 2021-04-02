/**
 * @type {import('vite').UserConfig}
 */
const config = {
  root: `${__dirname}/src`,
  build: {
    emptyOutDir: true,
    outDir: '../dist'
  },
  resolve: {
    alias: {
      '@': `${__dirname}/src`
    }
  },
  server: {
    open: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8888/.netlify/serverless-functions',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
};

export default config;
