import { N as e } from "./index-GtOZaCMe.js";
function t(t, n = 200) {
  let r = e();
  return (...e) => {
    r.value ||= setTimeout(() => {
      ((r.value = void 0), t(...e));
    }, n);
  };
}
export { t };
