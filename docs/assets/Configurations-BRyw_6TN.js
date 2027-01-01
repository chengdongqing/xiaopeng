import {
  A as e,
  C as t,
  F as n,
  L as r,
  M as i,
  O as a,
  P as o,
  R as s,
  S as c,
  _ as l,
  a as u,
  b as d,
  c as f,
  d as p,
  f as m,
  g as h,
  h as g,
  l as _,
  n as v,
  p as y,
  t as b,
  u as x,
  x as S,
} from "./index-BF8tOhzB.js";
import { n as C, t as w } from "./utils-DBq9pQq8.js";
import { n as T, r as E, t as D } from "./useThrottle-aju4ylMO.js";
var O = (e, t, n) => {
  let r = t.lastIndexOf(`?`),
    i = e[r === -1 || r < t.lastIndexOf(`/`) ? t : t.slice(0, r)];
  return i
    ? typeof i == `function`
      ? i()
      : Promise.resolve(i)
    : new Promise((e, r) => {
        (typeof queueMicrotask == `function` ? queueMicrotask : setTimeout)(
          r.bind(
            null,
            Error(
              `Unknown variable dynamic import: ` +
                t +
                (t.split(`/`).length === n
                  ? ``
                  : `. Note that variables only represent file names one level deep.`),
            ),
          ),
        );
      });
};
function k(e) {
  let t = i(``),
    n = i([]),
    r = i([]),
    a = E(),
    { params: o } = T(),
    s = o.id;
  return (
    O(
      Object.assign({
        "./configs/g6.ts": () => v(() => import(`./g6-DW593_AM.js`), []),
        "./configs/g92024.ts": () => v(() => import(`./g92024-CVygiAT2.js`), []),
        "./configs/p52024.ts": () => v(() => import(`./p52024-DR7R-J74.js`), []),
        "./configs/p7i.ts": () => v(() => import(`./p7i-BVWZQ84_.js`), []),
      }),
      `./configs/${s}.ts`,
      3,
    )
      .then((e) => {
        ((t.value = e.name || w(s)), (n.value = e.configs), (r.value = e.remarks));
      })
      .catch(() => a.replace(`/`)),
    { name: t, configs: n, remarks: r, models: _(() => n.value[e.value]?.children) }
  );
}
function A(e) {
  let t = i(0),
    n = i([]);
  a(
    () => e.value,
    () => {
      setTimeout(() => {
        n.value = Array.from(document.querySelectorAll(`.table .title`));
      }, 1e3);
    },
  );
  let r = D(() => {
    n.value.forEach((e, n) => {
      document.documentElement.scrollTop >= e.offsetTop && (t.value = n);
    });
  });
  return (
    d(() => {
      window.addEventListener(`scroll`, r);
    }),
    S(() => {
      window.removeEventListener(`scroll`, r);
    }),
    t
  );
}
function j(e, t, n, r, i) {
  let { value: a, optional: o } = e[i].children[t].children[n].children[r];
  return typeof a == `string`
    ? a
    : a
      ? `●`
      : !a && o
        ? typeof o == `number`
          ? `○+${o}`
          : `○`
        : `—`;
}
function M(e, t, n, r, i) {
  if (e.length <= 1) return !1;
  let a = e.map((e) => e.children[n].children[r].children[i]) || [];
  return typeof a[0].value == `boolean` && !t
    ? !1
    : a.every(
        (e) =>
          e.value === a[0].value && (typeof e.value != `boolean` || e.optional === a[0].optional),
      );
}
var N = { key: 0 },
  P = [`innerHTML`],
  F = [`colspan`],
  I = l({
    __name: `TableRow`,
    props: {
      models: {},
      hiddenSameValueRow: { type: Boolean },
      name: {},
      index: {},
      index1: {},
      index2: {},
    },
    setup(e) {
      let n = e,
        r = _(() => M(n.models, n.hiddenSameValueRow, n.index, n.index1, n.index2));
      return (n, i) =>
        !e.hiddenSameValueRow || !r.value
          ? (c(),
            y(`tr`, N, [
              x(`td`, { innerHTML: e.name }, null, 8, P),
              (c(!0),
              y(
                f,
                null,
                t(
                  r.value ? 1 : e.models.length,
                  (t, n) => (
                    c(),
                    y(
                      `td`,
                      { colspan: r.value ? e.models.length : void 0, key: n },
                      s(o(j)(e.models, e.index, e.index1, e.index2, n)),
                      9,
                      F,
                    )
                  ),
                ),
                128,
              )),
            ]))
          : m(``, !0);
    },
  }),
  L = { class: `table` },
  R = { class: `price` },
  ee = { class: `title` },
  z = [`colspan`],
  B = [`id`],
  V = { key: 0, class: `subtitle` },
  H = [`colspan`],
  U = b(
    l({
      __name: `ConfigsTable`,
      props: { models: {}, hiddenSameValueRow: { type: Boolean } },
      setup(e) {
        return (n, r) => (
          c(),
          y(`table`, L, [
            x(`thead`, null, [
              x(`tr`, null, [
                (r[0] ||= x(`td`, null, null, -1)),
                (c(!0),
                y(
                  f,
                  null,
                  t(e.models, (e) => (c(), y(`td`, { key: e.subModelName }, s(e.subModelName), 1))),
                  128,
                )),
              ]),
              x(`tr`, R, [
                (r[1] ||= x(`td`, null, `全国建议零售价`, -1)),
                (c(!0),
                y(
                  f,
                  null,
                  t(
                    e.models,
                    (e) => (c(), y(`td`, { key: e.subModelName }, `¥` + s(o(C)(e.price)), 1)),
                  ),
                  128,
                )),
              ]),
            ]),
            x(`tbody`, null, [
              (c(!0),
              y(
                f,
                null,
                t(
                  e.models[0].children,
                  (n, r) => (
                    c(),
                    y(
                      f,
                      { key: n.title },
                      [
                        x(`tr`, ee, [
                          x(
                            `td`,
                            { colspan: e.models.length + 1 },
                            [
                              g(s(n.title) + ` `, 1),
                              x(`b`, { id: n.title, style: { top: `-28rem` } }, null, 8, B),
                            ],
                            8,
                            z,
                          ),
                        ]),
                        (c(!0),
                        y(
                          f,
                          null,
                          t(
                            n.children,
                            (n, i) => (
                              c(),
                              y(
                                f,
                                { key: n.title },
                                [
                                  n.title
                                    ? (c(),
                                      y(`tr`, V, [
                                        x(`td`, { colspan: e.models.length + 1 }, s(n.title), 9, H),
                                      ]))
                                    : m(``, !0),
                                  (c(!0),
                                  y(
                                    f,
                                    null,
                                    t(
                                      n.children,
                                      (t, n) => (
                                        c(),
                                        p(
                                          I,
                                          {
                                            key: t.name,
                                            models: e.models,
                                            "hidden-same-value-row": e.hiddenSameValueRow,
                                            name: t.name,
                                            index: r,
                                            index1: i,
                                            index2: n,
                                          },
                                          null,
                                          8,
                                          [
                                            `models`,
                                            `hidden-same-value-row`,
                                            `name`,
                                            `index`,
                                            `index1`,
                                            `index2`,
                                          ],
                                        )
                                      ),
                                    ),
                                    128,
                                  )),
                                ],
                                64,
                              )
                            ),
                          ),
                          128,
                        )),
                      ],
                      64,
                    )
                  ),
                ),
                128,
              )),
            ]),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-7cffaf01`]],
  ),
  W = { class: `header` },
  G = { class: `wrapper` },
  K = { class: `top-bar` },
  q = { class: `title` },
  J = { class: `models` },
  Y = [`onClick`],
  X = { class: `filter-bar` },
  Z = { class: `navs` },
  Q = [`href`, `onClick`],
  $ = { class: `table-wrapper` },
  te = { class: `remarks` },
  ne = b(
    l({
      __name: `Configurations`,
      setup(l) {
        let d = i(0),
          p = i(!1),
          { name: _, configs: v, remarks: b, models: S } = k(d),
          C = A(v);
        return (
          a(
            () => _.value,
            () => {
              document.title = `${_.value}参数配置表 | 小鹏汽车`;
            },
          ),
          (i, a) => (
            c(),
            y(
              f,
              null,
              [
                x(`div`, W, [
                  x(`div`, G, [
                    x(`div`, K, [
                      x(`div`, q, [x(`span`, null, s(o(_)), 1), (a[1] ||= g(` 配置表 `, -1))]),
                      x(`div`, J, [
                        (c(!0),
                        y(
                          f,
                          null,
                          t(
                            o(v),
                            (e, t) => (
                              c(),
                              y(
                                `div`,
                                {
                                  class: n([`model-item`, { active: t === d.value }]),
                                  key: e.modelName,
                                  onClick: (e) => (d.value = t),
                                },
                                s(e.modelName),
                                11,
                                Y,
                              )
                            ),
                          ),
                          128,
                        )),
                      ]),
                      (a[2] ||= x(`div`, null, null, -1)),
                    ]),
                    x(`div`, X, [
                      x(`label`, null, [
                        e(
                          x(
                            `input`,
                            {
                              type: `checkbox`,
                              "onUpdate:modelValue": (a[0] ||= (e) => (p.value = e)),
                            },
                            null,
                            512,
                          ),
                          [[u, p.value]],
                        ),
                        (a[3] ||= g(` 隐藏相同配置 `, -1)),
                      ]),
                    ]),
                  ]),
                ]),
                o(S)
                  ? (c(),
                    y(
                      f,
                      { key: 0 },
                      [
                        x(`div`, Z, [
                          (c(!0),
                          y(
                            f,
                            null,
                            t(
                              o(S)[0].children,
                              (e, t) => (
                                c(),
                                y(
                                  `a`,
                                  {
                                    class: n([`nav-item`, { active: t === o(C) }]),
                                    href: `#${e.title}`,
                                    key: e.title,
                                    onClick: (e) => (C.value = t),
                                  },
                                  s(e.title),
                                  11,
                                  Q,
                                )
                              ),
                            ),
                            128,
                          )),
                          x(
                            `i`,
                            { class: `slide`, style: r({ top: `calc(${o(C)} * 3.4rem` }) },
                            null,
                            4,
                          ),
                        ]),
                        x(`div`, $, [
                          h(U, { models: o(S), "hidden-same-value-row": p.value }, null, 8, [
                            `models`,
                            `hidden-same-value-row`,
                          ]),
                          x(`div`, te, [
                            (a[4] ||= x(`p`, null, `备注：`, -1)),
                            (a[5] ||= x(
                              `p`,
                              null,
                              `● 标准配置 ○ 选装配置 - 无此配置 ￥ 选配价格`,
                              -1,
                            )),
                            (c(!0),
                            y(
                              f,
                              null,
                              t(o(b), (e) => (c(), y(`p`, { key: e }, s(e), 1))),
                              128,
                            )),
                            (a[6] ||= x(`br`, null, null, -1)),
                            (a[7] ||= x(`br`, null, null, -1)),
                            (a[8] ||= x(
                              `p`,
                              null,
                              `*全国建议零售价格仅针对私人购买，不含非私人购买或用于营运的车辆；`,
                              -1,
                            )),
                            (a[9] ||= x(
                              `p`,
                              null,
                              ` *车型配置信息仅适用于一定生产月内生产的相应车型，不同生产月内生产的车型配置信息亦可能不同。电池续航里程及充电时间仅供参考，受实际使用情况影响而变化。配置表仅作为参考，实际情况应以销售店实际销售车辆为准； `,
                              -1,
                            )),
                            (a[10] ||= x(
                              `p`,
                              null,
                              `*除特别标注外，表中性能参数值均在标准配置状态下测试得出；`,
                              -1,
                            )),
                            (a[11] ||= x(
                              `p`,
                              null,
                              ` *智能辅助驾驶系统无法应对所有交通、天气与路况。驾驶员必须始终注意观察当前交通状况，如果智能辅助驾驶系统未能提供适当的转向辅助或者保持适当的车距与车速，则需要驾驶员主动干预。请阅读车主手册中有关此功能的所有章节，了解该功能的限制情况。驾驶员在使用功能前应意识到这些限制情况。在交通状况复杂多变、冰雪雨路面湿滑天气、道路积水或烂泥路面、能见度较差、崎岖山路或高速路入口出口等情况下，请谨慎使用。 `,
                              -1,
                            )),
                          ]),
                        ]),
                      ],
                      64,
                    ))
                  : m(``, !0),
              ],
              64,
            )
          )
        );
      },
    }),
    [[`__scopeId`, `data-v-ebc86ea7`]],
  );
export { ne as default };
