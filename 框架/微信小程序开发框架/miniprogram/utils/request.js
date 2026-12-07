const env = require('../config/env');

function normalizeUrl(url) {
  if (/^https?:\/\//.test(url)) {
    return url;
  }

  return `${env.baseUrl}${url.startsWith('/') ? url : `/${url}`}`;
}

function request(options) {
  const {
    url,
    method = 'GET',
    data = {},
    header = {},
    timeout = env.timeout,
    showLoading = false,
    loadingText = '加载中'
  } = options;

  if (showLoading) {
    wx.showLoading({
      title: loadingText,
      mask: true
    });
  }

  return new Promise((resolve, reject) => {
    wx.request({
      url: normalizeUrl(url),
      method,
      data,
      timeout,
      header: {
        'content-type': 'application/json',
        ...header
      },
      success(response) {
        const { statusCode, data: responseData } = response;

        if (statusCode >= 200 && statusCode < 300) {
          resolve(responseData);
          return;
        }

        reject({
          message: '请求失败',
          statusCode,
          data: responseData
        });
      },
      fail(error) {
        reject(error);
      },
      complete() {
        if (showLoading) {
          wx.hideLoading();
        }
      }
    });
  });
}

module.exports = {
  request
};
