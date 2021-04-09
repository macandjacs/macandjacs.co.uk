module.exports = {
  externals: {
    sharp: 'commonjs sharp'
  },
  resolve: {
    alias: {
      '@serverless': `${__dirname}/serverless-functions/src`,
      '@': `${__dirname}/site/src`
    }
  }
};
