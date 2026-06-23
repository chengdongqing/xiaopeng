import { C as e, f as t, h as n, t as r, u as i, w as a, y as o } from "./index-GtOZaCMe.js";
var s = { class: `name-description-group` },
  c = [`innerHTML`],
  l = [`innerHTML`],
  u = r(
    o({
      __name: `NameDescriptionGroup`,
      props: { options: {} },
      setup(r) {
        return (o, u) => (
          e(),
          n(`div`, s, [
            (e(!0),
            n(
              i,
              null,
              a(
                r.options,
                (r) => (
                  e(),
                  n(`div`, { key: r.name, class: `item` }, [
                    t(`div`, { class: `name`, innerHTML: r.name }, null, 8, c),
                    t(`div`, { class: `description`, innerHTML: r.description }, null, 8, l),
                  ])
                ),
              ),
              128,
            )),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-8f3d3c64`]],
  );
export { u as t };
