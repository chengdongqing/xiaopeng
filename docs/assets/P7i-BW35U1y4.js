import {
  C as e,
  F as t,
  P as n,
  R as r,
  S as i,
  _ as a,
  c as o,
  d as s,
  g as c,
  h as l,
  k as u,
  m as d,
  p as f,
  t as p,
  u as m,
} from "./index-BF8tOhzB.js";
import { t as h } from "./Button-B5xzKzdJ.js";
import { t as g } from "./CarBanner-Db0hyl8O.js";
import { n as _, r as v, t as y } from "./CarFooter-MU35aq6j.js";
import { a as b, i as ee, n as x, r as S, t as C } from "./TabsSwiper-BHrQCinu.js";
import { i as w, n as T, o as E } from "./ReserveForm-DJ8u5dX0.js";
import { t as D } from "./WaterfallFlow-B1BBPRxV.js";
var O = [
    { title: `Nappa头层真皮座椅`, src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p8-2.jpg` },
    {
      title: `前后慢回弹自适应座椅`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p8-3.jpg`,
    },
    {
      title: `前排座椅加热/通风/记忆<br/>后排座椅加热`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p8-4.jpg`,
    },
    { title: `智能香氛系统`, src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p8-5.jpg` },
  ],
  k = { class: `content` },
  A = { class: `card-list` },
  j = [`innerHTML`],
  M = p(
    a({
      __name: `SectionCabin`,
      setup(t) {
        return (t, r) => (
          i(),
          f(`div`, null, [
            c(w, {
              title: `舒适座舱，体验进阶`,
              src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p8-1.jpg`,
              style: { height: `136rem` },
              static: ``,
            }),
            m(`div`, k, [
              (r[0] ||= m(`div`, { class: `title` }, `全系标配`, -1)),
              m(`div`, A, [
                (i(!0),
                f(
                  o,
                  null,
                  e(
                    n(O),
                    (e) => (
                      i(),
                      f(`div`, { class: `card-item`, key: e.title }, [
                        c(T, { src: e.src }, null, 8, [`src`]),
                        m(`div`, { class: `title`, innerHTML: e.title }, null, 8, j),
                      ])
                    ),
                  ),
                  128,
                )),
              ]),
            ]),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-f89f9859`]],
  ),
  N = { class: `bottom` },
  P = p(
    a({
      __name: `SectionChassis`,
      setup(e) {
        return (e, t) => (
          i(),
          f(`div`, null, [
            c(w, {
              title: `功能美学，忠于纯粹`,
              subtitle: `超跑级的前后轴荷比`,
              src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p5.jpg`,
              static: ``,
            }),
            m(`div`, N, [
              c(v, {
                options: [
                  { name: `超薄电池`, value: 110, unit: `mm` },
                  { name: `超低重心`, value: 460, unit: `mm` },
                ],
              }),
            ]),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-21ecb431`]],
  ),
  F = [
    {
      name: `车手模式<sup>4</sup>`,
      description: `动力响应更迅速、精准，稳定过弯横向加速度1.11G`,
      iconUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g6/v1_5/driving-icon4.svg`,
    },
    {
      name: `标准模式`,
      description: `动力响应适中，兼顾续航里程和驾驶操控`,
      iconUrl: `https://xps01.xiaopeng.com/www/public/img/icon1.1282b9f1.svg`,
    },
    {
      name: `运动模式`,
      description: `动力响应灵敏，体验超强驾驶乐趣`,
      iconUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g6/v1_5/driving-icon3.svg`,
    },
    {
      name: `舒适模式`,
      description: `动力响应舒缓，乘坐体验更舒适`,
      iconUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g6/v1_5/driving-icon2.svg`,
    },
  ],
  I = { class: `container` },
  L = { class: `modes` },
  R = [`src`],
  z = [`innerHTML`],
  B = { class: `description` },
  V = { class: `bottom` },
  H = p(
    a({
      __name: `SectionDrivingModes`,
      setup(t) {
        return (t, a) => (
          i(),
          f(`div`, I, [
            c(E, { title: `多种驾驶模式，满足个性驾驶乐趣` }),
            m(`div`, L, [
              (i(!0),
              f(
                o,
                null,
                e(
                  n(F),
                  (e) => (
                    i(),
                    f(`div`, { class: `mode-item`, key: e.name }, [
                      m(`img`, { src: e.iconUrl, alt: ``, class: `icon` }, null, 8, R),
                      m(`div`, { class: `name`, innerHTML: e.name }, null, 8, z),
                      m(`div`, B, r(e.description), 1),
                    ])
                  ),
                ),
                128,
              )),
            ]),
            m(`div`, V, [
              c(h, { arrow: `` }, { default: u(() => [...(a[0] ||= [l(`预约试驾`, -1)])]), _: 1 }),
            ]),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-935c5ca0`]],
  ),
  U = a({
    __name: `SectionFooter`,
    setup(e) {
      return (e, t) => (
        i(),
        s(
          y,
          { "car-id": `p7` },
          {
            remarks: u(() => [
              ...(t[0] ||= [
                m(
                  `p`,
                  null,
                  ` *画面渲染创意，仅做展示功能使用，并不代表交付车辆所搭载的UI和具体功能的标准。详情请后续留意小鹏汽车官方和销售门店，以最终实际交付车辆的情况为准。 `,
                  -1,
                ),
                m(
                  `p`,
                  null,
                  `*画面提及功能配置并非全系标配，部分功能需整车进行OTA获得，具体信息参看官方产品配置表。`,
                  -1,
                ),
                m(
                  `p`,
                  null,
                  ` *请遵守交通法规，谨慎驾驶，XPILOT智能辅助驾驶、XNGP智能辅助驾驶仅为辅助驾驶系统，请实时观察路面情况，避免危险情况发生。 `,
                  -1,
                ),
                m(
                  `p`,
                  null,
                  `1. 第三方机构实验数据，部分车型特定条件实验数据，实际使用可能有所差异。`,
                  -1,
                ),
                m(
                  `p`,
                  null,
                  ` 2. 芯片及硬件非全系标配，各车型实际芯片及感知硬件数量和搭载情况请以最终实际量产交付为准。 `,
                  -1,
                ),
                m(
                  `p`,
                  null,
                  ` 3. 3.9秒百公里加速，以及百公里刹停距离33.3m，仅支持部分车型，数据来源于小鹏实验室，系试验车辆在特定加载、SOC、及环境下的测试结果。 `,
                  -1,
                ),
                m(`p`, null, `4. 仅四驱版本标配。`, -1),
                m(`p`, null, `5. 数据来源于小鹏实验室，系同品牌车型对比实验结果。`, -1),
                m(`p`, null, `6. 702公里续航非全系标配，详见官方产品配置表。`, -1),
                m(
                  `p`,
                  null,
                  ` 7. 充电时间数据来源于小鹏实验室，系在特定条件下基于小鹏P7i特定车型试验车，利用小鹏S4超快充桩通过试验得出，实际充电时间受实际使用情况，车辆状态以及使用环境等因素有所差异。 `,
                  -1,
                ),
                m(
                  `p`,
                  null,
                  ` 8. 数据来源于小鹏实验室，为特定条件下基于小鹏P7i特定车型试验车，利用小鹏S4超快充桩通过实验得出的CLTC表显续航里程，实际效果因车辆配置/状态、适配充电产品以及使用环境等因素有所差异。 `,
                  -1,
                ),
              ]),
            ]),
            _: 1,
          },
        )
      );
    },
  }),
  W = [
    {
      title: `16项主动安全配置`,
      children: [
        [
          `AEB自动紧急制动`,
          `FCW前向碰撞预警`,
          `RCTA后方横向来车预警`,
          `LDW车道偏离预警`,
          `LKA车道保持辅助`,
          `ELK车道紧急保持辅助`,
          `RCW后向碰撞预警`,
          `BSD盲区监测预警`,
        ],
        [
          `DOW车门开启预警`,
          `TSR交通标志识别`,
          `IHB智能远光灯(自动切换远近光)`,
          `主驾MSB电动马达安全带(安全提醒)`,
          `上坡/下坡辅助`,
          `倒车车侧预警`,
          `窄路辅助(低速靠近障碍物自动开启环视影像)`,
          `转向辅助(低速转向时自动开启环视影像)`,
        ],
      ],
    },
    {
      title: `11项被动安全配置`,
      children: [
        [
          `主驾/副驾安全带(预紧限力式)`,
          `后排左/右侧3点式安全带(预紧限力式)`,
          `后排中间3点式安全带(紧急锁止式)`,
          `主/副驾安全气囊`,
          `前排左右侧气囊`,
          `前/后排头部侧气帘`,
          `ISOFIX儿童座椅接口`,
          `后排侧门电子儿童锁`,
          `座椅安全带未系提醒(全车)`,
          `TPMS胎压监测及实时显示`,
          `补胎工具`,
        ],
      ],
    },
  ],
  G = { class: `container` },
  K = { class: `card` },
  q = { class: `title` },
  J = p(
    a({
      __name: `SectionSecurityConfigurations`,
      setup(a) {
        return (a, s) => (
          i(),
          f(`div`, G, [
            m(`div`, K, [
              (i(!0),
              f(
                o,
                null,
                e(
                  n(W),
                  (n) => (
                    i(),
                    f(`div`, { class: `security-part`, key: n.title }, [
                      m(`div`, q, [l(r(n.title), 1), (s[0] ||= m(`span`, null, `(全系标配)`, -1))]),
                      m(
                        `div`,
                        { class: t([`list`, { "multiple-columns": n.children.length > 1 }]) },
                        [
                          (i(!0),
                          f(
                            o,
                            null,
                            e(
                              n.children,
                              (t, n) => (
                                i(),
                                f(`div`, { key: n }, [
                                  (i(!0),
                                  f(
                                    o,
                                    null,
                                    e(
                                      t,
                                      (e) => (i(), f(`div`, { class: `name`, key: e }, r(e), 1)),
                                    ),
                                    128,
                                  )),
                                ])
                              ),
                            ),
                            128,
                          )),
                        ],
                        2,
                      ),
                    ])
                  ),
                ),
                128,
              )),
            ]),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-a7986a9d`]],
  ),
  te = `data:image/svg+xml,%3csvg%20width='64'%20height='64'%20viewBox='0%200%2064%2064'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M12.5713%2029.5302L30.6718%2034.5775L35.62%2052.5715L50.2856%2014.8572L12.5713%2029.5302Z'%20stroke='white'%20stroke-width='3'%20stroke-linejoin='round'/%3e%3c/svg%3e`,
  Y = `data:image/svg+xml,%3csvg%20width='64'%20height='64'%20viewBox='0%200%2064%2064'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M16.853%2050.2204V25.4451C16.853%2021.2507%2020.2532%2017.8505%2024.4476%2017.8505V17.8505C28.642%2017.8505%2032.0422%2021.2507%2032.0422%2025.4451V39.1926C32.0422%2043.387%2035.4424%2046.7872%2039.6368%2046.7872V46.7872C43.8311%2046.7872%2047.2313%2043.387%2047.2313%2039.1926V14.4174'%20stroke='white'%20stroke-width='3'/%3e%3cpath%20d='M41.8673%2019.0884L47.2412%2013.7145L52.6151%2019.0884'%20stroke='white'%20stroke-width='3'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M11.4283%2044.7449L16.8022%2050.1188L22.1762%2044.7449'%20stroke='white'%20stroke-width='3'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e`,
  X = { class: `container` },
  Z = { class: `main` },
  Q = { class: `content-wrapper` },
  ne = { class: `item` },
  re = [`src`],
  ie = { class: `item` },
  ae = [`src`],
  oe = p(
    a({
      __name: `SectionSmartTravel`,
      setup(e) {
        return (e, t) => (
          i(),
          f(`div`, X, [
            c(E, { title: `智能出行，更便捷` }),
            m(`div`, Z, [
              (t[2] ||= m(
                `img`,
                {
                  alt: ``,
                  src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p16.jpg`,
                  class: `img`,
                },
                null,
                -1,
              )),
              m(`div`, Q, [
                m(`div`, ne, [
                  m(`img`, { src: n(te), alt: ``, class: `icon` }, null, 8, re),
                  (t[0] ||= m(`div`, { class: `name` }, `车道级导航增强版`, -1)),
                ]),
                m(`div`, ie, [
                  m(`img`, { src: n(Y), alt: ``, class: `icon` }, null, 8, ae),
                  (t[1] ||= m(`div`, { class: `name` }, `智能充电路线规划`, -1)),
                ]),
              ]),
            ]),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-6fcea973`]],
  ),
  se = {},
  ce = { class: `container` },
  le = p(se, [
    [
      `render`,
      function (e, t) {
        return (
          i(),
          f(`div`, ce, [
            ...(t[0] ||= [
              d(
                `<div class="content-wrapper" data-v-80ad5911><div class="title" data-v-80ad5911>全场景语音2.0</div><div class="subtitle" data-v-80ad5911>全车全时</div><div class="description" data-v-80ad5911>免唤醒，可同时服务四个人</div><div class="subtitle" data-v-80ad5911>极速对话</div><div class="description" data-v-80ad5911>毫秒级响应，说到即做到</div><div class="subtitle" data-v-80ad5911>无网络对话</div><div class="description" data-v-80ad5911>无网/弱网支持全车600+功能使用</div></div><img alt="" src="https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p14-1.jpg" class="img" data-v-80ad5911>`,
                2,
              ),
            ]),
          ])
        );
      },
    ],
    [`__scopeId`, `data-v-80ad5911`],
  ]),
  ue = { class: `container` },
  de = { class: `main` },
  et = { class: `content-wrapper` },
  tt = p(
    a({
      __name: `SectionXHP`,
      setup(e) {
        return (e, t) => (
          i(),
          f(`div`, ue, [
            c(E, { title: `X-HP2.0智能热管理系统<sup>5</sup>`, subtitle: `智能分配，高效节能` }),
            m(`div`, de, [
              (t[0] ||= m(
                `img`,
                {
                  alt: ``,
                  src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p22.jpg`,
                  class: `img`,
                },
                null,
                -1,
              )),
              m(`div`, et, [
                c(v, {
                  options: [
                    { name: `冬季续航提升`, value: 15, unit: `%` },
                    { name: `制冷量提升`, value: 88.9, unit: `%` },
                    { name: `电池散热能力提升`, value: 100, unit: `%` },
                    { name: `充电功率提升`, value: 90, unit: `%` },
                  ],
                  "dark-theme": ``,
                  class: `items`,
                }),
              ]),
            ]),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-03321966`]],
  ),
  nt = `data:image/svg+xml,%3csvg%20width='56'%20height='56'%20viewBox='0%200%2056%2056'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20x='10'%20y='10'%20width='36'%20height='36'%20rx='4'%20stroke='white'%20stroke-width='3'/%3e%3crect%20x='21'%20y='21'%20width='14'%20height='14'%20rx='2'%20stroke='white'%20stroke-width='3'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M24%204H21V10H24V4ZM35%204H32V10H35V4Z'%20fill='white'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M52.5%2024L52.5%2021L46.5%2021L46.5%2024L52.5%2024ZM52.5%2035L52.5%2032L46.5%2032L46.5%2035L52.5%2035Z'%20fill='white'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M24%2046H21V52H24V46ZM35%2046H32V52H35V46Z'%20fill='white'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M10.5%2024L10.5%2021L4.5%2021L4.5%2024L10.5%2024ZM10.5%2035L10.5%2032L4.5%2032L4.5%2035L10.5%2035Z'%20fill='white'/%3e%3c/svg%3e`,
  rt = { class: `bottom` },
  it = [`src`],
  at = p(
    a({
      __name: `SectionXmart`,
      setup(e) {
        return (e, t) => (
          i(),
          f(`div`, null, [
            c(w, {
              title: `<span class='en'>Xmart OS 4.0</span>车载智能系统`,
              subtitle: `座舱体验更迅捷、更自由`,
              src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p13.jpg`,
            }),
            m(`div`, rt, [
              m(`img`, { src: n(nt), alt: ``, class: `icon` }, null, 8, it),
              (t[0] ||= m(`div`, { class: `name` }, `高通骁龙8155P车规级芯片`, -1)),
            ]),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-87c615e4`]],
  ),
  ot = [
    {
      description: `Robot face+鹏翼之光LED贯穿头灯`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p3-1.jpg`,
    },
    {
      description: `激光雷达融合大灯设计`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p3-2.jpg`,
    },
    {
      description: `2998mm长轴距，轿跑基因，始于优雅`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p3-3.jpg`,
      videoUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p3-3.mp4`,
    },
    {
      description: `0.297高长比，舒展车身姿态`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p3-4.jpg`,
      videoUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p3-4.mp4`,
    },
    {
      description: `0.236Cd低风阻<sup>1</sup>，空气动力学与经典设计美学的完美平衡`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p3-5.jpg`,
      videoUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p3-5.mp4`,
    },
  ],
  st = [
    {
      name: `星际绿`,
      paneUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/color/sur-green-pane.svg`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/color/sur-green.png`,
    },
    {
      name: `新月银`,
      paneUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/color/sliver-pane.svg`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/color/sliver.png`,
    },
    {
      name: `星云白`,
      paneUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/color/white-pane.svg`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/color/white.png`,
    },
    {
      name: `天辰灰`,
      paneUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/color/grey-pane.svg`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/color/grey.png`,
    },
    {
      name: `暗夜黑`,
      paneUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/color/black-pane.svg`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/color/black.png`,
    },
    {
      name: `超闪绿`,
      paneUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/color/green-pane.svg`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/color/green.png`,
    },
  ],
  ct = [
    {
      title: `全新设计多功能真皮方向盘`,
      description: `撞色材质凸显层次，真皮触感彰显质感`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p7-1.jpg`,
    },
    {
      title: `银河螺旋门板饰件`,
      description: `灵感源自斐波那契数列`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p7-2.jpg`,
    },
    {
      title: `全新中岛设计`,
      description: `基于人体工学焕新设计`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p7-3.jpg`,
    },
  ],
  $ = [
    {
      title: `全车静音电吸门`,
      description: `轻松关门，安静优雅`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p9-1.jpg`,
    },
    {
      title: `电动感应尾门`,
      description: `脚踢式感应，简单省力`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p9-2.jpg`,
    },
  ],
  lt = [
    {
      title: `超强算力，全面感知`,
      description: `31个感知元件带来超强感知决策能力，双Orin-X芯片提供508Tops高算力<sup>2</sup>`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p11-1.mp4`,
    },
    {
      title: `XNet深度视觉神经网络`,
      description: `更强的360感知，实时生成“高精地图”`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p11-2.mp4`,
    },
  ],
  ut = [
    {
      title: `城市NGP智能导航辅助驾驶`,
      description: `城市路况辅助驾驶，出行通勤好帮手`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p12-1.jpg`,
      videoUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p12-1.mp4`,
    },
    {
      title: `高速NGP智能导航辅助驾驶增强版`,
      description: `高速得心应手，长途省心驾车`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p12-2.jpg`,
      videoUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p12-2.mp4`,
    },
    {
      title: `VPA-L停车场记忆泊车增强版`,
      description: `跨楼层记忆泊车，泊车能力再升级`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p12-3.jpg`,
      videoUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p12-3.mp4`,
    },
  ],
  dt = [
    {
      title: `行业顶级音响系统`,
      description: `配置20个扬声器，可升级为丹拿音响`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p15-1.jpg`,
    },
    {
      title: `7.1.4杜比全景声`,
      description: `大师调校，打造声临其境体验`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p15-2.jpg`,
    },
  ],
  en = [
    {
      title: `前虚拟主销双叉臂后五连杆结构`,
      description: `运动底盘调教，满足随心驾驭`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p18-1.mp4`,
    },
    {
      title: `全中置电机设计`,
      description: `超跑级设计，尽享驾控体验`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p18-2.jpg`,
    },
  ],
  tn = [
    {
      title: `前四活塞Brembo固定卡钳
四轮Brembo通风刹车盘`,
      description: `高性能制动，刹停随心，安全随行`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p19-1.jpg`,
    },
    {
      title: `BOSCH制动系统`,
      description: `制动有力，平稳掌控`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p19-2.jpg`,
    },
    {
      title: `SACHS专业减震器`,
      description: `FIA赛事级供应商，提供专业级体验`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p19-3.mp4`,
    },
  ],
  nn = [
    {
      title: `中欧最高碰撞安全标准设计`,
      description: `C-NCAP & E-NCAP双五星碰撞标准设计`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p24-1.jpg`,
    },
    {
      title: `自研无热蔓延电池`,
      description: `电芯间采用3mm厚度气凝胶隔热阻燃设计`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p24-2.jpg`,
    },
  ],
  rn = { style: { "background-color": `var(--color-background)`, "padding-top": `4.8rem` } },
  an = { style: { "background-color": `var(--color-background)` } },
  on = a({
    __name: `P7i`,
    setup(e) {
      return (e, t) => (
        i(),
        f(
          o,
          null,
          [
            c(ee, { id: `p7i`, name: `小鹏P7i`, price: `249900` }),
            c(g, {
              id: `p7i`,
              title: `小鹏全新P7i`,
              subtitle: `超智能轿跑`,
              src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p1.jpg`,
            }),
            c(w, {
              title: `经典美学，再进阶`,
              src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p2.jpg`,
            }),
            m(`div`, rn, [c(_, { options: n(ot) }, null, 8, [`options`])]),
            c(
              b,
              {
                id: `p7i`,
                name: `P7i`,
                title: `星际绿/新月银外观新色`,
                subtitle: `灵感来自浩瀚宇宙，凸显先锋探索品质`,
                "name-icon-url": `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p7i-logo.svg`,
                options: n(st),
              },
              null,
              8,
              [`options`],
            ),
            c(P),
            c(w, {
              title: `全新内饰，尽释艺术与科技`,
              subtitle: `气宇灰内饰，简约科技，包容一切想象空间`,
              src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p6.jpg`,
            }),
            c(S, { options: n(ct) }, null, 8, [`options`]),
            c(M),
            c(S, { options: n($) }, null, 8, [`options`]),
            c(
              w,
              {
                title: `超级智能，跨代引领`,
                subtitle: `领先，让智能辅助驾驶成为日常`,
                src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p10.jpg`,
              },
              {
                more: u(() => [
                  c(
                    h,
                    { color: `#fff`, arrow: ``, "arrow-color": `#fff` },
                    { default: u(() => [...(t[0] ||= [l(`预约试驾`, -1)])]), _: 1 },
                  ),
                ]),
                _: 1,
              },
            ),
            m(`div`, null, [
              c(E, { title: `<span class='en'>XNGP</span>智能辅助驾驶系统` }),
              c(S, { options: n(lt), style: { "padding-top": `0` } }, null, 8, [`options`]),
            ]),
            m(`div`, an, [
              c(E, { title: `端到端全场景智能辅助驾驶` }),
              c(_, { options: n(ut), style: { "padding-top": `0` } }, null, 8, [`options`]),
            ]),
            c(at),
            c(le),
            c(
              C,
              { options: n(dt) },
              {
                title: u(() => [
                  c(E, {
                    color: `#fff`,
                    title: `<span class='en'>“Live”</span>搬上车，享受更沉浸`,
                  }),
                ]),
                _: 1,
              },
              8,
              [`options`],
            ),
            c(oe),
            c(w, {
              title: `顶级驾控，智能驾趣`,
              subtitle: `百公里加速<sup>3</sup>快至3.9s，峰值扭矩757N∙m，百公里刹停<sup>3</sup>距离33.3m`,
              src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p17.jpg`,
            }),
            c(C, { options: n(en) }, null, 8, [`options`]),
            c(D, { options: n(tn) }, null, 8, [`options`]),
            c(w, {
              title: `智能四驱扭矩分配系统`,
              subtitle: `日常通勤，全时后驱；复杂路况，智能四驱`,
              src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p20.jpg`,
              static: ``,
            }),
            c(H),
            c(tt),
            m(`div`, null, [
              c(w, {
                title: `极速补能，全面升级`,
                subtitle: `最高CLTC 702KM续航，无忧远行<sup>6</sup>`,
                src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p7i/p23.jpg`,
              }),
              c(x, {
                id: `p7i`,
                name: `P7i`,
                options: [
                  { name: `充电10-80%<sup>7</sup>`, value: 29, unit: `分钟` },
                  { name: `最快10分钟充电<sup>8</sup>`, value: 240, unit: `km` },
                ],
              }),
            ]),
            c(
              C,
              { options: n(nn) },
              { title: u(() => [c(E, { color: `#fff`, title: `领先安全，自由驾趣` })]), _: 1 },
              8,
              [`options`],
            ),
            c(J),
            c(U),
          ],
          64,
        )
      );
    },
  });
export { on as default };
