import {
  A as e,
  C as t,
  D as n,
  E as r,
  F as i,
  L as a,
  M as o,
  O as s,
  P as c,
  R as l,
  S as u,
  _ as d,
  b as f,
  c as p,
  d as m,
  f as h,
  g,
  h as _,
  i as v,
  j as y,
  k as b,
  l as x,
  m as S,
  o as C,
  p as w,
  s as T,
  t as E,
  u as D,
  w as O,
  x as k,
} from "./index-BF8tOhzB.js";
import { t as A } from "./Button-B5xzKzdJ.js";
import { n as j } from "./X-D76mCono.js";
function M(e) {
  let t = y({ width: 0, height: 0 });
  function n() {
    if (!e.value) return;
    let { width: n, height: r } = e.value.getBoundingClientRect();
    ((t.width = n), (t.height = r));
  }
  return (
    f(() => {
      (n(), window.addEventListener(`resize`, n));
    }),
    k(() => {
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
  return (
    f(() => {
      r();
    }),
    k(() => {
      clearInterval(n);
    }),
    {
      startPlay: r,
      pausePlay: i,
      resetPlay: function () {
        (i(), r());
      },
    }
  );
}
function P({ current: e, count: t, isNext: n }, r) {
  return {
    toNext: function (i = !0) {
      (i && r(), (n.value = !0), (e.value = (e.value + 1) % t));
    },
    toPrev: function (i = !0) {
      (i && r(), (n.value = !1), (e.value = (e.value - 1 + t) % t));
    },
    goTo: function (i) {
      i < 0 || i > t - 1 || (r(), (n.value = i > e.value), (e.value = i));
    },
  };
}
var F = [`onClick`],
  I = E(
    d({
      __name: `Swiper`,
      props: {
        autoplay: { type: Boolean, default: !0 },
        interval: { default: 3e3 },
        duration: { default: 300 },
        cardDuration: {},
        card: { type: Boolean },
        scale: { default: 0.6 },
        pauseOnHover: { type: Boolean, default: !0 },
      },
      emits: [`change`],
      setup(e, { expose: l, emit: d }) {
        v((e) => ({ v74f31e87: h.value, ebdf8792: g.value }));
        let f = e,
          h = x(() => `${f.duration}ms`),
          g = x(() => `${f.cardDuration ?? 300}ms`),
          _ = o(0),
          y = o(!0),
          b = o(),
          S = n().default?.()[0].children || [],
          C = S.length,
          T = M(b),
          E = x(() => {
            if (!b.value) return 0;
            let e = (T.width * C * (f.card ? f.scale : 1)) / C,
              t = -(e * _.value);
            return f.card ? t + e * 0.333 : t;
          }),
          O = d;
        s(_, (e) => {
          O(`change`, e);
        });
        let { toNext: k, toPrev: A, goTo: j } = P({ current: _, count: C, isNext: y }, () => R()),
          { startPlay: I, pausePlay: L, resetPlay: R } = N(f, k);
        return (
          l({ toNext: k, toPrev: A, goTo: j }),
          (n, o) => (
            u(),
            w(
              `div`,
              {
                class: `swiper`,
                onMouseenter: (o[0] ||= (t) => e.pauseOnHover && c(L)()),
                onMouseleave: (o[1] ||= (t) => e.pauseOnHover && c(I)()),
              },
              [
                D(
                  `div`,
                  {
                    ref_key: `containerRef`,
                    ref: b,
                    class: `swiper-container`,
                    style: a({ transform: `translate3d(${E.value}px, 0, 0)` }),
                  },
                  [
                    (u(!0),
                    w(
                      p,
                      null,
                      t(
                        c(S),
                        (t, n) => (
                          u(),
                          w(
                            `div`,
                            {
                              key: n,
                              style: a({ width: `${e.card ? (e.scale ?? 1) * 100 : 100}%` }),
                              class: i([{ card: e.card, active: n === _.value }, `swiper-item`]),
                              onClick: (t) => e.card && n !== _.value && c(j)(n),
                            },
                            [(u(), m(r(t)))],
                            14,
                            F,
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
    [[`__scopeId`, `data-v-d483048f`]],
  ),
  L = E(
    d({
      __name: `SwiperButtons`,
      props: {
        swiperRef: {},
        offset: { default: `5%` },
        leftVisible: { type: Boolean, default: !0 },
        rightVisible: { type: Boolean, default: !0 },
      },
      setup(t) {
        return (
          v((e) => ({ v4b7834f8: t.offset })),
          (n, r) => (
            u(),
            w(
              p,
              null,
              [
                e(
                  D(
                    `button`,
                    {
                      type: `button`,
                      "aria-label": `上一张`,
                      class: `swiper-btn left`,
                      onClick: (r[0] ||= (e) => t.swiperRef?.toPrev()),
                    },
                    null,
                    512,
                  ),
                  [[C, t.leftVisible]],
                ),
                e(
                  D(
                    `button`,
                    {
                      type: `button`,
                      "aria-label": `下一张`,
                      class: `swiper-btn right`,
                      onClick: (r[1] ||= (e) => t.swiperRef?.toNext()),
                    },
                    null,
                    512,
                  ),
                  [[C, t.rightVisible]],
                ),
              ],
              64,
            )
          )
        );
      },
    }),
    [[`__scopeId`, `data-v-337f449e`]],
  ),
  R = I,
  z = { class: `title-bar` },
  ee = [`innerHTML`],
  te = [`innerHTML`],
  B = E(
    d({
      __name: `TitleBar`,
      props: { title: {}, subtitle: {}, color: {} },
      setup(e) {
        return (t, n) => (
          u(),
          w(`div`, z, [
            D(
              `div`,
              { class: `title`, style: a({ color: e.color }), innerHTML: e.title },
              null,
              12,
              ee,
            ),
            e.subtitle
              ? (u(),
                w(
                  `div`,
                  {
                    key: 0,
                    class: `subtitle`,
                    style: a({ color: e.color }),
                    innerHTML: e.subtitle,
                  },
                  null,
                  12,
                  te,
                ))
              : h(``, !0),
            O(t.$slots, `default`, {}, void 0, !0),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-0be6c2ed`]],
  ),
  V = new Set(),
  H = 0;
function U() {
  H ||= requestAnimationFrame(() => {
    H = 0;
    for (let e of V) e();
  });
}
function W(e, t, n, r = 70, i = 0.7) {
  let a = Math.min(1, Math.max(0, (t - e) / Math.max(1, n * i))),
    o = a * a * (3 - 2 * a);
  return r + (100 - r) * o;
}
function G(e, t = 70, n = 0.7) {
  let r = o(t),
    i,
    a,
    s;
  function c() {
    if (!e.value) return;
    if (a?.matches) {
      r.value = 100;
      return;
    }
    let { top: i, height: o } = e.value.getBoundingClientRect();
    r.value = W(i, window.innerHeight, o, t, n);
  }
  return (
    f(() => {
      ((a = window.matchMedia(`(prefers-reduced-motion: reduce)`)),
        a.addEventListener(`change`, U),
        (i = (function (e) {
          return (
            V.size ||
              (window.addEventListener(`scroll`, U, { passive: !0 }),
              window.addEventListener(`resize`, U)),
            V.add(e),
            () => {
              (V.delete(e),
                V.size ||
                  (window.removeEventListener(`scroll`, U),
                  window.removeEventListener(`resize`, U),
                  cancelAnimationFrame(H),
                  (H = 0)));
            }
          );
        })(c)),
        e.value && typeof ResizeObserver < `u` && ((s = new ResizeObserver(U)), s.observe(e.value)),
        c());
    }),
    k(() => {
      (i?.(), a?.removeEventListener(`change`, U), s?.disconnect());
    }),
    r
  );
}
var K = [`src`],
  q = [`src`],
  J = [`innerHTML`],
  Y = [`innerHTML`],
  X = E(
    d({
      __name: `ShrinkableBanner`,
      props: { title: {}, subtitle: {}, src: {}, videoUrl: {}, static: { type: Boolean } },
      setup(e) {
        let t = e,
          n = o(),
          r = t.static ? o(100) : G(n),
          i = x(() => Math.max(0, Math.min(1, (r.value - 70) / 30)));
        return (t, o) => (
          u(),
          w(
            `div`,
            { class: `shrinkable-banner`, ref_key: `containerRef`, ref: n },
            [
              D(
                `div`,
                { class: `background-wrapper`, style: a({ transform: `scale(${c(r) / 100})` }) },
                [
                  e.src.endsWith(`.mp4`)
                    ? (u(),
                      w(
                        `video`,
                        { key: 0, src: e.src, autoplay: ``, muted: ``, loop: `` },
                        null,
                        8,
                        K,
                      ))
                    : (u(), w(`img`, { key: 1, src: e.src, alt: `` }, null, 8, q)),
                ],
                4,
              ),
              D(
                `div`,
                {
                  class: `content-wrapper`,
                  style: a({ transform: `translate3d(0, ${(100 - c(r)) / 2}vh, 0)` }),
                },
                [
                  e.title
                    ? (u(),
                      w(
                        `div`,
                        {
                          key: 0,
                          class: `title`,
                          style: a({
                            transform: `translate3d(0, ${100 - c(r)}px, 0)`,
                            opacity: c(r) / 100,
                          }),
                          innerHTML: e.title,
                        },
                        null,
                        12,
                        J,
                      ))
                    : h(``, !0),
                  e.subtitle
                    ? (u(),
                      w(
                        `div`,
                        {
                          key: 1,
                          class: `subtitle`,
                          style: a({
                            transform: `translate3d(0, ${400 - c(r) * 4}px, 0)`,
                            opacity: 0.4 + i.value * 0.6,
                          }),
                          innerHTML: e.subtitle,
                        },
                        null,
                        12,
                        Y,
                      ))
                    : h(``, !0),
                  D(
                    `div`,
                    {
                      class: `more`,
                      style: a({
                        transform: `translate3d(0, ${800 - c(r) * 8}px, 0)`,
                        opacity: 0.1 + i.value * 0.9,
                      }),
                    },
                    [O(t.$slots, `more`, {}, void 0, !0)],
                    4,
                  ),
                ],
                4,
              ),
              e.videoUrl
                ? (u(), m(j, { key: 0, "video-url": e.videoUrl }, null, 8, [`video-url`]))
                : h(``, !0),
            ],
            512,
          )
        );
      },
    }),
    [[`__scopeId`, `data-v-ee38ea70`]],
  ),
  Z = d({
    __name: `Grid`,
    props: { columns: {}, itemWidth: {}, gap: {} },
    setup(e) {
      return (t, n) => (
        u(),
        w(
          `div`,
          {
            style: a({
              display: `grid`,
              justifyContent: `center`,
              gridTemplateColumns: `repeat(${e.columns}, ${e.itemWidth || `1fr`})`,
              gap: e.gap,
            }),
          },
          [O(t.$slots, `default`)],
          4,
        )
      );
    },
  }),
  ne = { class: `img-wrapper` },
  re = [`src`],
  ie = [`src`, `alt`],
  ae = E(
    d({
      __name: `ScalableImage`,
      props: { src: {}, alt: {}, scale: { default: 1.2 } },
      setup(e) {
        return (
          v((t) => ({ c363f5f2: e.scale })),
          (t, n) => (
            u(),
            w(`div`, ne, [
              e.src.endsWith(`.mp4`)
                ? (u(),
                  w(
                    `video`,
                    { key: 0, src: e.src, autoplay: ``, muted: ``, loop: `` },
                    null,
                    8,
                    re,
                  ))
                : (u(), w(`img`, { key: 1, src: e.src, alt: e.alt }, null, 8, ie)),
            ])
          )
        );
      },
    }),
    [[`__scopeId`, `data-v-3c404335`]],
  ),
  Q = [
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
  oe = { class: `container` },
  $ = { class: `main` },
  se = { class: `images-wrapper` },
  ce = [`alt`, `src`],
  le = [`value`],
  ue = [`value`],
  de = E(
    d({
      __name: `ReserveForm`,
      props: {
        id: {},
        title: { default: `预约试驾` },
        subtitle: { default: `试乘试驾小鹏汽车，真实体验小鹏产品及服务` },
      },
      setup(e) {
        let n = e,
          r = Q.findIndex((e) => e.id === n.id),
          a = o(r > -1 ? r : 0);
        function s(e) {
          a.value = Number(e.target?.value);
        }
        return (r, o) => (
          u(),
          w(`div`, oe, [
            g(B, { title: e.title, subtitle: e.subtitle }, null, 8, [`title`, `subtitle`]),
            D(`div`, $, [
              D(`div`, se, [
                (u(!0),
                w(
                  p,
                  null,
                  t(
                    c(Q),
                    (e, t) => (
                      u(),
                      w(
                        `img`,
                        {
                          key: e.name,
                          alt: e.name,
                          src: e.pictureUrl,
                          class: i([{ active: a.value === t }, `img`]),
                        },
                        null,
                        10,
                        ce,
                      )
                    ),
                  ),
                  128,
                )),
              ]),
              D(
                `form`,
                { class: `form`, onSubmit: (o[0] ||= T(() => {}, [`prevent`])) },
                [
                  n.id === void 0
                    ? (u(),
                      w(
                        `select`,
                        {
                          key: 0,
                          class: `form-item select`,
                          name: `model`,
                          value: a.value,
                          onChange: s,
                        },
                        [
                          (u(!0),
                          w(
                            p,
                            null,
                            t(
                              c(Q),
                              (e, t) => (
                                u(),
                                w(`option`, { key: e.name, value: t }, l(e.name), 9, ue)
                              ),
                            ),
                            128,
                          )),
                        ],
                        40,
                        le,
                      ))
                    : h(``, !0),
                  (o[2] ||= S(
                    `<select class="form-item select" name="address" data-v-08b7b545><option data-v-08b7b545>小鹏汽车广州新塘万达广场体验中心</option></select><input class="form-item input" placeholder="手机" name="phoneNumber" data-v-08b7b545><div data-v-08b7b545><input class="form-item input" placeholder="验证码" name="verificationCode" data-v-08b7b545><button class="btn-code" type="button" data-v-08b7b545>获取验证码</button></div><div class="privacy-wrapper" data-v-08b7b545><label data-v-08b7b545><input type="checkbox" name="privacy" data-v-08b7b545> 我已仔细阅读并同意 </label> 《 <a target="_blank" href="https://www.xiaopeng.com/content/4015.html" style="text-decoration:underline;" data-v-08b7b545> 小鹏汽车用户隐私政策 </a> 》 </div>`,
                    4,
                  )),
                  g(
                    A,
                    { class: `btn-submit`, color: `#fff`, arrow: `` },
                    { default: b(() => [...(o[1] ||= [_(`立即预约`, -1)])]), _: 1 },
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
export { W as a, L as c, X as i, ae as n, B as o, Z as r, R as s, de as t };
