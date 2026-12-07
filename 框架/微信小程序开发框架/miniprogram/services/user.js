const storage = require('../utils/storage');

const USER_KEY = 'user_info';

function getCachedUser() {
  return storage.get(USER_KEY);
}

function cacheUser(userInfo) {
  storage.set(USER_KEY, userInfo);
}

function clearCachedUser() {
  storage.remove(USER_KEY);
}

module.exports = {
  getCachedUser,
  cacheUser,
  clearCachedUser
};
