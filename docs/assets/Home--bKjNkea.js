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
  j as h,
  k as g,
  l as _,
  m as v,
  p as y,
  t as b,
  u as x,
} from "./index-BF8tOhzB.js";
import {
  c as ee,
  i as S,
  n as C,
  o as w,
  r as T,
  s as E,
  t as te,
} from "./ReserveForm-DJ8u5dX0.js";
import { t as D } from "./Button-B5xzKzdJ.js";
import { t as O } from "./X-D76mCono.js";
var k = [`src`],
  A = 30,
  j = b(
    l({
      __name: `Car`,
      props: { name: {}, spriteUrl: {}, current: {} },
      setup(e) {
        let o = e,
          c = r(),
          { mouse: l, rotate: u } = h({
            mouse: { visible: !1, position: [0, 0] },
            rotate: { prevX: 0, offset: 0 },
          });
        i(
          () => o.current,
          () => {
            ((u.offset = 0), (l.visible = !1));
          },
        );
        function d(e) {
          let t = c.value?.getBoundingClientRect();
          if (!t) return;
          let [n, r] = [e.clientX - t.left, e.clientY - t.top];
          n > A && r > A && n < t.width - A && r < t.height - A
            ? (u.prevX > 0 &&
                Math.abs(e.pageX - u.prevX) >= 5 &&
                ((u.offset += e.pageX > u.prevX ? 100 : -100), (u.prevX = e.pageX)),
              (l.position = [n, r]),
              (l.visible ||= !0))
            : (l.visible = !1);
        }
        function f() {
          window.addEventListener(`mousemove`, d);
        }
        function p() {
          ((l.visible = !1), window.removeEventListener(`mousemove`, d));
        }
        return (r, i) => (
          s(),
          y(
            `div`,
            {
              class: `main`,
              ref_key: `containerRef`,
              ref: c,
              onMouseenter: f,
              onMouseleave: p,
              onMousedown: (i[0] ||= (e) => (a(u).prevX = e.pageX)),
              onMouseup: (i[1] ||= (e) => (a(u).prevX = 0)),
            },
            [
              x(
                `img`,
                {
                  src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/rotate/${e.name}.svg`,
                  class: `car-icon`,
                  draggable: `false`,
                  alt: ``,
                },
                null,
                8,
                k,
              ),
              x(
                `div`,
                {
                  class: `car-picture`,
                  style: n({ background: `url(${e.spriteUrl}) ${a(u).offset}% 0% / 3600% 100%` }),
                },
                null,
                4,
              ),
              x(
                `img`,
                {
                  alt: ``,
                  draggable: `false`,
                  src: `https://xps01.xiaopeng.com/www/public/img/mouse.73b63bed.svg`,
                  class: t([`mouse-icon`, { active: a(l).visible }]),
                  style: n({
                    transform: `translate3d(calc(-50% + ${a(l).position[0]}px), calc(-50% + ${a(l).position[1]}px), 0)`,
                  }),
                },
                null,
                6,
              ),
            ],
            544,
          )
        );
      },
    }),
    [[`__scopeId`, `data-v-cf362890`]],
  ),
  M = [
    {
      id: `g92024`,
      name: `G9`,
      label: `2024`,
      description: `超智驾豪华纯电SUV`,
      spriteUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/rotate/G92024-360.png`,
    },
    {
      id: `p52024`,
      name: `P5`,
      label: `2024`,
      description: `「真智享」越级轿车`,
      spriteUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/rotate/p5-sprite_2024.png`,
    },
    {
      id: `g6`,
      name: `G6`,
      description: `超智驾轿跑SUV`,
      spriteUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/rotate/g6-sprite.png`,
    },
    {
      id: `p7i`,
      name: `P7i`,
      description: `超智能轿跑`,
      spriteUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/rotate/P7i-360.png`,
    },
    {
      id: `g9`,
      name: `G9`,
      description: `超快充全智能SUV`,
      spriteUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/rotate/G9-360.png`,
    },
    {
      id: `p7`,
      name: `P7`,
      description: `超长续航 智能轿跑`,
      spriteUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/rotate/P7-360.png`,
    },
    {
      id: `p5`,
      name: `P5`,
      description: `百变舒适 智能家轿`,
      spriteUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/rotate/P5-360.png`,
    },
    {
      id: `g3i`,
      name: `G3i`,
      description: `智·潮都市SUV`,
      spriteUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/rotate/G3i-360.png`,
    },
  ],
  N = { class: `container` },
  P = { class: `car-bullets` },
  F = [`onClick`],
  I = { key: 0, class: `label` },
  L = { class: `content-wrapper` },
  R = { class: `description` },
  z = b(
    l({
      __name: `Section3dCars`,
      setup(n) {
        let i = r(0),
          l = r(),
          h = _(() => M[i.value]);
        return (n, r) => {
          let _ = c(`RouterLink`);
          return (
            s(),
            y(`div`, N, [
              x(`div`, P, [
                (s(!0),
                y(
                  u,
                  null,
                  e(
                    a(M),
                    (e, n) => (
                      s(),
                      y(
                        `div`,
                        {
                          class: t([`item`, { active: i.value === n }]),
                          key: e.name,
                          onClick: (e) => l.value.goTo(n),
                        },
                        [
                          m(o(e.name) + ` `, 1),
                          e.label ? (s(), y(`div`, I, o(e.label), 1)) : f(``, !0),
                        ],
                        10,
                        F,
                      )
                    ),
                  ),
                  128,
                )),
              ]),
              x(`div`, null, [
                p(
                  a(E),
                  {
                    ref_key: `swiperRef`,
                    ref: l,
                    style: { height: `56rem` },
                    autoplay: !1,
                    duration: 200,
                    onChange: (r[0] ||= (e) => (i.value = e)),
                  },
                  {
                    default: g(() => [
                      (s(!0),
                      y(
                        u,
                        null,
                        e(
                          a(M),
                          (e) => (
                            s(),
                            d(
                              j,
                              {
                                key: e.name,
                                name: e.name,
                                "sprite-url": e.spriteUrl,
                                current: i.value,
                              },
                              null,
                              8,
                              [`name`, `sprite-url`, `current`],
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
                p(a(ee), { "swiper-ref": l.value }, null, 8, [`swiper-ref`]),
              ]),
              x(`div`, L, [
                x(`div`, R, o(h.value.description), 1),
                x(`div`, null, [
                  p(
                    _,
                    { to: `/${h.value.id}` },
                    {
                      default: g(() => [
                        p(
                          D,
                          { class: `btn`, arrow: `` },
                          { default: g(() => [m(`了解` + o(h.value.name), 1)]), _: 1 },
                        ),
                      ]),
                      _: 1,
                    },
                    8,
                    [`to`],
                  ),
                  p(
                    D,
                    { class: `btn right`, arrow: `` },
                    { default: g(() => [...(r[1] ||= [m(`立即订购`, -1)])]), _: 1 },
                  ),
                ]),
              ]),
            ])
          );
        };
      },
    }),
    [[`__scopeId`, `data-v-e6664461`]],
  ),
  B = l({
    __name: `SectionAboutUs`,
    setup(e) {
      return (e, t) => (
        s(),
        d(
          S,
          {
            title: `未来出行探索者`,
            subtitle: `用科技为人类创造更便捷愉悦的出行生活`,
            src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/explore.mp4`,
            "video-url": `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/explore-full.mp4`,
          },
          {
            more: g(() => [
              p(
                D,
                { color: `#fff`, arrow: ``, "arrow-color": `#fff`, class: `about` },
                { default: g(() => [...(t[0] ||= [m(` 关于小鹏 `, -1)])]), _: 1 },
              ),
            ]),
            _: 1,
          },
        )
      );
    },
  }),
  V = [
    {
      name: `超长无忧质保`,
      description: `最高5年/12万公里整车质保，8年/16万公里三电质保，可选超值终身质保产品`,
      remark: `不同车型存在差异`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/shouhou1.jpg`,
    },
    {
      name: `终身无忧救援`,
      description: `7*24H全天守候，无忧救援随时待命，让您安心出行`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/shouhou2.jpg`,
    },
    {
      name: `智能服务守护`,
      description: `7*24H智能在线诊断、智能故障预警，守护车辆健康`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/shouhou3.jpg`,
    },
  ],
  H = { class: `container` },
  U = { class: `name` },
  W = { class: `description` },
  G = { key: 0, class: `remark` },
  K = { class: `bottom` },
  q = b(
    l({
      __name: `SectionAfterSale`,
      setup(t) {
        return (t, n) => (
          s(),
          y(`div`, H, [
            p(w, { title: `售后服务`, subtitle: `用真诚、专业为鹏友提供便捷、愉悦的服务` }),
            p(
              T,
              { columns: `3`, "item-width": `41.8rem`, gap: `3.2rem` },
              {
                default: g(() => [
                  (s(!0),
                  y(
                    u,
                    null,
                    e(
                      a(V),
                      (e) => (
                        s(),
                        y(`div`, { key: e.name }, [
                          p(C, { src: e.pictureUrl, class: `img` }, null, 8, [`src`]),
                          x(`div`, U, o(e.name), 1),
                          x(`div`, W, o(e.description), 1),
                          e.remark ? (s(), y(`div`, G, `*` + o(e.remark), 1)) : f(``, !0),
                        ])
                      ),
                    ),
                    128,
                  )),
                ]),
                _: 1,
              },
            ),
            x(`div`, K, [
              p(
                D,
                { arrow: `` },
                { default: g(() => [...(n[0] ||= [m(`了解售后服务`, -1)])]), _: 1 },
              ),
            ]),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-73b2e16f`]],
  ),
  J = [
    {
      name: `3D云展厅，全方位查看车辆细节`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/components/app-download/app-download-1.jpg`,
    },
    {
      name: `在小鹏社区，了解真实车主用车体验`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/components/app-download/app-download-2.jpg`,
    },
    {
      name: `遍布全国的充电网络，快速查看附近超快充`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/components/app-download/app-download-3.jpg`,
    },
  ],
  Y = { class: `container` },
  X = { class: `name` },
  Z = b(
    l({
      __name: `SectionAppDownload`,
      setup(t) {
        return (t, n) => (
          s(),
          y(`div`, Y, [
            p(w, { title: `即刻下载小鹏APP`, subtitle: `探索小鹏世界，更多精彩呈现` }),
            (n[0] ||= v(
              `<div class="qrcode-wrapper" data-v-447f8ecf><img class="img" src="https://s.xiaopeng.com/xp-fe/mainsite/2023/common/app-code.jpg" alt="二维码" data-v-447f8ecf></div><div class="remark" data-v-447f8ecf>扫码下载</div><div class="info" data-v-447f8ecf><p data-v-447f8ecf>版本： Andorid 4.33.0/iOS 4.33.0</p><p data-v-447f8ecf><a href="https://www.xiaopeng.com/help/privacy.html?currentContentId=4267" target="_blank" data-v-447f8ecf> 隐私政策 </a> | <a href="https://www.xiaopeng.com/content/3867.html" target="_blank" data-v-447f8ecf> 权限说明 </a> | <a href="https://dl.xiaopeng.com/xp-app/apk/gw32W/XP_MobileAPP_Android_gw32W.apk" target="_blank" data-v-447f8ecf> 下载32位版本 </a></p></div>`,
              3,
            )),
            p(
              T,
              { columns: `3`, "item-width": `41.8rem`, gap: `3.2rem` },
              {
                default: g(() => [
                  (s(!0),
                  y(
                    u,
                    null,
                    e(
                      a(J),
                      (e) => (
                        s(),
                        y(`div`, { class: `content-item`, key: e.name }, [
                          p(C, { src: e.pictureUrl }, null, 8, [`src`]),
                          x(`div`, X, o(e.name), 1),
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
    [[`__scopeId`, `data-v-447f8ecf`]],
  ),
  Q = [
    {
      id: `g92024`,
      name: `2024款G9`,
      title: `<span class="en">2024</span>款小鹏<span class="en">G9</span><br>超智驾豪华纯电<span class="en">SUV</span> 领航登场`,
      pictureUrl: `https://xps01.xiaopeng.com/cms/material/pic/2023/09-18/pic_20230918175320_99658.jpg`,
    },
    {
      id: `p52024`,
      name: `2024款P5`,
      title: `<span class="en">2024</span>款小鹏<span class="en">P5</span><br>「真智享」越级轿车`,
      pictureUrl: `https://xps01.xiaopeng.com/cms/material/pic/2023/09-25/pic_20230925172656_24673.jpg`,
    },
    {
      id: `g6`,
      name: `G6`,
      title: `小鹏<span class="en">G6 </span>超智驾轿跑<span class="en">SUV</span><br />成熟登场`,
      videoUrl: `https://xps02.xiaopeng.com/cms/material/video/2023/06-29/video_20230629100416_00416.mp4`,
    },
    {
      id: `p7i`,
      name: `P7i`,
      title: `全新<span class="en">P7i</span><br />超智能轿跑`,
      videoUrl: `https://xps02.xiaopeng.com/cms/material/video/2023/04-07/video_20230407174751_66984.mp4`,
    },
    {
      id: `g9`,
      name: `G9`,
      title: `小鹏<span class="en">G9</span><br />超快充全智能<span class="en">SUV</span>`,
      videoUrl: `https://xps02.xiaopeng.com/cms/material/video/2023/01-06/video_20230106135720_85074.mp4`,
    },
    {
      id: `p5`,
      name: `P5`,
      title: `小鹏<span class="en">P5</span><br />百变舒适 智能家轿`,
      videoUrl: `https://xps02.xiaopeng.com/cms/material/video/2023/04-07/video_20230407174808_16134.mp4`,
    },
  ],
  ne = [`src`],
  re = [`src`],
  ie = { class: `content-wrapper` },
  ae = [`innerHTML`],
  oe = { class: `btn-group` },
  se = [`onClick`],
  ce = b(
    l({
      __name: `SectionBanner`,
      setup(n) {
        let i = r(0),
          l = r(),
          d = r(Array(Q.length));
        return (n, r) => {
          let h = c(`RouterLink`);
          return (
            s(),
            y(`div`, null, [
              p(
                a(E),
                {
                  ref_key: `swiperRef`,
                  ref: l,
                  interval: 8e3,
                  "pause-on-hover": !1,
                  style: { height: `100vh` },
                  onChange: (r[0] ||= (e) => {
                    ((i.value = e), d.value[e] && (d.value[e].currentTime = 0));
                  }),
                },
                {
                  default: g(() => [
                    (s(!0),
                    y(
                      u,
                      null,
                      e(
                        a(Q),
                        (e, t) => (
                          s(),
                          y(
                            u,
                            { key: e.name },
                            [
                              e.pictureUrl
                                ? (s(),
                                  y(
                                    `img`,
                                    { key: 0, src: e.pictureUrl, class: `banner`, alt: `` },
                                    null,
                                    8,
                                    ne,
                                  ))
                                : e.videoUrl
                                  ? (s(),
                                    y(
                                      `video`,
                                      {
                                        key: 1,
                                        src: e.videoUrl,
                                        ref_for: !0,
                                        ref: (e) => (d.value[t] = e),
                                        class: `banner`,
                                        autoplay: ``,
                                        muted: ``,
                                        loop: ``,
                                      },
                                      null,
                                      8,
                                      re,
                                    ))
                                  : f(``, !0),
                              x(`div`, ie, [
                                p(O, { class: `x` }),
                                x(`div`, { class: `title`, innerHTML: e.title }, null, 8, ae),
                                x(`div`, oe, [
                                  p(
                                    h,
                                    { to: `/${e.id}` },
                                    {
                                      default: g(() => [
                                        p(
                                          D,
                                          { color: `#fff`, arrow: ``, "arrow-color": `#fff` },
                                          { default: g(() => [m(` 了解` + o(e.name), 1)]), _: 2 },
                                          1024,
                                        ),
                                      ]),
                                      _: 2,
                                    },
                                    1032,
                                    [`to`],
                                  ),
                                  p(
                                    D,
                                    { class: `btn-right`, color: `#fff`, arrow: `` },
                                    { default: g(() => [...(r[1] ||= [m(`预约试驾`, -1)])]), _: 1 },
                                  ),
                                ]),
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
              p(
                T,
                { columns: a(Q).length, gap: `0.4rem`, class: `dots` },
                {
                  default: g(() => [
                    (s(!0),
                    y(
                      u,
                      null,
                      e(
                        a(Q),
                        (e, n) => (
                          s(),
                          y(
                            `div`,
                            { class: `dot-item`, key: e.name, onClick: (e) => l.value.goTo(n) },
                            [x(`div`, { class: t([`line`, { active: n === i.value }]) }, null, 2)],
                            8,
                            se,
                          )
                        ),
                      ),
                      128,
                    )),
                  ]),
                  _: 1,
                },
                8,
                [`columns`],
              ),
            ])
          );
        };
      },
    }),
    [[`__scopeId`, `data-v-1c7febd6`]],
  ),
  le = [
    {
      name: `自营充电网络`,
      description: `1000+站点，覆盖全国所有地级行政区和直辖市；S4液冷超快充，最快充电5分钟，续航增加200km+`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/charging1.jpg`,
    },
    {
      name: `超充服务`,
      description: `核心城区与高速场景补能`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/charging2.jpg`,
    },
    {
      name: `家充服务`,
      description: `超低补能成本，全程贴心服务`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/charging3.jpg`,
    },
    {
      name: `目的地充电服务`,
      description: `优选景点/酒店等休闲出游场景，无忧补能`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/charging4.jpg`,
    },
    {
      name: `车主充电权益`,
      description: `专享预约充电、限时免停车费等车主权益`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/charging5.jpg`,
    },
  ],
  ue = { class: `container` },
  de = { class: `content-wrapper` },
  et = { class: `name` },
  tt = { class: `description` },
  nt = { class: `bottom` },
  rt = b(
    l({
      __name: `SectionCharging`,
      setup(t) {
        return (t, n) => (
          s(),
          y(`div`, ue, [
            p(w, {
              title: `全场景充电服务`,
              subtitle: `遍布全国的补能网络，贴心的自营充电服务，让鹏友没有里程焦虑`,
            }),
            p(
              T,
              { columns: `3`, "item-width": `41.8rem`, gap: `3.2rem` },
              {
                default: g(() => [
                  (s(!0),
                  y(
                    u,
                    null,
                    e(
                      a(le),
                      (e) => (
                        s(),
                        y(`div`, { class: `service-item`, key: e.name }, [
                          p(C, { src: e.pictureUrl }, null, 8, [`src`]),
                          x(`div`, de, [
                            x(`div`, et, o(e.name), 1),
                            x(`div`, tt, o(e.description), 1),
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
            x(`div`, nt, [
              p(
                D,
                { arrow: `` },
                { default: g(() => [...(n[0] ||= [m(`了解充电服务`, -1)])]), _: 1 },
              ),
            ]),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-465951d1`]],
  ),
  it = [
    {
      title: `小鹏汽车与大众汽车集团达成长期战略合作伙伴关系`,
      pictureUrl: `https://xps01.xiaopeng.com/cms/material/pic/2023/07-27/pic_20230727103726_55790.jpg`,
      href: `https://www.xiaopeng.com/news/company_news/5107.html`,
    },
    {
      title: `小鹏G9、P7i推送全新Xmart OS 4.3.0，全新一代高速NGP正式推出`,
      pictureUrl: `https://xps01.xiaopeng.com/cms/material/pic/2023/07-06/pic_20230706133924_85502.png`,
      href: `https://www.xiaopeng.com/news/company_news/5081.html`,
    },
    {
      title: `扶摇落地，25万级最强智能电动SUV，小鹏G6全新上市`,
      pictureUrl: `https://xps01.xiaopeng.com/cms/material/pic/2023/06-29/pic_20230629232019_07568.jpg`,
      href: `https://www.xiaopeng.com/news/company_news/5075.html`,
    },
  ],
  at = { class: `container` },
  ot = [`href`],
  st = { class: `title` },
  ct = { class: `bottom` },
  $ = { href: `https://www.xiaopeng.com/news/choiceness`, target: `_blank` },
  lt = b(
    l({
      __name: `SectionNews`,
      setup(t) {
        return (t, n) => (
          s(),
          y(`div`, at, [
            p(w, { title: `咨讯中心`, subtitle: `官方资讯，了解小鹏汽车最新动态` }),
            p(
              T,
              { columns: `3`, "item-width": `41.8rem`, gap: `3.2rem` },
              {
                default: g(() => [
                  (s(!0),
                  y(
                    u,
                    null,
                    e(
                      a(it),
                      (e) => (
                        s(),
                        y(
                          `a`,
                          { class: `news-item`, key: e.title, href: e.href, target: `_blank` },
                          [
                            p(C, { src: e.pictureUrl, class: `img` }, null, 8, [`src`]),
                            x(`div`, st, o(e.title), 1),
                          ],
                          8,
                          ot,
                        )
                      ),
                    ),
                    128,
                  )),
                ]),
                _: 1,
              },
            ),
            x(`div`, ct, [
              x(`a`, $, [
                p(
                  D,
                  { arrow: `` },
                  { default: g(() => [...(n[0] ||= [m(`了解更多`, -1)])]), _: 1 },
                ),
              ]),
            ]),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-50642adc`]],
  ),
  ut = { class: `container` },
  dt = { class: `content-wrapper` },
  en = b(
    l({
      __name: `SectionStore`,
      setup(e) {
        return (e, t) => {
          let n = c(`RouterLink`);
          return (
            s(),
            y(`div`, ut, [
              (t[1] ||= x(
                `img`,
                {
                  src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/service-center.jpg`,
                  class: `background`,
                  alt: ``,
                },
                null,
                -1,
              )),
              x(`div`, dt, [
                p(
                  w,
                  {
                    title: `小鹏门店`,
                    subtitle: `小鹏门店为您提供便捷、舒适的购车及售后体验`,
                    color: `#fff`,
                  },
                  {
                    default: g(() => [
                      p(
                        n,
                        { to: `/stores`, class: `btn-wrapper` },
                        {
                          default: g(() => [
                            p(
                              D,
                              { color: `#fff`, arrow: ``, "arrow-color": `#fff` },
                              { default: g(() => [...(t[0] ||= [m(`查看全国门店`, -1)])]), _: 1 },
                            ),
                          ]),
                          _: 1,
                        },
                      ),
                    ]),
                    _: 1,
                  },
                ),
              ]),
            ])
          );
        };
      },
    }),
    [[`__scopeId`, `data-v-a0230df3`]],
  ),
  tn = l({
    __name: `Home`,
    setup(e) {
      return (e, t) => (
        s(),
        y(u, null, [p(ce), p(z), p(rt), p(q), p(B), p(lt), p(en), p(te), p(Z)], 64)
      );
    },
  });
export { tn as default };
