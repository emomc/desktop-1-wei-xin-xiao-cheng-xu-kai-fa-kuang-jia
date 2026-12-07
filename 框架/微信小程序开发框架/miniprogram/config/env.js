const configs = {
  development: {
    name: 'development',
    baseUrl: 'https://example.com/api',
    timeout: 15000
  },
  production: {
    name: 'production',
    baseUrl: 'https://example.com/api',
    timeout: 15000
  }
};

const current = 'development';

module.exports = {
  ...configs[current],
  current
};
