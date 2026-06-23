import {
  A as e,
  C as t,
  F as n,
  I as r,
  L as i,
  N as a,
  R as o,
  T as s,
  _ as c,
  b as l,
  f as u,
  g as d,
  h as f,
  m as p,
  p as m,
  t as h,
  u as g,
  v as _,
  w as v,
  y,
  z as b,
} from "./index-GtOZaCMe.js";
import { n as x } from "./Button-CtEyQpox.js";
import { n as S } from "./utils-DBq9pQq8.js";
import { c as C, n as w, r as T, s as E, t as D } from "./ReserveForm-CHZbEOeQ.js";
var O = [`innerHTML`],
  k = { class: `value` },
  A = { key: 0, class: `unit` },
  j = h(
    y({
      __name: `NameValueGroup`,
      props: { options: {}, darkTheme: { type: Boolean } },
      setup(e) {
        return (i, a) => (
          t(),
          f(
            `div`,
            { class: r([`name-value-group`, { dark: e.darkTheme }]) },
            [
              (t(!0),
              f(
                g,
                null,
                v(
                  e.options,
                  (e) => (
                    t(),
                    f(`div`, { key: e.name }, [
                      u(`div`, { class: `name`, innerHTML: e.name }, null, 8, O),
                      u(`div`, k, [
                        c(b(n(S)(e.value)) + ` `, 1),
                        e.unit ? (t(), f(`span`, A, b(e.unit), 1)) : p(``, !0),
                      ]),
                    ])
                  ),
                ),
                128,
              )),
            ],
            2,
          )
        );
      },
    }),
    [[`__scopeId`, `data-v-c6c9a949`]],
  ),
  M = { class: `card-swiper` },
  N = [`src`],
  P = [`src`],
  F = { class: `content-wrapper` },
  I = [`innerHTML`],
  L = [`innerHTML`],
  R = { key: 3, class: `descriptions` },
  z = h(
    y({
      __name: `CardSwiper`,
      props: { options: {} },
      emits: [`change`],
      setup(r, { emit: i }) {
        let o = i,
          s = a(),
          c = a(0);
        return (i, a) => (
          t(),
          f(`div`, M, [
            u(`div`, null, [
              _(
                n(E),
                {
                  card: ``,
                  ref_key: `swiperRef`,
                  ref: s,
                  duration: 1e3,
                  autoplay: !1,
                  onChange: (a[0] ||= (e) => {
                    ((c.value = e), o(`change`, e));
                  }),
                },
                {
                  default: e(() => [
                    (t(!0),
                    f(
                      g,
                      null,
                      v(
                        r.options,
                        (e, n) => (
                          t(),
                          f(
                            g,
                            { key: e.title },
                            [
                              e.videoUrl && n === c.value
                                ? (t(),
                                  f(
                                    `video`,
                                    { key: 0, src: e.videoUrl, autoplay: ``, muted: ``, loop: `` },
                                    null,
                                    8,
                                    N,
                                  ))
                                : (t(),
                                  f(`img`, { key: 1, src: e.pictureUrl, alt: `` }, null, 8, P)),
                              u(`div`, F, [
                                e.title
                                  ? (t(),
                                    f(
                                      `div`,
                                      { key: 0, class: `title`, innerHTML: e.title },
                                      null,
                                      8,
                                      I,
                                    ))
                                  : p(``, !0),
                                e.description
                                  ? (t(),
                                    f(
                                      `div`,
                                      { key: 1, class: `description`, innerHTML: e.description },
                                      null,
                                      8,
                                      L,
                                    ))
                                  : p(``, !0),
                                e.dataItems
                                  ? (t(),
                                    m(
                                      j,
                                      {
                                        key: 2,
                                        options: e.dataItems,
                                        style: { "justify-content": `center`, gap: `6.6rem` },
                                      },
                                      null,
                                      8,
                                      [`options`],
                                    ))
                                  : p(``, !0),
                                e.descriptions
                                  ? (t(),
                                    f(`div`, R, [
                                      (t(!0),
                                      f(
                                        g,
                                        null,
                                        v(
                                          e.descriptions,
                                          (e) => (
                                            t(),
                                            f(`div`, { class: `description-item`, key: e }, b(e), 1)
                                          ),
                                        ),
                                        128,
                                      )),
                                    ]))
                                  : p(``, !0),
                              ]),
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
              _(
                n(C),
                {
                  offset: `14%`,
                  "swiper-ref": s.value,
                  "left-visible": c.value > 0,
                  "right-visible": c.value < r.options.length - 1,
                },
                null,
                8,
                [`swiper-ref`, `left-visible`, `right-visible`],
              ),
            ]),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-d4cce852`]],
  ),
  B = [
    {
      title: `充电`,
      subtitle: `不止于快，让鹏友没有里程焦虑`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/components/app-download/app-download-pro-1.jpg`,
      href: `https://www.xiaopeng.com/charging.html`,
    },
    {
      title: `金融`,
      subtitle: `为你定制合适的购车金融方案`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/components/app-download/app-download-pro-2.jpg`,
      href: `https://www.xiaopeng.com/finance.html`,
    },
    {
      title: `门店`,
      subtitle: `就在你身边，呈现无限精彩`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/components/app-download/app-download-pro-3.jpg`,
      href: `https://www.xiaopeng.com/pengmetta.html`,
    },
    {
      title: `售后`,
      subtitle: `持续护航，用车无忧`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/components/app-download/app-download-pro-4.jpg`,
      href: `https://www.xiaopeng.com/customerservice.html`,
    },
  ],
  V = [`href`],
  H = { class: `content-wrapper` },
  U = { class: `title` },
  W = { class: `subtitle` },
  G = { class: `p3` },
  K = h(
    y({
      __name: `CarFooter`,
      props: { carId: {}, title: {}, subtitle: {}, overHeight: { type: Boolean, default: !0 } },
      setup(m) {
        let h = a(!1);
        return (a, y) => (
          t(),
          f(
            g,
            null,
            [
              _(D, i(l({ id: m.carId, title: m.title, subtitle: m.subtitle })), null, 16),
              _(
                T,
                { class: `p1`, columns: `2`, "item-width": `64.4rem`, gap: `3.2rem` },
                {
                  default: e(() => [
                    (t(!0),
                    f(
                      g,
                      null,
                      v(
                        n(B),
                        (e) => (
                          t(),
                          f(
                            `a`,
                            { key: e.title, href: e.href, target: `_blank` },
                            [
                              _(w, { src: e.src }, null, 8, [`src`]),
                              u(`div`, H, [
                                u(`div`, U, b(e.title), 1),
                                u(`div`, W, b(e.subtitle), 1),
                              ]),
                            ],
                            8,
                            V,
                          )
                        ),
                      ),
                      128,
                    )),
                  ]),
                  _: 1,
                },
              ),
              (y[1] ||= d(
                `<div class="p2" data-v-9e93d268><div class="wrapper" data-v-9e93d268><img alt="" src="https://s.xiaopeng.com/xp-fe/mainsite/2023/components/app-download/phone2.png" class="phone" data-v-9e93d268><div class="right" data-v-9e93d268><div class="content-wrapper" data-v-9e93d268><div data-v-9e93d268><div class="title" data-v-9e93d268>即刻下载小鹏APP</div><div class="subtitle" data-v-9e93d268>探索小鹏世界，更多精彩呈现</div></div><div class="info" data-v-9e93d268><p data-v-9e93d268>版本： Andorid 4.33.0/iOS 4.33.0</p><p style="margin-top:0.8rem;" data-v-9e93d268><a href="https://www.xiaopeng.com/help/privacy.html?currentContentId=4267" target="_blank" data-v-9e93d268> 隐私政策 </a> | <a href="https://www.xiaopeng.com/content/3867.html" target="_blank" data-v-9e93d268> 权限说明 </a> | <a href="https://dl.xiaopeng.com/xp-app/apk/gw32W/XP_MobileAPP_Android_gw32W.apk" target="_blank" data-v-9e93d268> 下载32位版本 </a></p></div></div><div class="code-wrapper" data-v-9e93d268><img src="https://s.xiaopeng.com/xp-fe/mainsite/2023/common/app-code.jpg" alt="" data-v-9e93d268></div></div></div></div>`,
                1,
              )),
              u(`div`, G, [
                u(
                  `div`,
                  { class: `content`, style: o({ maxHeight: h.value ? void 0 : `14.4rem` }) },
                  [s(a.$slots, `remarks`, {}, void 0, !0)],
                  4,
                ),
                m.overHeight
                  ? (t(),
                    f(
                      `div`,
                      {
                        key: 0,
                        class: `btn-showMore`,
                        onClick: (y[0] ||= (e) => (h.value = !h.value)),
                      },
                      [
                        c(b(h.value ? `收起` : `展开更多`) + ` `, 1),
                        _(x, { class: r([`icon`, { active: h.value }]) }, null, 8, [`class`]),
                      ],
                    ))
                  : p(``, !0),
              ]),
            ],
            64,
          )
        );
      },
    }),
    [[`__scopeId`, `data-v-9e93d268`]],
  );
export { z as n, j as r, K as t };
