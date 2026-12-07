const env = require('./config/env');

App({
  globalData: {
    env,
    userInfo: null,
    systemInfo: null
  },

  onLaunch() {
    this.globalData.systemInfo = wx.getSystemInfoSync();
  }
});
