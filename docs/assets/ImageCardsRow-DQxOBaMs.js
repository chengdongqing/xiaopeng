import {
  A as e,
  C as t,
  f as n,
  h as r,
  p as i,
  t as a,
  u as o,
  v as s,
  w as c,
  y as l,
} from "./index-GtOZaCMe.js";
import { n as u, r as d } from "./ReserveForm-CHZbEOeQ.js";
var f = [`innerHTML`],
  p = [`innerHTML`],
  m = a(
    l({
      __name: `ImageCardsRow`,
      props: { options: {}, itemWidth: { default: `48rem` } },
      setup(a) {
        return (l, m) => (
          t(),
          i(
            d,
            {
              columns: a.options.length,
              gap: `3.2rem`,
              "item-width": a.itemWidth,
              class: `image-cards-row`,
            },
            {
              default: e(() => [
                (t(!0),
                r(
                  o,
                  null,
                  c(
                    a.options,
                    (e) => (
                      t(),
                      r(`div`, { key: e.title }, [
                        s(u, { src: e.src }, null, 8, [`src`]),
                        n(`div`, { class: `title`, innerHTML: e.title }, null, 8, f),
                        n(`div`, { class: `subtitle`, innerHTML: e.subtitle }, null, 8, p),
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
