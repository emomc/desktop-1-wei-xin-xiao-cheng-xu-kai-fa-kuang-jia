function get(key, fallback = null) {
  try {
    const value = wx.getStorageSync(key);
    return value === '' ? fallback : value;
  } catch (error) {
    return fallback;
  }
}

function set(key, value) {
  wx.setStorageSync(key, value);
}

function remove(key) {
  wx.removeStorageSync(key);
}

function clear() {
  wx.clearStorageSync();
}

module.exports = {
  get,
  set,
  remove,
  clear
};
