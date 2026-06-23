import {
  C as e,
  I as t,
  _ as n,
  f as r,
  h as i,
  m as a,
  t as o,
  u as s,
  w as c,
  y as l,
  z as u,
} from "./index-GtOZaCMe.js";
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
  w = o(
    l({
      __name: `WaterfallFlow`,
      props: { options: {}, defaultReverse: { type: Boolean } },
      setup(o) {
        return (l, w) => (
          e(),
          i(`div`, d, [
            (e(!0),
            i(
              s,
              null,
              c(
                o.options,
                (l) => (
                  e(),
                  i(
                    `div`,
                    { class: t([`row`, { "default-reverse": o.defaultReverse }]), key: l.title },
                    [
                      l.src.endsWith(`.mp4`)
                        ? (e(),
                          i(
                            `video`,
                            { key: 0, src: l.src, autoplay: ``, muted: ``, loop: `` },
                            null,
                            8,
                            f,
                          ))
                        : (e(), i(`img`, { key: 1, src: l.src, alt: `` }, null, 8, p)),
                      r(`div`, m, [
                        l.note
                          ? (e(),
                            i(`div`, { key: 0, class: `note`, innerHTML: l.note }, null, 8, h))
                          : a(``, !0),
                        r(`div`, { class: `title`, innerHTML: l.title }, null, 8, g),
                        l.description
                          ? (e(),
                            i(
                              `div`,
                              { key: 1, class: `description`, innerHTML: l.description },
                              null,
                              8,
                              _,
                            ))
                          : a(``, !0),
                        l.dataItems
                          ? (e(),
                            i(`div`, v, [
                              (e(!0),
                              i(
                                s,
                                null,
                                c(
                                  l.dataItems,
                                  (t) => (
                                    e(),
                                    i(`div`, { class: `data-item`, key: t.name }, [
                                      r(`div`, y, u(t.name), 1),
                                      r(`div`, b, [
                                        n(u(t.value) + ` `, 1),
                                        r(`span`, x, u(t.unit), 1),
                                      ]),
                                    ])
                                  ),
                                ),
                                128,
                              )),
                            ]))
                          : a(``, !0),
                        (e(!0),
                        i(
                          s,
                          null,
                          c(
                            l.descriptions,
                            (t) => (
                              e(),
                              i(
                                s,
                                { key: t.description },
                                [
                                  t.title ? (e(), i(`div`, S, u(t.title), 1)) : a(``, !0),
                                  r(`div`, C, u(t.description), 1),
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
