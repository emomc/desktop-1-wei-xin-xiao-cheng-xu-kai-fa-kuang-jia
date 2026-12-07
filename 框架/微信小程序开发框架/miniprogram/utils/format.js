function pad(value) {
  return String(value).padStart(2, '0');
}

function formatDate(dateLike = Date.now()) {
  const date = new Date(dateLike);
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  return `${year}-${month}-${day}`;
}

function formatDateTime(dateLike = Date.now()) {
  const date = new Date(dateLike);
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  return `${formatDate(date)} ${hours}:${minutes}`;
}

module.exports = {
  formatDate,
  formatDateTime
};
