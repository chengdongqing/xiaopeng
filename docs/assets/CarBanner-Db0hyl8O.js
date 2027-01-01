import {
  R as e,
  S as t,
  _ as n,
  d as r,
  f as i,
  g as a,
  h as o,
  i as s,
  k as c,
  p as l,
  t as u,
  u as d,
} from "./index-BF8tOhzB.js";
import { t as f } from "./Button-B5xzKzdJ.js";
import { n as p, t as m } from "./X-D76mCono.js";
var h = { class: `car-banner` },
  g = { class: `content-wrapper` },
  _ = { class: `title-wrapper` },
  v = [`innerHTML`],
  y = { class: `subtitle` },
  b = { class: `btn-group` },
  x = u(
    n({
      __name: `CarBanner`,
      props: { id: {}, title: {}, subtitle: {}, src: {}, videoUrl: {} },
      setup(n) {
        s((e) => ({ c0d66f4a: u }));
        let u = `url('${n.src}')`;
        return (s, u) => (
          t(),
          l(`div`, h, [
            d(`div`, g, [
              d(`div`, _, [
                a(m, { class: `x` }),
                d(`div`, { class: `title`, innerHTML: n.title }, null, 8, v),
              ]),
              d(`div`, y, e(n.subtitle), 1),
            ]),
            n.videoUrl
              ? (t(), r(p, { key: 0, "video-url": n.videoUrl }, null, 8, [`video-url`]))
              : i(``, !0),
            d(`div`, b, [
              a(
                f,
                { color: `#fff`, arrow: ``, "arrow-color": `#fff` },
                { default: c(() => [...(u[0] ||= [o(`预约试驾`, -1)])]), _: 1 },
              ),
              a(
                f,
                { color: `#fff`, arrow: ``, class: `btn-right` },
                { default: c(() => [...(u[1] ||= [o(`立即订购`, -1)])]), _: 1 },
              ),
            ]),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-894b06db`]],
  );
export { x as t };
