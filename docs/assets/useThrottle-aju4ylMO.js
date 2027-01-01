import { B as e, M as t, y as n, z as r } from "./index-BF8tOhzB.js";
function i() {
  return n(e);
}
function a(e) {
  return n(r);
}
function o(e, n = 200) {
  let r = t();
  return (...t) => {
    r.value ||= setTimeout(() => {
      ((r.value = void 0), e(...t));
    }, n);
  };
}
export { a as n, i as r, o as t };
