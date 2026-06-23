import {
  A as e,
  C as t,
  F as n,
  _ as r,
  f as i,
  h as a,
  p as o,
  t as s,
  u as c,
  v as l,
  w as u,
  y as d,
  z as f,
} from "./index-GtOZaCMe.js";
import { t as p } from "./Button-CtEyQpox.js";
import { t as m } from "./CarBanner-DX4vaFpQ.js";
import { n as h, t as g } from "./CarFooter-CmQ40H3U.js";
import { i as _, o as v } from "./ReserveForm-CHZbEOeQ.js";
import { a as y, i as b, n as x, r as S, t as C } from "./TabsSwiper-Dqr4qKcf.js";
import { t as w } from "./NameDescriptionGroup-BCB6yLM2.js";
import { t as T } from "./WaterfallFlow-H6VQ_524.js";
import { t as E } from "./ImageCardsRow-DQxOBaMs.js";
var D = d({
    __name: `SectionFooter`,
    setup(n) {
      return (n, a) => (
        t(),
        o(
          g,
          { "car-id": `p5` },
          {
            remarks: e(() => [
              ...(a[0] ||= [
                i(
                  `p`,
                  null,
                  ` *画面渲染创意，仅做展示功能使用，并不代表交付车辆所搭载的UI和具体功能的标准。详情请后续留意小鹏汽车官方和销售门店，以最终实际交付车辆的情况为准。 `,
                  -1,
                ),
                i(
                  `p`,
                  null,
                  `*画面提及功能配置并非全系标配，部分功能需整车进行OTA获得，具体信息参看官方产品配置表。`,
                  -1,
                ),
                i(
                  `p`,
                  null,
                  ` *请遵守交通法规，谨慎驾驶，XPILOT智能辅助驾驶、XNGP智能辅助驾驶仅为辅助驾驶系统，请实时观察路面情况，避免危险情况发生。 `,
                  -1,
                ),
                i(`p`, null, `*除特别标注外，性能参数值均在标准配置状态下测试得出。`, -1),
                i(
                  `p`,
                  null,
                  `1、数据来源于小鹏实验室，系部分车型特定条件实验数据，实际使用可能有所差异。`,
                  -1,
                ),
                i(
                  `p`,
                  null,
                  `2、画面提及功能及感应元件并非全系标配，具体信息参看官方产品配置表。`,
                  -1,
                ),
                i(
                  `p`,
                  null,
                  ` 3、充电时间数据来源于小鹏实验室，系部分车型特定条件下直流快充时间，实际效果因车辆配置 / 状态、适配充电产品以及使用环境等因素有所差异。 `,
                  -1,
                ),
                i(
                  `p`,
                  null,
                  [
                    r(
                      ` 4、均由2024款小鹏P5的前序车型小鹏P5获得，资料来源：J.D.POWER 2023中国新能源汽车新车质量研究`,
                    ),
                    i(`sup`, null, `SM`),
                    r(`（NEV-IQS）、C-AHI中国汽车健康指数2022年评级结果。 `),
                  ],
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
  O = [
    {
      title: `14项主动安全功能`,
      children: [
        `四向雷达预警`,
        `FCW前向碰撞预警`,
        `AEB自动紧急制动`,
        `TSR交通标志识别`,
        `BSD盲区监测预警`,
        `DOW车门开启预警`,
        `LDW车道偏离预警`,
        `LKA车道保持辅助`,
        `ELK车道紧急保持辅助`,
        `RCW后向碰撞预警`,
        `RCTA后方横向来车预警`,
        `IHB智能远光灯（自动切换远近光）`,
        `窄路辅助（低速靠近障碍物自动开启环视影像）`,
        `后驻车雷达`,
      ],
    },
    {
      title: `15项被动安全功能`,
      children: [
        `主驾/副驾安全带（预紧限力式）`,
        `后排左/右侧3点式安全带（预紧限力式）`,
        `后排中间3点式安全带（紧急锁止式）`,
        `主/副驾安全气囊`,
        `前排侧气囊`,
        `前/前/后排头部气囊（气帘）`,
        `前排安全带未系提醒`,
        `后排安全带未系提醒（仅仪表显示）`,
        `ESP9.3车身稳定系统`,
        `EPB电子驻车制动`,
        `AVH自动驻车`,
        `HDC陡坡缓降`,
        `SCM二次碰撞减缓`,
        `TPMS胎压监测及实时显示`,
        `随车工具包`,
      ],
    },
  ],
  k = { class: `container` },
  A = { class: `title` },
  j = { class: `children` },
  M = s(
    d({
      __name: `SectionSecurityConfigurations`,
      setup(e) {
        return (e, r) => (
          t(),
          a(`div`, k, [
            (t(!0),
            a(
              c,
              null,
              u(
                n(O),
                (e) => (
                  t(),
                  a(`div`, { key: e.title }, [
                    i(`div`, A, f(e.title), 1),
                    i(`div`, j, [
                      (t(!0),
                      a(
                        c,
                        null,
                        u(e.children, (e) => (t(), a(`div`, { class: `item`, key: e }, f(e), 1))),
                        128,
                      )),
                    ]),
                  ])
                ),
              ),
              128,
            )),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-2c13e39a`]],
  ),
  N = [
    {
      name: `星际绿`,
      paneUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/color/green-pane.svg`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/color/green.png`,
    },
    {
      name: `新月银`,
      paneUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/color/silver-pane.svg`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/color/silver.png`,
    },
    {
      name: `星云白`,
      paneUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/color/white-pane.svg`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/color/white.png`,
    },
    {
      name: `星湖灰`,
      paneUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/color/grey-pane.svg`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/color/grey.png`,
    },
    {
      name: `暗夜黑`,
      paneUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/color/black-pane.svg`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/color/black.png`,
    },
  ],
  P = [
    {
      description: `新增气宇灰内饰配色
从座椅到顶棚，同色系一体化设计`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p6-1.jpg`,
    },
    {
      description: `全系前排座椅标配分体式航空头枕
前排座椅加热/通风（Pro车型）`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p6-2.jpg`,
    },
    {
      description: `越级全景天幕
全系标配电动遮阳帘`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p6-3.jpg`,
    },
    {
      description: `中控台软质包覆
以质感诠释科技美学`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p6-4.jpg`,
    },
  ],
  F = [
    {
      title: `后排腿部空间991mm`,
      description: `近1m后排纵向空间，身高1.8m也能舒展落座`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p8-1.jpg`,
    },
    {
      title: `后备箱空间450L`,
      description: `轻松放置5个20寸行李箱`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p8-2.jpg`,
    },
    {
      title: `26处车内储物空间`,
      description: `让所有物品各就各位`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p8-3.jpg`,
    },
  ],
  I = [
    {
      title: `一人场景`,
      description: `副驾座椅完全放倒，还能轻松装载直径65cm的瑜伽球等健身装备`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p9-1.jpg`,
    },
    {
      title: `二人场景`,
      description: `二人宽敞乘坐的同时，还装得下包括露营车、桌椅在内的露营装备，户外也可以舒适且精致`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p9-2.jpg`,
    },
    {
      title: `家庭场景`,
      description: `前排座椅全部放平，打造三个人的宽敞大床，后备箱还装得下折叠自行车、行李箱、帐篷包等全家出行所需`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p9-3.jpg`,
    },
    {
      title: `宠物场景`,
      description: `和爱宠出发去海边度假，无论是冲浪板、游泳圈、沙滩躺椅还是Ta最爱的飞盘，通通带上，一个不落`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p9-4.jpg`,
    },
  ],
  L = [
    {
      title: `高速NGP智能导航辅助驾驶`,
      description: `多车道自主行驶｜自动识别上下匝道｜自动变道超车`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p12-1.jpg`,
    },
    {
      title: `城市场景辅助驾驶`,
      description: `ACC自适应巡航｜LCC车道居中辅助｜ALC智能辅助变道`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p12-2.jpg`,
    },
  ],
  R = [
    {
      description: `手机遥控泊车`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p14-1.jpg`,
    },
    {
      description: `VPA停车场记忆泊车`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p14-2.jpg`,
    },
    {
      description: `EAP超级智能泊车辅助
支持平行/垂直/斜列式车位识别及泊入`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p14-3.jpg`,
    },
  ],
  z = {
    style: { position: `absolute`, bottom: `8rem`, left: `50%`, transform: `translateX(-50%)` },
  },
  B = { style: { "text-align": `center`, "margin-bottom": `11.5rem` } },
  V = { style: { "background-color": `var(--color-background)` } },
  H = {
    style: { position: `absolute`, bottom: `8rem`, left: `50%`, transform: `translateX(-50%)` },
  },
  U = { style: { "padding-bottom": `12rem`, "text-align": `center` } },
  W = { style: { "background-color": `var(--color-background)` } },
  G = d({
    __name: `P52024`,
    setup(o) {
      return (o, s) => (
        t(),
        a(
          c,
          null,
          [
            l(b, { id: `p52024`, name: `2024款P5`, price: `156900` }),
            l(m, {
              id: `p52024`,
              title: `<span class='en'>2024</span>款小鹏<span class='en'>P5</span>`,
              subtitle: `「真智享」越级轿车`,
              src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p1.jpg`,
            }),
            l(_, {
              title: `全新造型`,
              subtitle: `这一刻，活力尽现`,
              src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p2.jpg`,
            }),
            l(E, {
              options: [
                {
                  title: `AERO FACE流线悦动前脸造型`,
                  subtitle: `标志性“X元素”融入一体化大灯设计`,
                  src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p3-1.jpg`,
                },
                {
                  title: `0.218Cd超低风阻<sup>1</sup>`,
                  subtitle: `动感姿态蓄势待发`,
                  src: `https://vd.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p3-2.mp4`,
                },
              ],
            }),
            l(
              y,
              {
                id: `p52024`,
                title: `焕新配色，为生活注入灵动色彩`,
                subtitle: `新月银/星际绿搭配黑双色车身，灵感来自宇宙星系，充满好奇与向往`,
                "name-icon-url": `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/color/p5-logo.svg`,
                name: `P5`,
                options: n(N),
                style: { "background-color": `var(--color-background)` },
              },
              null,
              8,
              [`options`],
            ),
            l(_, {
              title: `星轨环抱式座舱`,
              src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p5.jpg`,
              static: ``,
            }),
            l(h, { options: n(P) }, null, 8, [`options`]),
            i(`div`, null, [
              l(_, {
                title: `越级空间`,
                subtitle: `这一刻，舒享宽阔`,
                src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p7.jpg`,
              }),
              l(w, {
                options: [
                  { name: `4860mm`, description: `超长车身` },
                  { name: `2768mm`, description: `长轴距` },
                ],
                style: {
                  width: `35rem`,
                  position: `absolute`,
                  left: `50%`,
                  bottom: `6.4rem`,
                  transform: `translateX(-50%)`,
                },
              }),
            ]),
            l(S, { options: n(F) }, null, 8, [`options`]),
            l(C, { options: n(I) }, null, 8, [`options`]),
            i(`div`, null, [
              l(_, {
                title: `超强智能`,
                subtitle: `这一刻，自在随心`,
                src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p10.jpg`,
              }),
              i(`div`, z, [
                l(
                  p,
                  { color: `#fff`, arrow: ``, "arrow-color": `#fff` },
                  { default: e(() => [...(s[0] ||= [r(`预约试驾`, -1)])]), _: 1 },
                ),
              ]),
            ]),
            i(`div`, B, [
              l(v, {
                title: `360°视界，环境精准感知<sup>2</sup>`,
                subtitle: `毫米波雷达×5｜感知摄像头×12｜超声波雷达×12｜车内摄像头×1｜Xavier芯片 算力30TOPS`,
              }),
              (s[1] ||= i(
                `img`,
                {
                  alt: ``,
                  src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p11.jpg`,
                  style: { width: `99rem`, height: `56.4rem`, "border-radius": `0.4rem` },
                },
                null,
                -1,
              )),
            ]),
            i(`div`, null, [
              l(v, {
                title: `多场景智能辅助驾驶`,
                color: `#fff`,
                style: {
                  "z-index": `1`,
                  position: `absolute`,
                  top: `12rem`,
                  left: `50%`,
                  transform: `translateX(-50%)`,
                  padding: `0`,
                },
              }),
              l(C, { options: n(L) }, null, 8, [`options`]),
            ]),
            l(E, {
              options: [
                {
                  title: `SR环境模拟显示`,
                  subtitle: `12.3英寸高清全液晶智能仪表 | 15.6英寸悬浮全触控屏`,
                  src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p13-1.jpg`,
                },
                {
                  title: `车道级导航`,
                  subtitle: `模拟三维现实道路，实现车辆实时车道级定位`,
                  src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p13-2.jpg`,
                },
              ],
            }),
            i(`div`, V, [
              l(v, { title: `智能泊车，让泊车更轻松` }),
              l(h, { options: n(R), style: { "padding-top": `0` } }, null, 8, [`options`]),
            ]),
            i(`div`, null, [
              l(v, {
                title: `Xmart OS 3.6.0`,
                subtitle: `智能化带来越级用车体验`,
                style: { "padding-bottom": `0` },
              }),
              l(E, {
                options: [
                  {
                    title: `高通骁龙SA8155P旗舰级数字座舱平台`,
                    subtitle: `更便捷、更愉悦的座舱体验`,
                    src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p15-1.jpg`,
                  },
                  {
                    title: `全场景语音`,
                    subtitle: `可见即可说｜语义打断｜多轮对话｜双音区识别`,
                    src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p15-2.jpg`,
                  },
                ],
                style: { "padding-top": `6.4rem`, "padding-bottom": `14.4rem` },
              }),
            ]),
            l(_, {
              src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p16-1.jpg`,
              "video-url": `https://vd.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p16-1.mp4`,
              static: ``,
            }),
            i(`div`, null, [
              l(_, {
                title: `全程护航`,
                subtitle: `这一刻 安心出发`,
                src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p17-1.jpg`,
              }),
              i(`div`, H, [
                l(
                  p,
                  { color: `#fff`, arrow: ``, "arrow-color": `#fff` },
                  { default: e(() => [...(s[2] ||= [r(`预约试驾`, -1)])]), _: 1 },
                ),
              ]),
            ]),
            l(T, {
              options: [
                {
                  title: `智能热管理系统（含集成热泵）<sup>1</sup>`,
                  description: `采用第三代半导体SiC，相对上一代硅半导体IGBT，各高压部件、电驱部件的能耗大幅降低，长途行驶无压力`,
                  src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p18-2.jpg`,
                },
              ],
              style: { padding: `6rem 0` },
            }),
            i(`div`, null, [
              l(_, {
                title: `超充能力<sup>3</sup>`,
                subtitle: `30%-80%充电时间最快30分钟，5%-80%充电时间最快43分钟`,
                src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p19.jpg`,
                static: ``,
              }),
              l(x, { id: `p52024`, name: `2024款P5` }),
            ]),
            i(`div`, U, [
              l(v, {
                title: `整车OTA升级`,
                subtitle: `支持全生命周期整车OTA，带来持续焕新的进化体验`,
              }),
              (s[3] ||= i(
                `img`,
                {
                  alt: ``,
                  src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p20-1.jpg`,
                  style: { width: `99rem`, height: `55.6rem`, "border-radius": `0.4rem` },
                },
                null,
                -1,
              )),
            ]),
            i(`div`, W, [
              l(v, { title: `为你的安全，全力以赴` }),
              l(S, {
                options: [
                  {
                    title: `主被动安全`,
                    description: `14项主动安全功能、15项被动安全功能`,
                    src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p21-1.jpg`,
                  },
                  {
                    title: `电池安全`,
                    description: `电池包IP68级超强防水｜电池包内部干湿分离｜智能安全热管控`,
                    src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p21-2.jpg`,
                  },
                ],
                style: { "padding-top": `0` },
              }),
            ]),
            l(E, {
              options: [
                {
                  title: `JD POWER 2023`,
                  subtitle: `中国新能源汽车新车质量研究，中型纯电动轿车榜首<sup>4</sup>`,
                  src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p22-1.jpg`,
                },
                {
                  title: `C-AHI`,
                  subtitle: `中国汽车健康指数，四项测试全五星评价<sup>4</sup>`,
                  src: `https://vd.xiaopeng.com/xp-fe/mainsite/2023/p52024/v2/k7zhyd353nB2/p22-2.jpg`,
                },
              ],
            }),
            l(M),
            l(D),
          ],
          64,
        )
      );
    },
  });
export { G as default };
