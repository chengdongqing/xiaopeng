import {
  A as e,
  C as t,
  D as n,
  F as r,
  I as i,
  M as a,
  N as o,
  O as s,
  R as c,
  S as l,
  T as u,
  _ as d,
  c as f,
  d as p,
  f as m,
  g as h,
  h as g,
  j as _,
  k as v,
  l as y,
  m as b,
  o as x,
  p as S,
  t as C,
  u as w,
  v as T,
  w as E,
  x as D,
  y as O,
  z as k,
} from "./index-GtOZaCMe.js";
import { t as A } from "./Button-CtEyQpox.js";
import { n as j } from "./X-B1GC0tBA.js";
function M(e) {
  let t = a({ width: 0, height: 0 });
  function n() {
    if (!e.value) return;
    let { width: n, height: r } = e.value.getBoundingClientRect();
    ((t.width = n), (t.height = r));
  }
  return (
    D(() => {
      (n(), window.addEventListener(`resize`, n));
    }),
    l(() => {
      window.removeEventListener(`resize`, n);
    }),
    t
  );
}
function N(e, t) {
  let n;
  function r() {
    e.autoplay &&
      (n = setInterval(() => {
        t(!1);
      }, e.interval));
  }
  function i() {
    clearInterval(n);
  }
  function a() {
    (i(), r());
  }
  return (
    D(() => {
      r();
    }),
    l(() => {
      clearInterval(n);
    }),
    { startPlay: r, pausePlay: i, resetPlay: a }
  );
}
function P({ current: e, count: t, isNext: n }, r) {
  function i(i = !0) {
    (i && r(), (n.value = !0), (e.value = (e.value + 1) % t));
  }
  function a(i = !0) {
    (i && r(), (n.value = !1), (e.value = (e.value - 1 + t) % t));
  }
  function o(i) {
    i < 0 || i > t - 1 || (r(), (n.value = i > e.value), (e.value = i));
  }
  return { toNext: i, toPrev: a, goTo: o };
}
var ee = [`onClick`],
  F = C(
    O({
      __name: `Swiper`,
      props: {
        autoplay: { type: Boolean, default: !0 },
        interval: { default: 3e3 },
        duration: { default: 300 },
        card: { type: Boolean },
        scale: { default: 0.6 },
        pauseOnHover: { type: Boolean, default: !0 },
      },
      emits: [`change`],
      setup(e, { expose: a, emit: l }) {
        x((e) => ({ v3bba40e9: d }));
        let u = e,
          d = `${u.duration}ms`,
          f = o(0),
          h = o(!0),
          _ = o(),
          y = s().default?.()[0].children || [],
          b = y.length,
          C = M(_),
          T = p(() => {
            if (!_.value) return 0;
            let e = (C.width * b * (u.card ? u.scale : 1)) / b,
              t = -(e * f.value);
            return u.card ? t + e * 0.333 : t;
          }),
          D = l;
        v(f, (e) => {
          D(`change`, e);
        });
        let { toNext: O, toPrev: k, goTo: A } = P({ current: f, count: b, isNext: h }, () => I()),
          { startPlay: j, pausePlay: F, resetPlay: I } = N(u, O);
        return (
          a({ toNext: O, toPrev: k, goTo: A }),
          (a, o) => (
            t(),
            g(
              `div`,
              {
                class: `swiper`,
                onMouseenter: (o[0] ||= (t) => e.pauseOnHover && r(F)()),
                onMouseleave: (o[1] ||= (t) => e.pauseOnHover && r(j)()),
              },
              [
                m(
                  `div`,
                  {
                    ref_key: `containerRef`,
                    ref: _,
                    class: `swiper-container`,
                    style: c({ transform: `translate3d(${T.value}px, 0, 0)` }),
                  },
                  [
                    (t(!0),
                    g(
                      w,
                      null,
                      E(
                        r(y),
                        (a, o) => (
                          t(),
                          g(
                            `div`,
                            {
                              key: o,
                              style: c({ width: `${e.card ? (e.scale ?? 1) * 100 : 100}%` }),
                              class: i([{ card: e.card, active: o === f.value }, `swiper-item`]),
                              onClick: (t) => e.card && o !== f.value && r(A)(o),
                            },
                            [(t(), S(n(a)))],
                            14,
                            ee,
                          )
                        ),
                      ),
                      128,
                    )),
                  ],
                  4,
                ),
              ],
              32,
            )
          )
        );
      },
    }),
    [[`__scopeId`, `data-v-84863e1d`]],
  ),
  I = C(
    O({
      __name: `SwiperButtons`,
      props: {
        swiperRef: {},
        offset: { default: `5%` },
        leftVisible: { type: Boolean, default: !0 },
        rightVisible: { type: Boolean, default: !0 },
      },
      setup(e) {
        return (
          x((t) => ({ v6dc1c67c: e.offset })),
          (n, r) => (
            t(),
            g(
              w,
              null,
              [
                _(
                  m(
                    `div`,
                    {
                      class: `swiper-btn left`,
                      onClick: (r[0] ||= (...t) => e.swiperRef.toPrev && e.swiperRef.toPrev(...t)),
                    },
                    null,
                    512,
                  ),
                  [[f, e.leftVisible]],
                ),
                _(
                  m(
                    `div`,
                    {
                      class: `swiper-btn right`,
                      onClick: (r[1] ||= (...t) => e.swiperRef.toNext && e.swiperRef.toNext(...t)),
                    },
                    null,
                    512,
                  ),
                  [[f, e.rightVisible]],
                ),
              ],
              64,
            )
          )
        );
      },
    }),
    [[`__scopeId`, `data-v-fe28b550`]],
  ),
  L = F,
  R = { class: `title-bar` },
  z = [`innerHTML`],
  B = [`innerHTML`],
  V = C(
    O({
      __name: `TitleBar`,
      props: { title: {}, subtitle: {}, color: {} },
      setup(e) {
        return (n, r) => (
          t(),
          g(`div`, R, [
            m(
              `div`,
              { class: `title`, style: c({ color: e.color }), innerHTML: e.title },
              null,
              12,
              z,
            ),
            e.subtitle
              ? (t(),
                g(
                  `div`,
                  {
                    key: 0,
                    class: `subtitle`,
                    style: c({ color: e.color }),
                    innerHTML: e.subtitle,
                  },
                  null,
                  12,
                  B,
                ))
              : b(``, !0),
            u(n.$slots, `default`, {}, void 0, !0),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-0be6c2ed`]],
  );
function H(e, t = 70, n = 0.7) {
  let r = o(t);
  function i() {
    if (!e.value) return;
    let { top: i, height: a } = e.value.getBoundingClientRect(),
      o = Math.min(Math.max((window.innerHeight - i) / (a * n), 0), 1);
    r.value = t + (100 - t) * o;
  }
  return (
    D(() => {
      window.addEventListener(`scroll`, i);
    }),
    l(() => {
      window.removeEventListener(`scroll`, i);
    }),
    r
  );
}
var U = [`src`],
  W = [`src`],
  G = { class: `content-wrapper` },
  K = [`innerHTML`],
  q = [`innerHTML`],
  J = C(
    O({
      __name: `ShrinkableBanner`,
      props: { title: {}, subtitle: {}, src: {}, videoUrl: {}, static: { type: Boolean } },
      setup(e) {
        let n = e,
          i = o(),
          a = n.static ? o(100) : H(i);
        return (n, o) => (
          t(),
          g(
            `div`,
            { class: `shrinkable-banner`, ref_key: `containerRef`, ref: i },
            [
              m(
                `div`,
                {
                  class: `background-wrapper`,
                  style: c({ width: `${r(a)}%`, height: `${r(a)}%` }),
                },
                [
                  e.src.endsWith(`.mp4`)
                    ? (t(),
                      g(
                        `video`,
                        { key: 0, src: e.src, autoplay: ``, muted: ``, loop: `` },
                        null,
                        8,
                        U,
                      ))
                    : (t(), g(`img`, { key: 1, src: e.src, alt: `` }, null, 8, W)),
                  m(`div`, G, [
                    e.title
                      ? (t(),
                        g(
                          `div`,
                          {
                            key: 0,
                            class: `title`,
                            style: c({
                              transform: `translate3d(0, ${100 - r(a)}px, 0)`,
                              opacity: r(a) / 100,
                            }),
                            innerHTML: e.title,
                          },
                          null,
                          12,
                          K,
                        ))
                      : b(``, !0),
                    e.subtitle
                      ? (t(),
                        g(
                          `div`,
                          {
                            key: 1,
                            class: `subtitle`,
                            style: c({
                              transform: `translate3d(0, ${400 - r(a) * 4}px, 0)`,
                              opacity: r(a) === 100 ? 1 : r(a) / 100 - 0.3,
                            }),
                            innerHTML: e.subtitle,
                          },
                          null,
                          12,
                          q,
                        ))
                      : b(``, !0),
                    m(
                      `div`,
                      {
                        class: `more`,
                        style: c({
                          transform: `translate3d(0, ${800 - r(a) * 8}px, 0)`,
                          opacity: r(a) === 100 ? 1 : r(a) / 100 - 0.6,
                        }),
                      },
                      [u(n.$slots, `more`, {}, void 0, !0)],
                      4,
                    ),
                  ]),
                ],
                4,
              ),
              e.videoUrl
                ? (t(), S(j, { key: 0, "video-url": e.videoUrl }, null, 8, [`video-url`]))
                : b(``, !0),
            ],
            512,
          )
        );
      },
    }),
    [[`__scopeId`, `data-v-3e4f1ef7`]],
  ),
  Y = O({
    __name: `Grid`,
    props: { columns: {}, itemWidth: {}, gap: {} },
    setup(e) {
      return (n, r) => (
        t(),
        g(
          `div`,
          {
            style: c({
              display: `grid`,
              justifyContent: `center`,
              gridTemplateColumns: `repeat(${e.columns}, ${e.itemWidth || `1fr`})`,
              gap: e.gap,
            }),
          },
          [u(n.$slots, `default`)],
          4,
        )
      );
    },
  }),
  X = { class: `img-wrapper` },
  Z = [`src`],
  Q = [`src`, `alt`],
  te = C(
    O({
      __name: `ScalableImage`,
      props: { src: {}, alt: {}, scale: { default: 1.2 } },
      setup(e) {
        return (
          x((t) => ({ c363f5f2: e.scale })),
          (n, r) => (
            t(),
            g(`div`, X, [
              e.src.endsWith(`.mp4`)
                ? (t(),
                  g(`video`, { key: 0, src: e.src, autoplay: ``, muted: ``, loop: `` }, null, 8, Z))
                : (t(), g(`img`, { key: 1, src: e.src, alt: e.alt }, null, 8, Q)),
            ])
          )
        );
      },
    }),
    [[`__scopeId`, `data-v-3c404335`]],
  ),
  $ = [
    {
      id: `g9`,
      name: `2024款G9/G9`,
      pictureUrl: `https://xps01.xiaopeng.com/cms/material/pic/2023/09-19/pic_20230919094847_92869.png`,
    },
    {
      id: `p5`,
      name: `2024款P5`,
      pictureUrl: `https://xps01.xiaopeng.com/cms/material/pic/2023/09-25/pic_20230925093514_38237.png`,
    },
    {
      id: `g6`,
      name: `G6`,
      pictureUrl: `https://xps01.xiaopeng.com/cms/material/pic/2023/06-08/pic_20230608200731_09590.jpg`,
    },
    {
      id: `p7`,
      name: `P7i/P7`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/p7i.jpg`,
    },
    {
      id: `g3i`,
      name: `G3i`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/g3i.jpg`,
    },
  ],
  ne = { class: `container` },
  re = { class: `main` },
  ie = { class: `images-wrapper` },
  ae = [`alt`, `src`],
  oe = [`value`],
  se = [`value`],
  ce = C(
    O({
      __name: `ReserveForm`,
      props: {
        id: {},
        title: { default: `预约试驾` },
        subtitle: { default: `试乘试驾小鹏汽车，真实体验小鹏产品及服务` },
      },
      setup(n) {
        let a = n,
          s = $.findIndex((e) => e.id === a.id),
          c = o(s > -1 ? s : 0);
        function l(e) {
          c.value = Number(e.target?.value);
        }
        return (o, s) => (
          t(),
          g(`div`, ne, [
            T(V, { title: n.title, subtitle: n.subtitle }, null, 8, [`title`, `subtitle`]),
            m(`div`, re, [
              m(`div`, ie, [
                (t(!0),
                g(
                  w,
                  null,
                  E(
                    r($),
                    (e, n) => (
                      t(),
                      g(
                        `img`,
                        {
                          key: e.name,
                          alt: e.name,
                          src: e.pictureUrl,
                          class: i([{ active: c.value === n }, `img`]),
                        },
                        null,
                        10,
                        ae,
                      )
                    ),
                  ),
                  128,
                )),
              ]),
              m(
                `form`,
                { class: `form`, onSubmit: (s[0] ||= y(() => {}, [`prevent`])) },
                [
                  a.id === void 0
                    ? (t(),
                      g(
                        `select`,
                        {
                          key: 0,
                          class: `form-item select`,
                          name: `model`,
                          value: c.value,
                          onChange: l,
                        },
                        [
                          (t(!0),
                          g(
                            w,
                            null,
                            E(
                              r($),
                              (e, n) => (
                                t(),
                                g(`option`, { key: e.name, value: n }, k(e.name), 9, se)
                              ),
                            ),
                            128,
                          )),
                        ],
                        40,
                        oe,
                      ))
                    : b(``, !0),
                  (s[2] ||= h(
                    `<select class="form-item select" name="address" data-v-08b7b545><option data-v-08b7b545>小鹏汽车广州新塘万达广场体验中心</option></select><input class="form-item input" placeholder="手机" name="phoneNumber" data-v-08b7b545><div data-v-08b7b545><input class="form-item input" placeholder="验证码" name="verificationCode" data-v-08b7b545><button class="btn-code" type="button" data-v-08b7b545>获取验证码</button></div><div class="privacy-wrapper" data-v-08b7b545><label data-v-08b7b545><input type="checkbox" name="privacy" data-v-08b7b545> 我已仔细阅读并同意 </label> 《 <a target="_blank" href="https://www.xiaopeng.com/content/4015.html" style="text-decoration:underline;" data-v-08b7b545> 小鹏汽车用户隐私政策 </a> 》 </div>`,
                    4,
                  )),
                  T(
                    A,
                    { class: `btn-submit`, color: `#fff`, arrow: `` },
                    { default: e(() => [...(s[1] ||= [d(`立即预约`, -1)])]), _: 1 },
                  ),
                ],
                32,
              ),
            ]),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-08b7b545`]],
  );
export { H as a, I as c, J as i, te as n, V as o, Y as r, L as s, ce as t };
