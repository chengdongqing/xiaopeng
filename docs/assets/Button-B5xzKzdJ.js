import {
  L as e,
  S as t,
  _ as n,
  d as r,
  f as i,
  i as a,
  p as o,
  t as s,
  u as c,
  w as l,
} from "./index-BF8tOhzB.js";
var u = {},
  d = { viewBox: `0 0 16 16`, xmlns: `http://www.w3.org/2000/svg` },
  f = s(u, [
    [
      `render`,
      function (e, n) {
        return (
          t(),
          o(`svg`, d, [
            ...(n[0] ||= [
              c(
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
      },
    ],
  ]),
  p = { class: `btn` },
  m = s(
    n({
      __name: `Button`,
      props: {
        color: { type: String, default: `#000` },
        arrow: { type: Boolean, default: !1 },
        arrowColor: { type: String, default: `var(--color-primary)` },
      },
      setup(n) {
        return (
          a((e) => ({ v8dc43e86: n.color })),
          (a, s) => (
            t(),
            o(`button`, p, [
              l(a.$slots, `default`, {}, void 0, !0),
              n.arrow
                ? (t(),
                  r(f, { key: 0, style: e([{ color: n.arrowColor }]), class: `icon` }, null, 8, [
                    `style`,
                  ]))
                : i(``, !0),
            ])
          )
        );
      },
    }),
    [[`__scopeId`, `data-v-56d1d3c6`]],
  );
export { f as n, m as t };
