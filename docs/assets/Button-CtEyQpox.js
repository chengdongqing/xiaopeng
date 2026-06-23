import {
  C as e,
  R as t,
  T as n,
  f as r,
  h as i,
  m as a,
  o,
  p as s,
  t as c,
  y as l,
} from "./index-GtOZaCMe.js";
var u = {},
  d = { viewBox: `0 0 16 16`, xmlns: `http://www.w3.org/2000/svg` };
function f(t, n) {
  return (
    e(),
    i(`svg`, d, [
      ...(n[0] ||= [
        r(
          `path`,
          {
            d: `M11.555 8.004L6.423 2.667H4.444l5.124 5.337-5.124 5.33h1.993l5.118-5.33z`,
            fill: `currentColor`,
          },
          null,
          -1,
        ),
      ]),
    ])
  );
}
var p = c(u, [[`render`, f]]),
  m = { class: `btn` },
  h = c(
    l({
      __name: `Button`,
      props: {
        color: { type: String, default: `#000` },
        arrow: { type: Boolean, default: !1 },
        arrowColor: { type: String, default: `var(--color-primary)` },
      },
      setup(r) {
        return (
          o((e) => ({ v8dc43e86: r.color })),
          (o, c) => (
            e(),
            i(`button`, m, [
              n(o.$slots, `default`, {}, void 0, !0),
              r.arrow
                ? (e(),
                  s(p, { key: 0, style: t([{ color: r.arrowColor }]), class: `icon` }, null, 8, [
                    `style`,
                  ]))
                : a(``, !0),
            ])
          )
        );
      },
    }),
    [[`__scopeId`, `data-v-56d1d3c6`]],
  );
export { p as n, h as t };
