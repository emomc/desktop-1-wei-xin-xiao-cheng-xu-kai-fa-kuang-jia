const userService = require('../../services/user');

Page({
  data: {
    userInfo: null
  },

  onShow() {
    this.setData({
      userInfo: userService.getCachedUser()
    });
  },

  useMockUser() {
    const userInfo = {
      nickName: '开发者',
      role: 'Mini Program Builder'
    };

    userService.cacheUser(userInfo);
    this.setData({ userInfo });
  },

  clearUser() {
    userService.clearCachedUser();
    this.setData({
      userInfo: null
    });
  }
});
