import {
  A as e,
  C as t,
  f as n,
  h as r,
  t as i,
  u as a,
  v as o,
  w as s,
  y as c,
  z as l,
} from "./index-GtOZaCMe.js";
import { r as u } from "./ReserveForm-CHZbEOeQ.js";
var d = { class: `voice-v2` },
  f = [`src`],
  p = { class: `title` },
  m = { class: `subtitle` },
  h = i(
    c({
      __name: `FullSceneVoiceV2`,
      props: { options: {} },
      setup(i) {
        return (c, h) => (
          t(),
          r(`div`, d, [
            (h[0] ||= n(`div`, { class: `voice-title` }, `全场景语音2.0`, -1)),
            o(
              u,
              { columns: `4`, "item-width": `29.4rem`, gap: `3.6rem` },
              {
                default: e(() => [
                  (t(!0),
                  r(
                    a,
                    null,
                    s(
                      i.options,
                      (e) => (
                        t(),
                        r(`div`, { class: `feature-item`, key: e.title }, [
                          n(`img`, { src: e.iconUrl, alt: ``, class: `icon` }, null, 8, f),
                          n(`div`, null, [
                            n(`div`, p, l(e.title), 1),
                            n(`div`, m, l(e.subtitle), 1),
                          ]),
                        ])
                      ),
                    ),
                    128,
                  )),
                ]),
                _: 1,
              },
            ),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-f0109cc3`]],
  );
export { h as t };
