/**
 * @type {import('vite').UserConfig}
 */
const config = {
  root: `${__dirname}/site/src`,
  build: {
    emptyOutDir: true,
    outDir: '../dist',
    rollupOptions: {
      input: {
        admin: `${__dirname}/site/src/admin/index.html`,
        main: `${__dirname}/site/src/index.html`,
        reviews: `${__dirname}/site/src/reviews.html`
      }
    }
  },
  publicDir: 'static',
  resolve: {
    alias: {
      '@': `${__dirname}/site/src`,
      '@serverless': `${__dirname}/serverless-functions/src`
    }
  },
  server: {
    open: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8888/api',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
};

export default config;
