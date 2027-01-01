import {
  C as e,
  F as t,
  L as n,
  M as r,
  O as i,
  P as a,
  R as o,
  S as s,
  T as c,
  _ as l,
  c as u,
  d,
  f,
  g as p,
  h as m,
  k as h,
  p as g,
  t as _,
  u as v,
  w as y,
} from "./index-BF8tOhzB.js";
import { t as b } from "./Button-B5xzKzdJ.js";
import { n as x, t as S } from "./usePageScrolled-ReG7cLru.js";
import { n as C } from "./utils-DBq9pQq8.js";
import { r as w } from "./CarFooter-MU35aq6j.js";
import { o as T, s as E } from "./ReserveForm-DJ8u5dX0.js";
var D = { class: `container` },
  O = { class: `main` },
  k = [`src`],
  A = [`src`],
  j = { class: `color-bar` },
  M = [`onClick`],
  N = [`src`],
  P = { class: `name` },
  F = _(
    l({
      __name: `ColorfulShowcase`,
      props: { id: {}, name: {}, title: {}, subtitle: {}, nameIconUrl: {}, options: {} },
      setup(n) {
        let i = r(0);
        return (r, a) => (
          s(),
          g(`div`, D, [
            p(T, { title: n.title, subtitle: n.subtitle }, null, 8, [`title`, `subtitle`]),
            v(`div`, O, [
              v(`img`, { src: n.nameIconUrl, class: `name-icon`, alt: `` }, null, 8, k),
              (s(!0),
              g(
                u,
                null,
                e(
                  n.options,
                  (e, n) => (
                    s(),
                    g(
                      `img`,
                      {
                        key: e.name,
                        src: e.pictureUrl,
                        class: t([{ active: n === i.value }, `car-img`]),
                        alt: ``,
                      },
                      null,
                      10,
                      A,
                    )
                  ),
                ),
                128,
              )),
            ]),
            v(`div`, j, [
              (s(!0),
              g(
                u,
                null,
                e(
                  n.options,
                  (e, n) => (
                    s(),
                    g(
                      `div`,
                      {
                        key: e.name,
                        class: t([`color-item`, { active: n === i.value }]),
                        onClick: (e) => (i.value = n),
                      },
                      [
                        v(`img`, { src: e.paneUrl, alt: ``, class: `img-pane` }, null, 8, N),
                        v(`span`, P, o(e.name), 1),
                      ],
                      10,
                      M,
                    )
                  ),
                ),
                128,
              )),
              p(
                b,
                { arrow: ``, class: `btn` },
                { default: h(() => [m(`定制我的` + o(n.name), 1)]), _: 1 },
              ),
            ]),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-3f04c10c`]],
  ),
  I = { class: `side` },
  L = { class: `name` },
  R = { class: `price` },
  z = { class: `side` },
  B = _(
    l({
      __name: `HeaderBar`,
      props: { id: {}, name: {}, price: {} },
      setup(e) {
        let n = S();
        return (r, i) => {
          let l = c(`RouterLink`);
          return (
            s(),
            g(
              `div`,
              { class: t([`header-bar`, { active: a(n) }]) },
              [
                v(`div`, I, [
                  p(
                    l,
                    { to: `/`, style: { display: `flex` } },
                    { default: h(() => [p(x, { class: `logo` })]), _: 1 },
                  ),
                  v(`div`, L, o(e.name), 1),
                  (i[0] ||= v(`div`, { class: `divider` }, null, -1)),
                  v(`div`, R, `全国建议零售价 ¥` + o(a(C)(e.price)) + ` 起`, 1),
                ]),
                v(`div`, z, [
                  p(
                    l,
                    { to: `/configurations/${e.id}`, class: `configuration` },
                    { default: h(() => [...(i[1] ||= [m(` 参数配置 `, -1)])]), _: 1 },
                    8,
                    [`to`],
                  ),
                  p(
                    b,
                    { class: `btn` },
                    { default: h(() => [...(i[2] ||= [m(`立即订购`, -1)])]), _: 1 },
                  ),
                  p(
                    b,
                    { class: `btn right` },
                    { default: h(() => [...(i[3] ||= [m(`预约试驾`, -1)])]), _: 1 },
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
  V = { class: `title-wrapper` },
  ee = [`onClick`],
  H = [`innerHTML`],
  U = _(
    l({
      __name: `TabsBar`,
      props: { options: {}, current: {}, darkTheme: { type: Boolean } },
      emits: [`change`],
      setup(n, { emit: r }) {
        let i = r;
        return (r, a) => (
          s(),
          g(
            `div`,
            { class: t([`tabs-bar`, { dark: n.darkTheme }]) },
            [
              v(`div`, V, [
                (s(!0),
                g(
                  u,
                  null,
                  e(
                    n.options,
                    (e, r) => (
                      s(),
                      g(
                        `div`,
                        {
                          class: t([`title`, { active: r === n.current }]),
                          key: e.title,
                          onClick: (e) => i(`change`, r),
                        },
                        o(e.title),
                        11,
                        ee,
                      )
                    ),
                  ),
                  128,
                )),
              ]),
              v(
                `div`,
                { class: `description`, innerHTML: n.options[n.current].description },
                null,
                8,
                H,
              ),
            ],
            2,
          )
        );
      },
    }),
    [[`__scopeId`, `data-v-7f2e8d63`]],
  ),
  W = `data:image/svg+xml,%3csvg%20width='48'%20height='48'%20viewBox='0%200%2048%2048'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3ccircle%20r='24'%20transform='matrix(-1%200%200%201%2024%2024)'%20fill='black'%20fill-opacity='0.3'/%3e%3cpath%20d='M17%2024.0069L25.6603%2015H29L20.353%2024.007L29%2033H25.6367L17%2024.0069Z'%20fill='white'/%3e%3c/svg%3e`,
  G = `data:image/svg+xml,%3csvg%20width='48'%20height='48'%20viewBox='0%200%2048%2048'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3ccircle%20cx='24'%20cy='24'%20r='24'%20fill='black'%20fill-opacity='0.3'/%3e%3cpath%20d='M31%2024.0069L22.3397%2015H19L27.647%2024.007L19%2033H22.3633L31%2024.0069Z'%20fill='white'/%3e%3c/svg%3e`;
function K({ current: e, count: t, isNext: n }) {
  return {
    toNext: function () {
      ((n.value = !0), e.value < t - 1 ? e.value++ : (e.value = 0));
    },
    toPrev: function () {
      ((n.value = !1), e.value > 0 ? e.value-- : (e.value = t - 1));
    },
    goTo: function (r) {
      r < 0 || r > t - 1 || ((n.value = r > e.value), (e.value = r));
    },
  };
}
var q = { class: `slide-swiper` },
  J = { class: `images-wrapper` },
  Y = [`src`],
  X = [`src`],
  Z = [`src`],
  Q = [`src`],
  $ = _(
    l({
      __name: `SlideSwiper`,
      props: { options: {} },
      setup(t) {
        let o = t,
          c = r(0),
          l = r(!0),
          d = (function (e) {
            let t = r(e.value),
              n = r(e.value);
            return (
              i(
                () => e.value,
                () => {
                  ((t.value = n.value), (n.value = e.value));
                },
              ),
              t
            );
          })(c),
          { toPrev: f, toNext: m, goTo: h } = K({ count: o.options.length, current: c, isNext: l }),
          _ = r(0);
        return (
          i(
            () => c.value,
            () => {
              function e() {
                _.value !== 0 && ((_.value += (l.value ? -1 : 1) * 4), requestAnimationFrame(e));
              }
              ((_.value = (l.value ? 1 : -1) * 100), e());
            },
          ),
          (r, i) => (
            s(),
            g(`div`, q, [
              v(`div`, J, [
                (s(!0),
                g(
                  u,
                  null,
                  e(
                    t.options,
                    (e, t) => (
                      s(),
                      g(
                        `div`,
                        {
                          class: `img-outer`,
                          style: n({
                            zIndex: t === c.value ? 3 : t === a(d) ? 2 : 1,
                            transform: t === c.value ? `translate3d(${_.value}%,0,0)` : `none`,
                          }),
                          key: e.title,
                        },
                        [
                          v(
                            `div`,
                            {
                              style: n([
                                { width: `100%`, height: `100%` },
                                {
                                  transform:
                                    t === c.value ? `translate3d(${-_.value}%,0,0)` : `none`,
                                },
                              ]),
                            },
                            [
                              e.src.endsWith(`.mp4`)
                                ? (s(),
                                  g(
                                    `video`,
                                    { key: 0, src: e.src, autoplay: ``, muted: ``, loop: `` },
                                    null,
                                    8,
                                    Y,
                                  ))
                                : (s(), g(`img`, { key: 1, src: e.src, alt: `` }, null, 8, X)),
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
                v(
                  `img`,
                  {
                    src: a(W),
                    alt: ``,
                    class: `btn left`,
                    onClick: (i[0] ||= (...e) => a(f) && a(f)(...e)),
                  },
                  null,
                  8,
                  Z,
                ),
                v(
                  `img`,
                  {
                    src: a(G),
                    alt: ``,
                    class: `btn right`,
                    onClick: (i[1] ||= (...e) => a(m) && a(m)(...e)),
                  },
                  null,
                  8,
                  Q,
                ),
              ]),
              p(U, { options: t.options, current: c.value, onChange: a(h) }, null, 8, [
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
  te = { class: `endurance-bottom-bar` },
  ne = { class: `right` },
  re = _(
    l({
      __name: `EnduranceBottomBar`,
      props: { id: {}, name: {}, options: {} },
      setup(e) {
        return (t, n) => {
          let r = c(`RouterLink`);
          return (
            s(),
            g(`div`, te, [
              e.options
                ? (s(), d(w, { key: 0, options: e.options, class: `left` }, null, 8, [`options`]))
                : f(``, !0),
              v(`div`, ne, [
                p(
                  r,
                  { to: `/configurations/${e.id}` },
                  {
                    default: h(() => [
                      p(
                        b,
                        { arrow: ``, color: `#fff`, "arrow-color": `#fff` },
                        { default: h(() => [m(o(e.name) + `配置表`, 1)]), _: 1 },
                      ),
                    ]),
                    _: 1,
                  },
                  8,
                  [`to`],
                ),
                p(
                  b,
                  { arrow: ``, class: `btn-right` },
                  { default: h(() => [...(n[0] ||= [m(`里程计算器`, -1)])]), _: 1 },
                ),
              ]),
            ])
          );
        };
      },
    }),
    [[`__scopeId`, `data-v-6493c48a`]],
  ),
  ie = { class: `tabs-swiper` },
  ae = { class: `title` },
  oe = [`src`],
  se = [`src`],
  ce = _(
    l({
      __name: `TabsSwiper`,
      props: { options: {} },
      setup(t) {
        let n = r(0),
          i = r();
        function o(e) {
          ((n.value = e), i.value.goTo(e));
        }
        return (r, c) => (
          s(),
          g(`div`, ie, [
            v(`div`, ae, [y(r.$slots, `title`, {}, void 0, !0)]),
            p(
              a(E),
              { ref_key: `swiperRef`, ref: i, autoplay: !1, onChange: o },
              {
                default: h(() => [
                  (s(!0),
                  g(
                    u,
                    null,
                    e(
                      t.options,
                      (e) => (
                        s(),
                        g(
                          u,
                          { key: e.title },
                          [
                            e.src.endsWith(`.mp4`)
                              ? (s(),
                                g(
                                  `video`,
                                  { key: 0, src: e.src, autoplay: ``, muted: ``, loop: `` },
                                  null,
                                  8,
                                  oe,
                                ))
                              : (s(), g(`img`, { key: 1, src: e.src, alt: `` }, null, 8, se)),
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
            p(
              U,
              {
                class: `tabs-bar`,
                "dark-theme": ``,
                current: n.value,
                options: t.options,
                onChange: o,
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
export { F as a, B as i, re as n, $ as r, ce as t };
