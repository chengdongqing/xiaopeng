import {
  A as e,
  C as t,
  E as n,
  F as r,
  I as i,
  N as a,
  R as o,
  T as s,
  _ as c,
  f as l,
  h as u,
  k as d,
  m as f,
  p,
  t as m,
  u as h,
  v as g,
  w as _,
  y as v,
  z as y,
} from "./index-GtOZaCMe.js";
import { t as b } from "./Button-CtEyQpox.js";
import { n as x, t as ee } from "./usePageScrolled-CXRtMBvh.js";
import { n as S } from "./utils-DBq9pQq8.js";
import { r as C } from "./CarFooter-CmQ40H3U.js";
import { o as w, s as T } from "./ReserveForm-CHZbEOeQ.js";
var E = { class: `container` },
  D = { class: `main` },
  O = [`src`],
  k = [`src`],
  A = { class: `color-bar` },
  j = [`onClick`],
  M = [`src`],
  N = { class: `name` },
  P = m(
    v({
      __name: `ColorfulShowcase`,
      props: { id: {}, name: {}, title: {}, subtitle: {}, nameIconUrl: {}, options: {} },
      setup(n) {
        let r = a(0);
        return (a, o) => (
          t(),
          u(`div`, E, [
            g(w, { title: n.title, subtitle: n.subtitle }, null, 8, [`title`, `subtitle`]),
            l(`div`, D, [
              l(`img`, { src: n.nameIconUrl, class: `name-icon`, alt: `` }, null, 8, O),
              (t(!0),
              u(
                h,
                null,
                _(
                  n.options,
                  (e, n) => (
                    t(),
                    u(
                      `img`,
                      {
                        key: e.name,
                        src: e.pictureUrl,
                        class: i([{ active: n === r.value }, `car-img`]),
                        alt: ``,
                      },
                      null,
                      10,
                      k,
                    )
                  ),
                ),
                128,
              )),
            ]),
            l(`div`, A, [
              (t(!0),
              u(
                h,
                null,
                _(
                  n.options,
                  (e, n) => (
                    t(),
                    u(
                      `div`,
                      {
                        key: e.name,
                        class: i([`color-item`, { active: n === r.value }]),
                        onClick: (e) => (r.value = n),
                      },
                      [
                        l(`img`, { src: e.paneUrl, alt: ``, class: `img-pane` }, null, 8, M),
                        l(`span`, N, y(e.name), 1),
                      ],
                      10,
                      j,
                    )
                  ),
                ),
                128,
              )),
              g(
                b,
                { arrow: ``, class: `btn` },
                { default: e(() => [c(`定制我的` + y(n.name), 1)]), _: 1 },
              ),
            ]),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-3f04c10c`]],
  ),
  F = { class: `side` },
  I = { class: `name` },
  L = { class: `price` },
  R = { class: `side` },
  z = m(
    v({
      __name: `HeaderBar`,
      props: { id: {}, name: {}, price: {} },
      setup(a) {
        let o = ee();
        return (s, d) => {
          let f = n(`RouterLink`);
          return (
            t(),
            u(
              `div`,
              { class: i([`header-bar`, { active: r(o) }]) },
              [
                l(`div`, F, [
                  g(
                    f,
                    { to: `/`, style: { display: `flex` } },
                    { default: e(() => [g(x, { class: `logo` })]), _: 1 },
                  ),
                  l(`div`, I, y(a.name), 1),
                  (d[0] ||= l(`div`, { class: `divider` }, null, -1)),
                  l(`div`, L, `全国建议零售价 ¥` + y(r(S)(a.price)) + ` 起`, 1),
                ]),
                l(`div`, R, [
                  g(
                    f,
                    { to: `/configurations/${a.id}`, class: `configuration` },
                    { default: e(() => [...(d[1] ||= [c(` 参数配置 `, -1)])]), _: 1 },
                    8,
                    [`to`],
                  ),
                  g(
                    b,
                    { class: `btn` },
                    { default: e(() => [...(d[2] ||= [c(`立即订购`, -1)])]), _: 1 },
                  ),
                  g(
                    b,
                    { class: `btn right` },
                    { default: e(() => [...(d[3] ||= [c(`预约试驾`, -1)])]), _: 1 },
                  ),
                ]),
              ],
              2,
            )
          );
        };
      },
    }),
    [[`__scopeId`, `data-v-e4c052e5`]],
  ),
  B = { class: `title-wrapper` },
  V = [`onClick`],
  te = [`innerHTML`],
  H = m(
    v({
      __name: `TabsBar`,
      props: { options: {}, current: {}, darkTheme: { type: Boolean } },
      emits: [`change`],
      setup(e, { emit: n }) {
        let r = n;
        return (n, a) => (
          t(),
          u(
            `div`,
            { class: i([`tabs-bar`, { dark: e.darkTheme }]) },
            [
              l(`div`, B, [
                (t(!0),
                u(
                  h,
                  null,
                  _(
                    e.options,
                    (n, a) => (
                      t(),
                      u(
                        `div`,
                        {
                          class: i([`title`, { active: a === e.current }]),
                          key: n.title,
                          onClick: (e) => r(`change`, a),
                        },
                        y(n.title),
                        11,
                        V,
                      )
                    ),
                  ),
                  128,
                )),
              ]),
              l(
                `div`,
                { class: `description`, innerHTML: e.options[e.current].description },
                null,
                8,
                te,
              ),
            ],
            2,
          )
        );
      },
    }),
    [[`__scopeId`, `data-v-7f2e8d63`]],
  );
function U(e) {
  let t = a(e.value),
    n = a(e.value);
  return (
    d(
      () => e.value,
      () => {
        ((t.value = n.value), (n.value = e.value));
      },
    ),
    t
  );
}
var W = `data:image/svg+xml,%3csvg%20width='48'%20height='48'%20viewBox='0%200%2048%2048'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3ccircle%20r='24'%20transform='matrix(-1%200%200%201%2024%2024)'%20fill='black'%20fill-opacity='0.3'/%3e%3cpath%20d='M17%2024.0069L25.6603%2015H29L20.353%2024.007L29%2033H25.6367L17%2024.0069Z'%20fill='white'/%3e%3c/svg%3e`,
  G = `data:image/svg+xml,%3csvg%20width='48'%20height='48'%20viewBox='0%200%2048%2048'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3ccircle%20cx='24'%20cy='24'%20r='24'%20fill='black'%20fill-opacity='0.3'/%3e%3cpath%20d='M31%2024.0069L22.3397%2015H19L27.647%2024.007L19%2033H22.3633L31%2024.0069Z'%20fill='white'/%3e%3c/svg%3e`;
function K({ current: e, count: t, isNext: n }) {
  function r() {
    ((n.value = !0), e.value < t - 1 ? e.value++ : (e.value = 0));
  }
  function i() {
    ((n.value = !1), e.value > 0 ? e.value-- : (e.value = t - 1));
  }
  function a(r) {
    r < 0 || r > t - 1 || ((n.value = r > e.value), (e.value = r));
  }
  return { toNext: r, toPrev: i, goTo: a };
}
var q = { class: `slide-swiper` },
  J = { class: `images-wrapper` },
  Y = [`src`],
  X = [`src`],
  Z = [`src`],
  Q = [`src`],
  ne = m(
    v({
      __name: `SlideSwiper`,
      props: { options: {} },
      setup(e) {
        let n = e,
          i = a(0),
          s = a(!0),
          c = U(i),
          { toPrev: f, toNext: p, goTo: m } = K({ count: n.options.length, current: i, isNext: s }),
          v = a(0);
        return (
          d(
            () => i.value,
            () => {
              function e() {
                v.value !== 0 && ((v.value += (s.value ? -1 : 1) * 4), requestAnimationFrame(e));
              }
              ((v.value = (s.value ? 1 : -1) * 100), e());
            },
          ),
          (n, a) => (
            t(),
            u(`div`, q, [
              l(`div`, J, [
                (t(!0),
                u(
                  h,
                  null,
                  _(
                    e.options,
                    (e, n) => (
                      t(),
                      u(
                        `div`,
                        {
                          class: `img-outer`,
                          style: o({
                            zIndex: n === i.value ? 3 : n === r(c) ? 2 : 1,
                            transform: n === i.value ? `translate3d(${v.value}%,0,0)` : `none`,
                          }),
                          key: e.title,
                        },
                        [
                          l(
                            `div`,
                            {
                              style: o([
                                { width: `100%`, height: `100%` },
                                {
                                  transform:
                                    n === i.value ? `translate3d(${-v.value}%,0,0)` : `none`,
                                },
                              ]),
                            },
                            [
                              e.src.endsWith(`.mp4`)
                                ? (t(),
                                  u(
                                    `video`,
                                    { key: 0, src: e.src, autoplay: ``, muted: ``, loop: `` },
                                    null,
                                    8,
                                    Y,
                                  ))
                                : (t(), u(`img`, { key: 1, src: e.src, alt: `` }, null, 8, X)),
                            ],
                            4,
                          ),
                        ],
                        4,
                      )
                    ),
                  ),
                  128,
                )),
                l(
                  `img`,
                  {
                    src: r(W),
                    alt: ``,
                    class: `btn left`,
                    onClick: (a[0] ||= (...e) => r(f) && r(f)(...e)),
                  },
                  null,
                  8,
                  Z,
                ),
                l(
                  `img`,
                  {
                    src: r(G),
                    alt: ``,
                    class: `btn right`,
                    onClick: (a[1] ||= (...e) => r(p) && r(p)(...e)),
                  },
                  null,
                  8,
                  Q,
                ),
              ]),
              g(H, { options: e.options, current: i.value, onChange: r(m) }, null, 8, [
                `options`,
                `current`,
                `onChange`,
              ]),
            ])
          )
        );
      },
    }),
    [[`__scopeId`, `data-v-66b4baa0`]],
  ),
  re = { class: `endurance-bottom-bar` },
  ie = { class: `right` },
  ae = m(
    v({
      __name: `EnduranceBottomBar`,
      props: { id: {}, name: {}, options: {} },
      setup(r) {
        return (i, a) => {
          let o = n(`RouterLink`);
          return (
            t(),
            u(`div`, re, [
              r.options
                ? (t(), p(C, { key: 0, options: r.options, class: `left` }, null, 8, [`options`]))
                : f(``, !0),
              l(`div`, ie, [
                g(
                  o,
                  { to: `/configurations/${r.id}` },
                  {
                    default: e(() => [
                      g(
                        b,
                        { arrow: ``, color: `#fff`, "arrow-color": `#fff` },
                        { default: e(() => [c(y(r.name) + `配置表`, 1)]), _: 1 },
                      ),
                    ]),
                    _: 1,
                  },
                  8,
                  [`to`],
                ),
                g(
                  b,
                  { arrow: ``, class: `btn-right` },
                  { default: e(() => [...(a[0] ||= [c(`里程计算器`, -1)])]), _: 1 },
                ),
              ]),
            ])
          );
        };
      },
    }),
    [[`__scopeId`, `data-v-6493c48a`]],
  ),
  oe = { class: `tabs-swiper` },
  $ = { class: `title` },
  se = [`src`],
  ce = [`src`],
  le = m(
    v({
      __name: `TabsSwiper`,
      props: { options: {} },
      setup(n) {
        let i = a(0),
          o = a();
        function c(e) {
          ((i.value = e), o.value.goTo(e));
        }
        return (a, d) => (
          t(),
          u(`div`, oe, [
            l(`div`, $, [s(a.$slots, `title`, {}, void 0, !0)]),
            g(
              r(T),
              { ref_key: `swiperRef`, ref: o, autoplay: !1, onChange: c },
              {
                default: e(() => [
                  (t(!0),
                  u(
                    h,
                    null,
                    _(
                      n.options,
                      (e) => (
                        t(),
                        u(
                          h,
                          { key: e.title },
                          [
                            e.src.endsWith(`.mp4`)
                              ? (t(),
                                u(
                                  `video`,
                                  { key: 0, src: e.src, autoplay: ``, muted: ``, loop: `` },
                                  null,
                                  8,
                                  se,
                                ))
                              : (t(), u(`img`, { key: 1, src: e.src, alt: `` }, null, 8, ce)),
                          ],
                          64,
                        )
                      ),
                    ),
                    128,
                  )),
                ]),
                _: 1,
              },
              512,
            ),
            g(
              H,
              {
                class: `tabs-bar`,
                "dark-theme": ``,
                current: i.value,
                options: n.options,
                onChange: c,
              },
              null,
              8,
              [`current`, `options`],
            ),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-556b3bd1`]],
  );
export { P as a, z as i, ae as n, ne as r, le as t };
