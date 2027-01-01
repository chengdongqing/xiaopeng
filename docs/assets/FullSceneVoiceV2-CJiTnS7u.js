import {
  C as e,
  R as t,
  S as n,
  _ as r,
  c as i,
  g as a,
  k as o,
  p as s,
  t as c,
  u as l,
} from "./index-BF8tOhzB.js";
import { r as u } from "./ReserveForm-DJ8u5dX0.js";
var d = { class: `voice-v2` },
  f = [`src`],
  p = { class: `title` },
  m = { class: `subtitle` },
  h = c(
    r({
      __name: `FullSceneVoiceV2`,
      props: { options: {} },
      setup(r) {
        return (c, h) => (
          n(),
          s(`div`, d, [
            (h[0] ||= l(`div`, { class: `voice-title` }, `全场景语音2.0`, -1)),
            a(
              u,
              { columns: `4`, "item-width": `29.4rem`, gap: `3.6rem` },
              {
                default: o(() => [
                  (n(!0),
                  s(
                    i,
                    null,
                    e(
                      r.options,
                      (e) => (
                        n(),
                        s(`div`, { class: `feature-item`, key: e.title }, [
                          l(`img`, { src: e.iconUrl, alt: ``, class: `icon` }, null, 8, f),
                          l(`div`, null, [
                            l(`div`, p, t(e.title), 1),
                            l(`div`, m, t(e.subtitle), 1),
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
