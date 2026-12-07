const { formatDateTime } = require('../../utils/format');

Page({
  data: {
    now: '',
    featureList: [
      {
        title: '清晰分层',
        description: '页面、组件、接口、工具和配置各自归位。'
      },
      {
        title: '请求封装',
        description: '统一处理 baseUrl、timeout、loading 和错误。'
      },
      {
        title: '可直接扩展',
        description: '保留原生小程序结构，便于接入云开发或后端接口。'
      }
    ]
  },

  onLoad() {
    this.refreshTime();
  },

  refreshTime() {
    this.setData({
      now: formatDateTime()
    });
  }
});
