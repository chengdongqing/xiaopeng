import {
  C as e,
  S as t,
  _ as n,
  c as r,
  d as i,
  g as a,
  k as o,
  p as s,
  t as c,
  u as l,
} from "./index-BF8tOhzB.js";
import { n as u, r as d } from "./ReserveForm-DJ8u5dX0.js";
var f = [`innerHTML`],
  p = [`innerHTML`],
  m = c(
    n({
      __name: `ImageCardsRow`,
      props: { options: {}, itemWidth: { default: `48rem` } },
      setup(n) {
        return (c, m) => (
          t(),
          i(
            d,
            {
              columns: n.options.length,
              gap: `3.2rem`,
              "item-width": n.itemWidth,
              class: `image-cards-row`,
            },
            {
              default: o(() => [
                (t(!0),
                s(
                  r,
                  null,
                  e(
                    n.options,
                    (e) => (
                      t(),
                      s(`div`, { key: e.title }, [
                        a(u, { src: e.src }, null, 8, [`src`]),
                        l(`div`, { class: `title`, innerHTML: e.title }, null, 8, f),
                        l(`div`, { class: `subtitle`, innerHTML: e.subtitle }, null, 8, p),
                      ])
                    ),
                  ),
                  128,
                )),
              ]),
              _: 1,
            },
            8,
            [`columns`, `item-width`],
          )
        );
      },
    }),
    [[`__scopeId`, `data-v-2807a83c`]],
  );
export { m as t };
