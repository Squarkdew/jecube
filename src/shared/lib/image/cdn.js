export const cdn = (url, w) => {
  if (!url) return "";
  return url.replace("/upload/", `/upload/f_auto,q_auto,w_${w}/`);
};
