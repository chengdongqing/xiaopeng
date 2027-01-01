import {
  C as e,
  F as t,
  R as n,
  S as r,
  _ as i,
  c as a,
  f as o,
  h as s,
  p as c,
  t as l,
  u,
} from "./index-BF8tOhzB.js";
var d = { class: `waterfall-flow` },
  f = [`src`],
  p = [`src`],
  m = { class: `content-wrapper` },
  h = [`innerHTML`],
  g = [`innerHTML`],
  _ = [`innerHTML`],
  v = { key: 2, class: `data-items` },
  y = { class: `name` },
  b = { class: `value` },
  x = { class: `unit` },
  S = { key: 0, class: `child-title` },
  C = { class: `child-description` },
  w = l(
    i({
      __name: `WaterfallFlow`,
      props: { options: {}, defaultReverse: { type: Boolean } },
      setup(i) {
        return (l, w) => (
          r(),
          c(`div`, d, [
            (r(!0),
            c(
              a,
              null,
              e(
                i.options,
                (l) => (
                  r(),
                  c(
                    `div`,
                    { class: t([`row`, { "default-reverse": i.defaultReverse }]), key: l.title },
                    [
                      l.src.endsWith(`.mp4`)
                        ? (r(),
                          c(
                            `video`,
                            { key: 0, src: l.src, autoplay: ``, muted: ``, loop: `` },
                            null,
                            8,
                            f,
                          ))
                        : (r(), c(`img`, { key: 1, src: l.src, alt: `` }, null, 8, p)),
                      u(`div`, m, [
                        l.note
                          ? (r(),
                            c(`div`, { key: 0, class: `note`, innerHTML: l.note }, null, 8, h))
                          : o(``, !0),
                        u(`div`, { class: `title`, innerHTML: l.title }, null, 8, g),
                        l.description
                          ? (r(),
                            c(
                              `div`,
                              { key: 1, class: `description`, innerHTML: l.description },
                              null,
                              8,
                              _,
                            ))
                          : o(``, !0),
                        l.dataItems
                          ? (r(),
                            c(`div`, v, [
                              (r(!0),
                              c(
                                a,
                                null,
                                e(
                                  l.dataItems,
                                  (e) => (
                                    r(),
                                    c(`div`, { class: `data-item`, key: e.name }, [
                                      u(`div`, y, n(e.name), 1),
                                      u(`div`, b, [
                                        s(n(e.value) + ` `, 1),
                                        u(`span`, x, n(e.unit), 1),
                                      ]),
                                    ])
                                  ),
                                ),
                                128,
                              )),
                            ]))
                          : o(``, !0),
                        (r(!0),
                        c(
                          a,
                          null,
                          e(
                            l.descriptions,
                            (e) => (
                              r(),
                              c(
                                a,
                                { key: e.description },
                                [
                                  e.title ? (r(), c(`div`, S, n(e.title), 1)) : o(``, !0),
                                  u(`div`, C, n(e.description), 1),
                                ],
                                64,
                              )
                            ),
                          ),
                          128,
                        )),
                      ]),
                    ],
                    2,
                  )
                ),
              ),
              128,
            )),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-d993811c`]],
  );
export { w as t };
