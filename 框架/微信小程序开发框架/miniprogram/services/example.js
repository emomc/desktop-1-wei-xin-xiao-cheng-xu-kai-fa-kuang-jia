const { request } = require('../utils/request');

function fetchExampleList(params = {}) {
  return request({
    url: '/examples',
    method: 'GET',
    data: params
  });
}

module.exports = {
  fetchExampleList
};
