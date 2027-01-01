import { C as e, S as t, _ as n, c as r, p as i, t as a, u as o } from "./index-BF8tOhzB.js";
var s = { class: `name-description-group` },
  c = [`innerHTML`],
  l = [`innerHTML`],
  u = a(
    n({
      __name: `NameDescriptionGroup`,
      props: { options: {} },
      setup(n) {
        return (a, u) => (
          t(),
          i(`div`, s, [
            (t(!0),
            i(
              r,
              null,
              e(
                n.options,
                (e) => (
                  t(),
                  i(`div`, { key: e.name, class: `item` }, [
                    o(`div`, { class: `name`, innerHTML: e.name }, null, 8, c),
                    o(`div`, { class: `description`, innerHTML: e.description }, null, 8, l),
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
