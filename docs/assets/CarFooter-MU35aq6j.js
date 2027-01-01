import {
  C as e,
  F as t,
  I as n,
  L as r,
  M as i,
  P as a,
  R as o,
  S as s,
  _ as c,
  c as l,
  d as u,
  f as d,
  g as f,
  h as p,
  k as m,
  m as h,
  p as g,
  t as _,
  u as v,
  v as y,
  w as b,
} from "./index-BF8tOhzB.js";
import { n as x } from "./Button-B5xzKzdJ.js";
import { n as S } from "./utils-DBq9pQq8.js";
import { c as C, n as w, r as T, s as E, t as D } from "./ReserveForm-DJ8u5dX0.js";
var O = [`innerHTML`],
  k = { class: `value` },
  A = { key: 0, class: `unit` },
  j = _(
    c({
      __name: `NameValueGroup`,
      props: { options: {}, darkTheme: { type: Boolean } },
      setup(n) {
        return (r, i) => (
          s(),
          g(
            `div`,
            { class: t([`name-value-group`, { dark: n.darkTheme }]) },
            [
              (s(!0),
              g(
                l,
                null,
                e(
                  n.options,
                  (e) => (
                    s(),
                    g(`div`, { key: e.name }, [
                      v(`div`, { class: `name`, innerHTML: e.name }, null, 8, O),
                      v(`div`, k, [
                        p(o(a(S)(e.value)) + ` `, 1),
                        e.unit ? (s(), g(`span`, A, o(e.unit), 1)) : d(``, !0),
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
  z = _(
    c({
      __name: `CardSwiper`,
      props: { duration: {}, options: {} },
      emits: [`change`],
      setup(t, { emit: n }) {
        let r = n,
          c = i(),
          p = i(0);
        return (n, i) => (
          s(),
          g(`div`, M, [
            v(`div`, null, [
              f(
                a(E),
                {
                  card: ``,
                  ref_key: `swiperRef`,
                  ref: c,
                  duration: t.duration ?? 1e3,
                  "card-duration": t.duration ?? 300,
                  autoplay: !1,
                  onChange: (i[0] ||= (e) => {
                    ((p.value = e), r(`change`, e));
                  }),
                },
                {
                  default: m(() => [
                    (s(!0),
                    g(
                      l,
                      null,
                      e(
                        t.options,
                        (t, n) => (
                          s(),
                          g(
                            l,
                            { key: t.pictureUrl },
                            [
                              t.videoUrl && n === p.value
                                ? (s(),
                                  g(
                                    `video`,
                                    { key: 0, src: t.videoUrl, autoplay: ``, muted: ``, loop: `` },
                                    null,
                                    8,
                                    N,
                                  ))
                                : (s(),
                                  g(`img`, { key: 1, src: t.pictureUrl, alt: `` }, null, 8, P)),
                              v(`div`, F, [
                                t.title
                                  ? (s(),
                                    g(
                                      `div`,
                                      { key: 0, class: `title`, innerHTML: t.title },
                                      null,
                                      8,
                                      I,
                                    ))
                                  : d(``, !0),
                                t.description
                                  ? (s(),
                                    g(
                                      `div`,
                                      { key: 1, class: `description`, innerHTML: t.description },
                                      null,
                                      8,
                                      L,
                                    ))
                                  : d(``, !0),
                                t.dataItems
                                  ? (s(),
                                    u(
                                      j,
                                      {
                                        key: 2,
                                        options: t.dataItems,
                                        style: { "justify-content": `center`, gap: `6.6rem` },
                                      },
                                      null,
                                      8,
                                      [`options`],
                                    ))
                                  : d(``, !0),
                                t.descriptions
                                  ? (s(),
                                    g(`div`, R, [
                                      (s(!0),
                                      g(
                                        l,
                                        null,
                                        e(
                                          t.descriptions,
                                          (e) => (
                                            s(),
                                            g(`div`, { class: `description-item`, key: e }, o(e), 1)
                                          ),
                                        ),
                                        128,
                                      )),
                                    ]))
                                  : d(``, !0),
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
                8,
                [`duration`, `card-duration`],
              ),
              f(
                a(C),
                {
                  offset: `14%`,
                  "swiper-ref": c.value,
                  "left-visible": p.value > 0,
                  "right-visible": p.value < t.options.length - 1,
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
    [[`__scopeId`, `data-v-b760a64e`]],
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
  K = _(
    c({
      __name: `CarFooter`,
      props: { carId: {}, title: {}, subtitle: {}, overHeight: { type: Boolean, default: !0 } },
      setup(c) {
        let u = i(!1);
        return (i, _) => (
          s(),
          g(
            l,
            null,
            [
              f(D, n(y({ id: c.carId, title: c.title, subtitle: c.subtitle })), null, 16),
              f(
                T,
                { class: `p1`, columns: `2`, "item-width": `64.4rem`, gap: `3.2rem` },
                {
                  default: m(() => [
                    (s(!0),
                    g(
                      l,
                      null,
                      e(
                        a(B),
                        (e) => (
                          s(),
                          g(
                            `a`,
                            { key: e.title, href: e.href, target: `_blank` },
                            [
                              f(w, { src: e.src }, null, 8, [`src`]),
                              v(`div`, H, [
                                v(`div`, U, o(e.title), 1),
                                v(`div`, W, o(e.subtitle), 1),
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
              (_[1] ||= h(
                `<div class="p2" data-v-9e93d268><div class="wrapper" data-v-9e93d268><img alt="" src="https://s.xiaopeng.com/xp-fe/mainsite/2023/components/app-download/phone2.png" class="phone" data-v-9e93d268><div class="right" data-v-9e93d268><div class="content-wrapper" data-v-9e93d268><div data-v-9e93d268><div class="title" data-v-9e93d268>即刻下载小鹏APP</div><div class="subtitle" data-v-9e93d268>探索小鹏世界，更多精彩呈现</div></div><div class="info" data-v-9e93d268><p data-v-9e93d268>版本： Andorid 4.33.0/iOS 4.33.0</p><p style="margin-top:0.8rem;" data-v-9e93d268><a href="https://www.xiaopeng.com/help/privacy.html?currentContentId=4267" target="_blank" data-v-9e93d268> 隐私政策 </a> | <a href="https://www.xiaopeng.com/content/3867.html" target="_blank" data-v-9e93d268> 权限说明 </a> | <a href="https://dl.xiaopeng.com/xp-app/apk/gw32W/XP_MobileAPP_Android_gw32W.apk" target="_blank" data-v-9e93d268> 下载32位版本 </a></p></div></div><div class="code-wrapper" data-v-9e93d268><img src="https://s.xiaopeng.com/xp-fe/mainsite/2023/common/app-code.jpg" alt="" data-v-9e93d268></div></div></div></div>`,
                1,
              )),
              v(`div`, G, [
                v(
                  `div`,
                  { class: `content`, style: r({ maxHeight: u.value ? void 0 : `14.4rem` }) },
                  [b(i.$slots, `remarks`, {}, void 0, !0)],
                  4,
                ),
                c.overHeight
                  ? (s(),
                    g(
                      `div`,
                      {
                        key: 0,
                        class: `btn-showMore`,
                        onClick: (_[0] ||= (e) => (u.value = !u.value)),
                      },
                      [
                        p(o(u.value ? `收起` : `展开更多`) + ` `, 1),
                        f(x, { class: t([`icon`, { active: u.value }]) }, null, 8, [`class`]),
                      ],
                    ))
                  : d(``, !0),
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
