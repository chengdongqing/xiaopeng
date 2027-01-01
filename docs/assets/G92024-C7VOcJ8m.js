import {
  C as e,
  P as t,
  R as n,
  S as r,
  _ as i,
  c as a,
  d as o,
  g as s,
  h as c,
  k as l,
  p as u,
  t as d,
  u as f,
} from "./index-BF8tOhzB.js";
import { t as p } from "./CarBanner-Db0hyl8O.js";
import { n as m, r as h, t as g } from "./CarFooter-MU35aq6j.js";
import { a as _, i as v, n as y, r as b, t as x } from "./TabsSwiper-BHrQCinu.js";
import { t as S } from "./FullSceneVoiceV2-CJiTnS7u.js";
import { t as C } from "./NameDescriptionGroup-ENYhpuYW.js";
import { i as w, o as T, r as E } from "./ReserveForm-DJ8u5dX0.js";
import { t as D } from "./WaterfallFlow-B1BBPRxV.js";
import { t as O } from "./ImageCardsRow-B7e6uKj5.js";
import { t as k } from "./Button-B5xzKzdJ.js";
var A = [
    {
      title: `充上即充沛，咖啡一杯澎湃加倍`,
      subtitle: `快至20min，充电10%~80%<sup>3</sup>，普通桩充电功率提升不止一倍<sup>4</sup>`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p9-2-1.jpg`,
    },
    {
      title: `高能低耗，起步就是从容领跑`,
      subtitle: `同级领先百公里综合工况电耗15.2kW·h*`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p9-2-2.jpg`,
    },
    {
      title: `说走就走，路途再远从不焦虑`,
      subtitle: `至高702km无忧续航<sup>5</sup>`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p9-2-3.jpg`,
    },
  ],
  j = i({
    __name: `SectionCharging`,
    setup(e) {
      return (e, n) => (
        r(),
        u(`div`, null, [
          s(w, {
            title: `快点出发，留时间慢慢感受`,
            subtitle: `全域800V高压SiC碳化硅超充平台，媲美加油的补能体验`,
            src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p9-1.jpg`,
            style: { height: `167.5rem` },
          }),
          s(y, {
            id: `g92024`,
            name: `2024款G9`,
            options: [{ name: `最大充电功率`, value: 755, unit: `km` }],
            style: { bottom: `85rem` },
          }),
          s(
            O,
            {
              options: t(A),
              "item-width": `41.8rem`,
              style: {
                position: `absolute`,
                bottom: `12rem`,
                left: `50%`,
                transform: `translateX(-50%)`,
                padding: `0`,
              },
            },
            null,
            8,
            [`options`],
          ),
        ])
      );
    },
  }),
  M = [
    {
      name: `标准模式`,
      description: `动力响应适中，兼顾续航里程和驾驶性能`,
      iconUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g6/v1_5/driving-icon1.svg`,
    },
    {
      name: `舒适模式`,
      description: `动力响应平缓，乘坐体验更舒适`,
      iconUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g6/v1_5/driving-icon2.svg`,
    },
    {
      name: `运动模式`,
      description: `动力响应快，体验超强的驾驶乐趣`,
      iconUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g6/v1_5/driving-icon3.svg`,
    },
    {
      name: `脱困模式`,
      description: `动力响应平稳，可获得整车最大扭矩，提升脱困能力`,
      iconUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g6/v1_5/driving-icon5.svg`,
    },
    {
      name: `弹射模式`,
      description: `动力响应更快，充分释放车辆性能，享受畅快推背感`,
      iconUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g6/v1_5/driving-icon4.svg`,
    },
    {
      name: `极客模式`,
      description: `可自由调节多项功能参数，享受个性化的驾驶乐趣`,
      iconUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/driving-icon6.svg`,
    },
  ],
  N = { class: `container` },
  P = { class: `modes` },
  F = [`src`],
  I = [`innerHTML`],
  L = { class: `description` },
  R = { class: `bottom` },
  z = d(
    i({
      __name: `SectionDrivingModes`,
      setup(i) {
        return (i, o) => (
          r(),
          u(`div`, N, [
            s(T, {
              title: `<span class='en'>6</span>种驾驶模式*，随心切换，轻松驾驭各种天气和路况`,
            }),
            f(`div`, P, [
              (r(!0),
              u(
                a,
                null,
                e(
                  t(M),
                  (e) => (
                    r(),
                    u(`div`, { class: `mode-item`, key: e.name }, [
                      f(`img`, { src: e.iconUrl, alt: ``, class: `icon` }, null, 8, F),
                      f(`div`, { class: `name`, innerHTML: e.name }, null, 8, I),
                      f(`div`, L, n(e.description), 1),
                    ])
                  ),
                ),
                128,
              )),
            ]),
            f(`div`, R, [
              s(k, { arrow: `` }, { default: l(() => [...(o[0] ||= [c(`预约试驾`, -1)])]), _: 1 }),
            ]),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-64da54cb`]],
  ),
  ee = i({
    __name: `SectionFooter`,
    setup(e) {
      return (e, t) => (
        r(),
        o(
          g,
          { "car-id": `g9` },
          {
            remarks: l(() => [
              ...(t[0] ||= [
                f(
                  `p`,
                  null,
                  ` *画面渲染创意，仅做展示功能使用，并不代表交付车辆所搭载的UI和具体功能的标准。详情请后续留意小鹏汽车官方和销售门店，以最终实际交付车辆的情况为准。 `,
                  -1,
                ),
                f(
                  `p`,
                  null,
                  `*画面提及功能配置并非全系标配，部分功能需整车进行OTA获得，具体信息参看官方产品配置表。`,
                  -1,
                ),
                f(
                  `p`,
                  null,
                  ` *请遵守交通法规，谨慎驾驶，XPILOT智能辅助驾驶、XNGP智能辅助驾驶仅为辅助驾驶系统，请实时观察路面情况，避免危险情况发生。 `,
                  -1,
                ),
                f(
                  `p`,
                  null,
                  `1. 各车型感知元件及芯片数量参看官方产品配置表，508TOPS算力需通过双Orin芯片实现。`,
                  -1,
                ),
                f(
                  `p`,
                  null,
                  `2. XNet能够实现车外环境实时渲染展示，并非实时生成自动驾驶高精度地图。`,
                  -1,
                ),
                f(
                  `p`,
                  null,
                  ` 3. 数据来源于小鹏实验室，系在常温条件下使用小鹏S4充电桩测得，实际充电时间受使用情况、车辆状态以及使用环境等因素影响会有所差异。 `,
                  -1,
                ),
                f(
                  `p`,
                  null,
                  `4.数据来源于小鹏实验室，实际效果因车辆配置/状态、适配充电产品及使用环境等因素有所差异。`,
                  -1,
                ),
                f(`p`, null, `5. 在实验室特定环境下，按CLTC标准测试工况测试得出。`, -1),
                f(`p`, null, `6. 各车型可实现功能不同，详见官方产品配置表。`, -1),
                f(`p`, null, `7. 充气床垫非随车配送。`, -1),
                f(
                  `p`,
                  null,
                  ` 8. 仅支持部分车型，数据来源于小鹏实验室，系试验车辆在特定加载、SOC、及环境下的测试结果。 `,
                  -1,
                ),
                f(
                  `p`,
                  null,
                  ` 9. 由2024款小鹏G9的前序车型小鹏G9 702Max车型获得汽车健康联合研究中心2022年度“五星健康车”称号。 `,
                  -1,
                ),
                f(
                  `p`,
                  null,
                  `10. 由2024款小鹏G9的前序车小鹏G9获得，座舱内多个部位采用的材质于2022年获OEKO-TEX认证。`,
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
  B = [
    {
      title: `13项主动安全配置`,
      children: [
        {
          title: `6项侧向主动安全`,
          children: [
            `LDW车道偏离预警`,
            `LKA车道保持辅助`,
            `ELK车道紧急保持辅助`,
            `BSD盲区监测预警`,
            `LCA车道变换预警`,
            `DOW车门开启预警`,
          ],
        },
        {
          title: `5项前向主动安全`,
          children: [
            `FDM前向车距提示`,
            `FCW前向碰撞预警`,
            `AEB自动紧急制动`,
            `IHB智能远光灯`,
            `TSR交通标志识别`,
          ],
        },
        { title: `2项后向主动安全`, children: [`RCW后向碰撞预警`, `RCTA后方横向来车预警`] },
      ],
    },
    {
      title: `11项被动安全配置`,
      children: [
        [
          `主驾/副驾安全带(预紧限力式)`,
          `主驾MSB电动马达安全带`,
          `后排左/右侧3点式安全带(预紧限力式)`,
          `后排中间3点式安全带(紧急锁止式)`,
          `主/副驾安全气囊`,
          `前排左右侧气囊`,
          `前/后排头部侧气帘`,
          `ISOFIX儿童座椅接口`,
          `后排侧门电子儿童锁`,
          `座椅安全带未系提醒(全车)`,
          `TPMS胎压监测及实时显示`,
        ],
      ],
    },
  ],
  V = { class: `container` },
  H = { class: `card` },
  U = { class: `title` },
  W = { class: `subtitle` },
  G = d(
    i({
      __name: `SectionSecurityConfigurations`,
      setup(i) {
        return (i, o) => (
          r(),
          u(`div`, V, [
            f(`div`, H, [
              (r(!0),
              u(
                a,
                null,
                e(
                  t(B),
                  (t) => (
                    r(),
                    u(`div`, { key: t.title }, [
                      f(`div`, U, [c(n(t.title), 1), (o[0] ||= f(`span`, null, `(全系标配)`, -1))]),
                      s(
                        E,
                        { class: `list`, columns: Math.min(t.children.length, 2), gap: `6.4rem` },
                        {
                          default: l(() => [
                            (r(!0),
                            u(
                              a,
                              null,
                              e(
                                t.children,
                                (t, i) => (
                                  r(),
                                  u(`div`, { class: `column-item`, key: i }, [
                                    Array.isArray(t)
                                      ? (r(!0),
                                        u(
                                          a,
                                          { key: 1 },
                                          e(
                                            t,
                                            (e) => (
                                              r(),
                                              u(`div`, { class: `name`, key: e }, n(e), 1)
                                            ),
                                          ),
                                          128,
                                        ))
                                      : (r(),
                                        u(
                                          a,
                                          { key: 0 },
                                          [
                                            f(`div`, W, n(t.title), 1),
                                            (r(!0),
                                            u(
                                              a,
                                              null,
                                              e(
                                                t.children,
                                                (e) => (
                                                  r(),
                                                  u(`div`, { class: `name`, key: e }, n(e), 1)
                                                ),
                                              ),
                                              128,
                                            )),
                                          ],
                                          64,
                                        )),
                                  ])
                                ),
                              ),
                              128,
                            )),
                          ]),
                          _: 2,
                        },
                        1032,
                        [`columns`],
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
    [[`__scopeId`, `data-v-d7a3c826`]],
  ),
  K = [
    {
      title: `星际绿`,
      description: `穿越星际的光，透着冷峻，优雅的暗绿底色`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p3-1.jpg`,
    },
    {
      title: `暗夜黑`,
      description: `神秘气势，蕴含生生不息的能量`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p3-2.jpg`,
    },
    {
      title: `气宇灰`,
      description: `以淡雅格调，演绎科技之美`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p3-3.jpg`,
    },
  ],
  q = [
    {
      title: `情感化Robot Face`,
      description: `贯穿式日行灯进化出鹏翼之光，犀利非凡`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p2-1-1.jpg`,
    },
    {
      title: `智能科技显性化`,
      description: `双激光雷达完美融入前大灯，集成「太空晶体」造型，科技感呼之欲出`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p2-1-2.jpg`,
    },
    {
      title: `优雅无可比拟`,
      description: `短前悬、长后悬、修长前身，水平高腰线贯穿车身，切割出黄金比例`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p2-1-3.jpg`,
    },
  ],
  J = [
    {
      name: `星际绿`,
      paneUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/color/green-pane.svg`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/color/green.png`,
    },
    {
      name: `暗夜黑`,
      paneUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/color/black-pane.svg`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/color/black.png`,
    },
    {
      name: `星云白`,
      paneUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/color/white-pane.svg`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/color/white.png`,
    },
    {
      name: `新月银`,
      paneUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/color/sliver-pane.svg`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/color/sliver.png`,
    },
    {
      name: `星阙灰`,
      paneUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/color/grey-pane.svg`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/color/grey.png`,
    },
  ],
  Y = [
    {
      title: `城市NGP智能辅助驾驶`,
      description: `深度视觉感知融合 | 障碍物规避 | 智能路线规划 | 自动识别红绿灯 | 行人非机动车避让`,
      src: `https://vd.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p6-1.mp4`,
    },
    {
      title: `高速NGP智能辅助驾驶`,
      description: `自主规划高效路线 | 自动切换最优车道 | 主动变道超车`,
      src: `https://vd.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p6-2.mp4`,
    },
    {
      title: `VPA-L停车场记忆泊车`,
      description: `自主学习 | 不依赖地图 | 跨楼层记忆泊车`,
      src: `https://vd.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p6-3.mp4`,
    },
  ],
  X = [
    {
      title: `超强算力，全面感知`,
      description: `双NVIDIA DRIVE Orin芯片，算力高达508TOPS<br>最多31个感知元件，带来超强感知决策能力<sup>1</sup>`,
      src: `https://vd.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p7-1.mp4`,
    },
    {
      title: `XNet深度视觉神经网络`,
      description: `国内首个量产BEV视觉感知，360°超强环境感知<br>横向覆盖8车道，实时生成「3D高精地图」<sup>2</sup>，轻松坐拥“上帝视角”`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p7-2.jpg`,
    },
  ],
  Z = [
    {
      title: `免唤醒词`,
      subtitle: `无需唤醒词
毫秒级反应，说到即做到`,
      iconUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/voice-icon1.svg`,
    },
    {
      title: `120s连续对话`,
      subtitle: `120s不间断对话
多项指令同时执行`,
      iconUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/voice-icon3.svg`,
    },
    {
      title: `独立四音区`,
      subtitle: `智能识别四音区
多人指令互不打扰`,
      iconUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/voice-icon2.svg`,
    },
    {
      title: `无网络也可用`,
      subtitle: `无网/弱网状态
全车600+功能均可用`,
      iconUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/voice-icon4.svg`,
    },
  ],
  Q = [
    {
      title: `豪华舒适座椅`,
      description: `人体工学豪华座椅，无铬鞣Nappa真皮材质，前排舒享通风/加热/按摩，后排座椅靠背电动可调，支持座椅加热`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p12-1.jpg`,
      videoUrl: `https://vd.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p12-2.mp4`,
    },
    {
      title: `女王副驾`,
      description: `副驾配备专属腰部支撑、小腿腿托，展开后可享120°舒展姿态；尊享智能美妆空间、2.4K高清娱乐大屏`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p12-2.jpg`,
    },
    {
      title: `Xopera音乐厅`,
      description: `全车21个扬声器，小鹏自研声学算法，7.1.4声道，杜比全景声，按音乐厅标准设计的深海级静谧车内空间`,
      pictureUrl: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p12-3.jpg`,
    },
  ],
  $ = [
    {
      title: `双侧50W手机风冷无线快充`,
      description: `双充无需排队，更高充电功率；即放即充，电量无忧`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p13-1.jpg`,
    },
    {
      title: `双14.96英寸2.4K超高清智能屏`,
      description: `行业领先的高通骁龙SA8155P芯片，中控屏集成车辆控制功能，副驾娱乐屏可沉浸式追剧`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p13-2.jpg`,
    },
    {
      title: `灵活大空间`,
      description: `后排座椅向前放倒，后尾箱容积可由标准660L扩大至1576L`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p13-3.jpg`,
    },
  ],
  te = [
    {
      title: `移动的豪华星空房`,
      description: `前后排座椅可放倒，充气床垫“一键成床”<sup>7</sup>，享受纵深超2.03m的超大睡眠空间<br>1.25㎡超大Low-E+双层镀银全景天幕，任星光洒满眼底`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p14-1.jpg`,
    },
    {
      title: `智慧多场景座舱`,
      description: `根据个性化需求定制场景，满足触发条件即可执行；400+车端功能自由组合，创享更便捷的灵感生活`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p14-2.jpg`,
    },
  ],
  ne = [
    {
      title: `智能四驱扭矩分配系统`,
      description: `日常通勤，全时后驱；复杂路况，智能四驱
带来更高的性能极限、更卓越的操控稳定性`,
      src: `https://vd.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p17-1.mp4`,
      children: [
        { name: `毫秒级响应`, value: `22`, unit: `ms` },
        { name: `扭矩控制精度`, value: `＜±5`, unit: `%` },
      ],
    },
    {
      title: `极客模式专属ID记忆功能*`,
      description: `自由调节多项功能参数，享受个性化的驾驶乐趣
联动驾驶员ID，按喜好提前设置车辆
一上车，即是你的专属座驾`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p17-2.jpg`,
    },
  ],
  re = [
    {
      title: `旗舰级安全标准`,
      description: `中国C-NCAP和欧洲E-NCAP双五星安全标准设计、中保研CACSI GOOD多重安全标准设计<br>旗舰级钢铝混合笼式车身，十六道环形安全防护设计，座舱坚如磐石`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p19-1.jpg`,
    },
    {
      title: `自研无热蔓延电池`,
      description: `采用智能密闭舱式电池管理系统，小鹏Pack第二代密封技术，支持IP68级防护能力`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p19-3.jpg`,
    },
    {
      title: `五星健康车*`,
      description: `荣获汽车健康联合研究中心“五星健康车”<sup>9</sup>认证（2022年） <br>国内首获OEKO-TEX &amp; Leather Standard婴幼儿接触级产品双重认证的中国车企<sup>10</sup>（2022年）`,
      src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p19-2.jpg`,
    },
  ],
  ie = { style: { "text-align": `center` } },
  ae = i({
    __name: `G92024`,
    setup(e) {
      return (e, n) => (
        r(),
        u(
          a,
          null,
          [
            s(v, { id: `g92024`, name: `2024款G9`, price: `263900` }),
            s(p, {
              id: `g92024`,
              title: `<span class='en'>2024</span>款小鹏<span class='en'>G9</span>`,
              subtitle: `超智驾豪华纯电SUV`,
              src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p1-1.jpg`,
            }),
            s(w, {
              title: `从容气度自成大家风范`,
              subtitle: `生动力渐消曲面，智能与豪华的优雅相融，曲面之上光影流动，如风过留痕，顺畅而舒展`,
              src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p2-1.jpg`,
            }),
            s(T, { title: `全新车色登场，广纳无限可能` }),
            s(
              m,
              { title: `全新车色登场，广纳无限可能`, options: t(K), style: { "padding-top": `0` } },
              null,
              8,
              [`options`],
            ),
            s(b, { options: t(q) }, null, 8, [`options`]),
            s(
              _,
              {
                id: `g92024`,
                name: `G9`,
                title: `至臻本色 格调不显自彰`,
                "name-icon-url": `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/g9-logo.svg`,
                options: t(J),
                style: { "background-color": `var(--color-background)` },
              },
              null,
              8,
              [`options`],
            ),
            s(w, {
              title: `笃定的路，交给感知带路`,
              src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p5-1.jpg`,
            }),
            f(`p`, null, [
              s(T, {
                title: `<span class='en'>XNGP</span> 智能辅助驾驶系统`,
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
              s(x, { options: t(Y) }, null, 8, [`options`]),
            ]),
            s(b, { options: t(X) }, null, 8, [`options`]),
            f(`p`, null, [
              s(w, {
                static: ``,
                title: `言语之间，前后安排妥当`,
                src: `https://vd.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p8-1.mp4`,
                style: { height: `132.6rem`, "min-height": `69vw` },
              }),
              s(S, { options: t(Z) }, null, 8, [`options`]),
            ]),
            s(j),
            s(D, {
              options: [
                {
                  title: `不止充电快
电耗低，续航实
长途行驶不再焦虑`,
                  description: `采用第三代半导体SiC，相对上一代硅半导体IGBT，各高压部件、电驱部件的能耗大幅降低，长途行驶无压力`,
                  src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p10-1.jpg`,
                },
              ],
              "default-reverse": ``,
              style: { padding: `2rem 0 4.4rem 0` },
            }),
            f(`p`, null, [
              s(w, {
                title: `任世界喧嚣，此处安放自我`,
                src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p11-1.jpg`,
              }),
              s(C, {
                options: [
                  { name: `2998mm超长轴距大空间`, description: `广阔空间随心徜徉` },
                  { name: `270°环抱式柔软皮质包覆`, description: `亲肤触感温润柔软` },
                ],
                style: {
                  width: `69rem`,
                  position: `absolute`,
                  left: `50%`,
                  bottom: `6.4rem`,
                  transform: `translateX(-50%)`,
                },
              }),
            ]),
            s(
              m,
              { options: t(Q), style: { "background-color": `var(--color-background)` } },
              null,
              8,
              [`options`],
            ),
            s(b, { options: t($) }, null, 8, [`options`]),
            f(`p`, null, [
              s(T, {
                title: `大开想象，尽释生活灵感`,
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
              s(x, { options: t(te) }, null, 8, [`options`]),
            ]),
            f(`p`, null, [
              s(w, {
                title: `驰骋纵横，天地尽在于心`,
                src: `https://s.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p15-1.jpg`,
              }),
              s(h, {
                options: [
                  { name: `百公里加速<sup>8</sup>`, value: 3.9, unit: `S` },
                  { name: `整车最大功率`, value: 405, unit: `kW` },
                  { name: `峰值扭矩`, value: 717, unit: `N·m` },
                ],
                style: {
                  width: `61.6rem`,
                  position: `absolute`,
                  left: `50%`,
                  bottom: `6.4rem`,
                  transform: `translateX(-50%)`,
                },
              }),
            ]),
            f(`p`, ie, [
              s(T, {
                title: `智能双腔空气悬架`,
                subtitle: `德国进口智能双腔空气弹簧搭配智能可变阻尼减震器，德系顶尖工程团队精细底盘调校，小鹏全栈自研智能域控软硬件<br>山路弯道，自信姿态稳定，起伏不平，始终平稳从容`,
              }),
              (n[0] ||= f(
                `video`,
                {
                  src: `https://vd.xiaopeng.com/xp-fe/mainsite/2023/g92024/v2/Gu72d34fs245/p16-1.mp4`,
                  style: { width: `132rem`, height: `74.2rem` },
                  autoplay: ``,
                  muted: ``,
                  loop: ``,
                },
                null,
                -1,
              )),
            ]),
            s(D, { options: t(ne) }, null, 8, [`options`]),
            s(z),
            f(`p`, null, [
              s(T, {
                title: `坐拥安稳，全方位应对自如`,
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
              s(x, { options: t(re) }, null, 8, [`options`]),
            ]),
            s(G),
            s(ee),
          ],
          64,
        )
      );
    },
  });
export { ae as default };
