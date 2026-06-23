import {
  A as e,
  C as t,
  E as n,
  F as r,
  I as i,
  M as a,
  N as o,
  R as s,
  _ as c,
  d as l,
  f as u,
  g as d,
  h as f,
  k as p,
  m,
  p as h,
  t as g,
  u as _,
  v,
  w as y,
  y as b,
  z as x,
} from "./index-GtOZaCMe.js";
import { t as S } from "./Button-CtEyQpox.js";
import { t as C } from "./X-B1GC0tBA.js";
import { c as w, i as T, n as E, o as D, r as O, s as k, t as ee } from "./ReserveForm-CHZbEOeQ.js";
var te = [`src`],
  A = 30,
  j = g(
    b({
      __name: `Car`,
      props: { name: {}, spriteUrl: {}, current: {} },
      setup(e) {
        let n = e,
          c = o(),
          { mouse: l, rotate: d } = a({
            mouse: { visible: !1, position: [0, 0] },
            rotate: { prevX: 0, offset: 0 },
          });
        p(
          () => n.current,
          () => {
            ((d.offset = 0), (l.visible = !1));
          },
        );
        function m(e) {
          let t = c.value?.getBoundingClientRect();
          if (!t) return;
          let [n, r] = [e.clientX - t.left, e.clientY - t.top];
          n > A && r > A && n < t.width - A && r < t.height - A
            ? (d.prevX > 0 &&
                Math.abs(e.pageX - d.prevX) >= 5 &&
                ((d.offset += e.pageX > d.prevX ? 100 : -100), (d.prevX = e.pageX)),
              (l.position = [n, r]),
              (l.visible ||= !0))
            : (l.visible = !1);
        }
        function h() {
          window.addEventListener(`mousemove`, m);
        }
        function g() {
          ((l.visible = !1), window.removeEventListener(`mousemove`, m));
        }
        return (n, a) => (
          t(),
          f(
            `div`,
            {
              class: `main`,
              ref_key: `containerRef`,
              ref: c,
              onMouseenter: h,
              onMouseleave: g,
              onMousedown: (a[0] ||= (e) => (r(d).prevX = e.pageX)),
              onMouseup: (a[1] ||= (e) => (r(d).prevX = 0)),
            },
            [
              u(
                `img`,
                {
                  src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/rotate/${e.name}.svg`,
                  class: `car-icon`,
                  draggable: `false`,
                  alt: ``,
                },
                null,
                8,
                te,
              ),
              u(
                `div`,
                {
                  class: `car-picture`,
                  style: s({ background: `url(${e.spriteUrl}) ${r(d).offset}% 0% / 3600% 100%` }),
                },
                null,
                4,
              ),
              u(
                `img`,
                {
                  alt: ``,
                  draggable: `false`,
                  src: `https://xps01.xiaopeng.com/www/public/img/mouse.73b63bed.svg`,
                  class: i([`mouse-icon`, { active: r(l).visible }]),
                  style: s({
                    transform: `translate3d(calc(-50% + ${r(l).position[0]}px), calc(-50% + ${r(l).position[1]}px), 0)`,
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
    [[`__scopeId`, `data-v-d63bc158`]],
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
  z = g(
    b({
      __name: `Section3dCars`,
      setup(a) {
        let s = o(0),
          d = o(),
          p = l(() => M[s.value]);
        return (a, o) => {
          let l = n(`RouterLink`);
          return (
            t(),
            f(`div`, N, [
              u(`div`, P, [
                (t(!0),
                f(
                  _,
                  null,
                  y(
                    r(M),
                    (e, n) => (
                      t(),
                      f(
                        `div`,
                        {
                          class: i([`item`, { active: s.value === n }]),
                          key: e.name,
                          onClick: (e) => d.value.goTo(n),
                        },
                        [
                          c(x(e.name) + ` `, 1),
                          e.label ? (t(), f(`div`, I, x(e.label), 1)) : m(``, !0),
                        ],
                        10,
                        F,
                      )
                    ),
                  ),
                  128,
                )),
              ]),
              u(`div`, null, [
                v(
                  r(k),
                  {
                    ref_key: `swiperRef`,
                    ref: d,
                    style: { height: `56rem` },
                    autoplay: !1,
                    duration: 200,
                    onChange: (o[0] ||= (e) => (s.value = e)),
                  },
                  {
                    default: e(() => [
                      (t(!0),
                      f(
                        _,
                        null,
                        y(
                          r(M),
                          (e) => (
                            t(),
                            h(
                              j,
                              {
                                key: e.name,
                                name: e.name,
                                "sprite-url": e.spriteUrl,
                                current: s.value,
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
                v(r(w), { "swiper-ref": d.value }, null, 8, [`swiper-ref`]),
              ]),
              u(`div`, L, [
                u(`div`, R, x(p.value.description), 1),
                u(`div`, null, [
                  v(
                    l,
                    { to: `/${p.value.id}` },
                    {
                      default: e(() => [
                        v(
                          S,
                          { class: `btn`, arrow: `` },
                          { default: e(() => [c(`了解` + x(p.value.name), 1)]), _: 1 },
                        ),
                      ]),
                      _: 1,
                    },
                    8,
                    [`to`],
                  ),
                  v(
                    S,
                    { class: `btn right`, arrow: `` },
                    { default: e(() => [...(o[1] ||= [c(`立即订购`, -1)])]), _: 1 },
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
  B = b({
    __name: `SectionAboutUs`,
    setup(n) {
      return (n, r) => (
        t(),
        h(
          T,
          {
            title: `未来出行探索者`,
            subtitle: `用科技为人类创造更便捷愉悦的出行生活`,
            src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/explore.mp4`,
            "video-url": `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/explore-full.mp4`,
          },
          {
            more: e(() => [
              v(
                S,
                { color: `#fff`, arrow: ``, "arrow-color": `#fff`, class: `about` },
                { default: e(() => [...(r[0] ||= [c(` 关于小鹏 `, -1)])]), _: 1 },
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
  q = g(
    b({
      __name: `SectionAfterSale`,
      setup(n) {
        return (n, i) => (
          t(),
          f(`div`, H, [
            v(D, { title: `售后服务`, subtitle: `用真诚、专业为鹏友提供便捷、愉悦的服务` }),
            v(
              O,
              { columns: `3`, "item-width": `41.8rem`, gap: `3.2rem` },
              {
                default: e(() => [
                  (t(!0),
                  f(
                    _,
                    null,
                    y(
                      r(V),
                      (e) => (
                        t(),
                        f(`div`, { key: e.name }, [
                          v(E, { src: e.pictureUrl, class: `img` }, null, 8, [`src`]),
                          u(`div`, U, x(e.name), 1),
                          u(`div`, W, x(e.description), 1),
                          e.remark ? (t(), f(`div`, G, `*` + x(e.remark), 1)) : m(``, !0),
                        ])
                      ),
                    ),
                    128,
                  )),
                ]),
                _: 1,
              },
            ),
            u(`div`, K, [
              v(
                S,
                { arrow: `` },
                { default: e(() => [...(i[0] ||= [c(`了解售后服务`, -1)])]), _: 1 },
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
  Z = g(
    b({
      __name: `SectionAppDownload`,
      setup(n) {
        return (n, i) => (
          t(),
          f(`div`, Y, [
            v(D, { title: `即刻下载小鹏APP`, subtitle: `探索小鹏世界，更多精彩呈现` }),
            (i[0] ||= d(
              `<div class="qrcode-wrapper" data-v-447f8ecf><img class="img" src="https://s.xiaopeng.com/xp-fe/mainsite/2023/common/app-code.jpg" alt="二维码" data-v-447f8ecf></div><div class="remark" data-v-447f8ecf>扫码下载</div><div class="info" data-v-447f8ecf><p data-v-447f8ecf>版本： Andorid 4.33.0/iOS 4.33.0</p><p data-v-447f8ecf><a href="https://www.xiaopeng.com/help/privacy.html?currentContentId=4267" target="_blank" data-v-447f8ecf> 隐私政策 </a> | <a href="https://www.xiaopeng.com/content/3867.html" target="_blank" data-v-447f8ecf> 权限说明 </a> | <a href="https://dl.xiaopeng.com/xp-app/apk/gw32W/XP_MobileAPP_Android_gw32W.apk" target="_blank" data-v-447f8ecf> 下载32位版本 </a></p></div>`,
              3,
            )),
            v(
              O,
              { columns: `3`, "item-width": `41.8rem`, gap: `3.2rem` },
              {
                default: e(() => [
                  (t(!0),
                  f(
                    _,
                    null,
                    y(
                      r(J),
                      (e) => (
                        t(),
                        f(`div`, { class: `content-item`, key: e.name }, [
                          v(E, { src: e.pictureUrl }, null, 8, [`src`]),
                          u(`div`, X, x(e.name), 1),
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
  ce = g(
    b({
      __name: `SectionBanner`,
      setup(a) {
        let s = o(0),
          l = o(),
          d = o(Array(Q.length));
        return (a, o) => {
          let p = n(`RouterLink`);
          return (
            t(),
            f(`div`, null, [
              v(
                r(k),
                {
                  ref_key: `swiperRef`,
                  ref: l,
                  interval: 8e3,
                  "pause-on-hover": !1,
                  style: { height: `100vh` },
                  onChange: (o[0] ||= (e) => {
                    ((s.value = e), d.value[e] && (d.value[e].currentTime = 0));
                  }),
                },
                {
                  default: e(() => [
                    (t(!0),
                    f(
                      _,
                      null,
                      y(
                        r(Q),
                        (n, r) => (
                          t(),
                          f(
                            _,
                            { key: n.name },
                            [
                              n.pictureUrl
                                ? (t(),
                                  f(
                                    `img`,
                                    { key: 0, src: n.pictureUrl, class: `banner`, alt: `` },
                                    null,
                                    8,
                                    ne,
                                  ))
                                : n.videoUrl
                                  ? (t(),
                                    f(
                                      `video`,
                                      {
                                        key: 1,
                                        src: n.videoUrl,
                                        ref_for: !0,
                                        ref: (e) => (d.value[r] = e),
                                        class: `banner`,
                                        autoplay: ``,
                                        muted: ``,
                                        loop: ``,
                                      },
                                      null,
                                      8,
                                      re,
                                    ))
                                  : m(``, !0),
                              u(`div`, ie, [
                                v(C, { class: `x` }),
                                u(`div`, { class: `title`, innerHTML: n.title }, null, 8, ae),
                                u(`div`, oe, [
                                  v(
                                    p,
                                    { to: `/${n.id}` },
                                    {
                                      default: e(() => [
                                        v(
                                          S,
                                          { color: `#fff`, arrow: ``, "arrow-color": `#fff` },
                                          { default: e(() => [c(` 了解` + x(n.name), 1)]), _: 2 },
                                          1024,
                                        ),
                                      ]),
                                      _: 2,
                                    },
                                    1032,
                                    [`to`],
                                  ),
                                  v(
                                    S,
                                    { class: `btn-right`, color: `#fff`, arrow: `` },
                                    { default: e(() => [...(o[1] ||= [c(`预约试驾`, -1)])]), _: 1 },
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
              v(
                O,
                { columns: r(Q).length, gap: `0.4rem`, class: `dots` },
                {
                  default: e(() => [
                    (t(!0),
                    f(
                      _,
                      null,
                      y(
                        r(Q),
                        (e, n) => (
                          t(),
                          f(
                            `div`,
                            { class: `dot-item`, key: e.name, onClick: (e) => l.value.goTo(n) },
                            [u(`div`, { class: i([`line`, { active: n === s.value }]) }, null, 2)],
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
  fe = { class: `name` },
  pe = { class: `description` },
  me = { class: `bottom` },
  he = g(
    b({
      __name: `SectionCharging`,
      setup(n) {
        return (n, i) => (
          t(),
          f(`div`, ue, [
            v(D, {
              title: `全场景充电服务`,
              subtitle: `遍布全国的补能网络，贴心的自营充电服务，让鹏友没有里程焦虑`,
            }),
            v(
              O,
              { columns: `3`, "item-width": `41.8rem`, gap: `3.2rem` },
              {
                default: e(() => [
                  (t(!0),
                  f(
                    _,
                    null,
                    y(
                      r(le),
                      (e) => (
                        t(),
                        f(`div`, { class: `service-item`, key: e.name }, [
                          v(E, { src: e.pictureUrl }, null, 8, [`src`]),
                          u(`div`, de, [
                            u(`div`, fe, x(e.name), 1),
                            u(`div`, pe, x(e.description), 1),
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
            u(`div`, me, [
              v(
                S,
                { arrow: `` },
                { default: e(() => [...(i[0] ||= [c(`了解充电服务`, -1)])]), _: 1 },
              ),
            ]),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-465951d1`]],
  ),
  ge = [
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
  _e = { class: `container` },
  ve = [`href`],
  ye = { class: `title` },
  be = { class: `bottom` },
  $ = { href: `https://www.xiaopeng.com/news/choiceness`, target: `_blank` },
  xe = g(
    b({
      __name: `SectionNews`,
      setup(n) {
        return (n, i) => (
          t(),
          f(`div`, _e, [
            v(D, { title: `咨讯中心`, subtitle: `官方资讯，了解小鹏汽车最新动态` }),
            v(
              O,
              { columns: `3`, "item-width": `41.8rem`, gap: `3.2rem` },
              {
                default: e(() => [
                  (t(!0),
                  f(
                    _,
                    null,
                    y(
                      r(ge),
                      (e) => (
                        t(),
                        f(
                          `a`,
                          { class: `news-item`, key: e.title, href: e.href, target: `_blank` },
                          [
                            v(E, { src: e.pictureUrl, class: `img` }, null, 8, [`src`]),
                            u(`div`, ye, x(e.title), 1),
                          ],
                          8,
                          ve,
                        )
                      ),
                    ),
                    128,
                  )),
                ]),
                _: 1,
              },
            ),
            u(`div`, be, [
              u(`a`, $, [
                v(
                  S,
                  { arrow: `` },
                  { default: e(() => [...(i[0] ||= [c(`了解更多`, -1)])]), _: 1 },
                ),
              ]),
            ]),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-50642adc`]],
  ),
  Se = { class: `container` },
  Ce = { class: `content-wrapper` },
  we = g(
    b({
      __name: `SectionStore`,
      setup(r) {
        return (r, i) => {
          let a = n(`RouterLink`);
          return (
            t(),
            f(`div`, Se, [
              (i[1] ||= u(
                `img`,
                {
                  src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/home/service-center.jpg`,
                  class: `background`,
                  alt: ``,
                },
                null,
                -1,
              )),
              u(`div`, Ce, [
                v(
                  D,
                  {
                    title: `小鹏门店`,
                    subtitle: `小鹏门店为您提供便捷、舒适的购车及售后体验`,
                    color: `#fff`,
                  },
                  {
                    default: e(() => [
                      v(
                        a,
                        { to: `/stores`, class: `btn-wrapper` },
                        {
                          default: e(() => [
                            v(
                              S,
                              { color: `#fff`, arrow: ``, "arrow-color": `#fff` },
                              { default: e(() => [...(i[0] ||= [c(`查看全国门店`, -1)])]), _: 1 },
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
  Te = b({
    __name: `Home`,
    setup(e) {
      return (e, n) => (
        t(),
        f(_, null, [v(ce), v(z), v(he), v(q), v(B), v(xe), v(we), v(ee), v(Z)], 64)
      );
    },
  });
export { Te as default };
