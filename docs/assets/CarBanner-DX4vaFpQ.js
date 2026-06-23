import {
  A as e,
  C as t,
  _ as n,
  f as r,
  h as i,
  m as a,
  o,
  p as s,
  t as c,
  v as l,
  y as u,
  z as d,
} from "./index-GtOZaCMe.js";
import { t as f } from "./Button-CtEyQpox.js";
import { n as p, t as m } from "./X-B1GC0tBA.js";
var h = { class: `car-banner` },
  g = { class: `content-wrapper` },
  _ = { class: `title-wrapper` },
  v = [`innerHTML`],
  y = { class: `subtitle` },
  b = { class: `btn-group` },
  x = c(
    u({
      __name: `CarBanner`,
      props: { id: {}, title: {}, subtitle: {}, src: {}, videoUrl: {} },
      setup(c) {
        o((e) => ({ c0d66f4a: u }));
        let u = `url('${c.src}')`;
        return (o, u) => (
          t(),
          i(`div`, h, [
            r(`div`, g, [
              r(`div`, _, [
                l(m, { class: `x` }),
                r(`div`, { class: `title`, innerHTML: c.title }, null, 8, v),
              ]),
              r(`div`, y, d(c.subtitle), 1),
            ]),
            c.videoUrl
              ? (t(), s(p, { key: 0, "video-url": c.videoUrl }, null, 8, [`video-url`]))
              : a(``, !0),
            r(`div`, b, [
              l(
                f,
                { color: `#fff`, arrow: ``, "arrow-color": `#fff` },
                { default: e(() => [...(u[0] ||= [n(`预约试驾`, -1)])]), _: 1 },
              ),
              l(
                f,
                { color: `#fff`, arrow: ``, class: `btn-right` },
                { default: e(() => [...(u[1] ||= [n(`立即订购`, -1)])]), _: 1 },
              ),
            ]),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-894b06db`]],
  );
export { x as t };
