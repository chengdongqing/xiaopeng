function e(e = 0) {
  return e.toString().replace(/\B(?=(\d{3})+(?!\d))/g, `,`);
}
function t(e) {
  return e.charAt(0).toUpperCase() + e.slice(1);
}
function n(e, t = 2) {
  return e?.toString().padStart(t, `0`);
}
export { e as n, n as r, t };
