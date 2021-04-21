module.exports = {
  externals: {
    sharp: 'commonjs sharp'
  },
  mode: 'development',
  resolve: {
    alias: {
      '@serverless': `${__dirname}/serverless-functions/src`,
      '@': `${__dirname}/site/src`
    }
  }
};
