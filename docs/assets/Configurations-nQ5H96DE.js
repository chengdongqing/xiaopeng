import {
  C as e,
  F as t,
  I as n,
  N as r,
  R as i,
  S as a,
  _ as o,
  d as s,
  f as c,
  h as l,
  i as u,
  j as d,
  k as f,
  m as p,
  n as m,
  p as h,
  r as g,
  s as _,
  t as v,
  u as y,
  v as b,
  w as x,
  x as S,
  y as C,
  z as w,
} from "./index-GtOZaCMe.js";
import { t as T } from "./useThrottle-dzdujMm6.js";
import { n as E, t as D } from "./utils-DBq9pQq8.js";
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
  let t = r(``),
    n = r([]),
    i = r([]),
    a = u(),
    { params: o } = g(),
    c = o.id;
  return (
    O(
      Object.assign({
        "./configs/g6.ts": () => m(() => import(`./g6-DW593_AM.js`), []),
        "./configs/g92024.ts": () => m(() => import(`./g92024-CVygiAT2.js`), []),
        "./configs/p52024.ts": () => m(() => import(`./p52024-DR7R-J74.js`), []),
        "./configs/p7i.ts": () => m(() => import(`./p7i-BVWZQ84_.js`), []),
      }),
      `./configs/${c}.ts`,
      3,
    )
      .then((e) => {
        ((t.value = e.name || D(c)), (n.value = e.configs), (i.value = e.remarks));
      })
      .catch(() => a.replace(`/`)),
    { name: t, configs: n, remarks: i, models: s(() => n.value[e.value]?.children) }
  );
}
function A(e) {
  let t = r(0),
    n = r([]);
  f(
    () => e.value,
    () => {
      setTimeout(() => {
        n.value = Array.from(document.querySelectorAll(`.table .title`));
      }, 1e3);
    },
  );
  let i = T(() => {
    n.value.forEach((e, n) => {
      document.documentElement.scrollTop >= e.offsetTop && (t.value = n);
    });
  });
  return (
    S(() => {
      window.addEventListener(`scroll`, i);
    }),
    a(() => {
      window.removeEventListener(`scroll`, i);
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
  I = C({
    __name: `TableRow`,
    props: {
      models: {},
      hiddenSameValueRow: { type: Boolean },
      name: {},
      index: {},
      index1: {},
      index2: {},
    },
    setup(n) {
      let r = n,
        i = s(() => M(r.models, r.hiddenSameValueRow, r.index, r.index1, r.index2));
      return (r, a) =>
        !n.hiddenSameValueRow || !i.value
          ? (e(),
            l(`tr`, N, [
              c(`td`, { innerHTML: n.name }, null, 8, P),
              (e(!0),
              l(
                y,
                null,
                x(
                  i.value ? 1 : n.models.length,
                  (r, a) => (
                    e(),
                    l(
                      `td`,
                      { colspan: i.value ? n.models.length : void 0, key: a },
                      w(t(j)(n.models, n.index, n.index1, n.index2, a)),
                      9,
                      F,
                    )
                  ),
                ),
                128,
              )),
            ]))
          : p(``, !0);
    },
  }),
  L = { class: `table` },
  R = { class: `price` },
  ee = { class: `title` },
  z = [`colspan`],
  B = [`id`],
  V = { key: 0, class: `subtitle` },
  H = [`colspan`],
  U = v(
    C({
      __name: `ConfigsTable`,
      props: { models: {}, hiddenSameValueRow: { type: Boolean } },
      setup(n) {
        return (r, i) => (
          e(),
          l(`table`, L, [
            c(`thead`, null, [
              c(`tr`, null, [
                (i[0] ||= c(`td`, null, null, -1)),
                (e(!0),
                l(
                  y,
                  null,
                  x(n.models, (t) => (e(), l(`td`, { key: t.subModelName }, w(t.subModelName), 1))),
                  128,
                )),
              ]),
              c(`tr`, R, [
                (i[1] ||= c(`td`, null, `全国建议零售价`, -1)),
                (e(!0),
                l(
                  y,
                  null,
                  x(
                    n.models,
                    (n) => (e(), l(`td`, { key: n.subModelName }, `¥` + w(t(E)(n.price)), 1)),
                  ),
                  128,
                )),
              ]),
            ]),
            c(`tbody`, null, [
              (e(!0),
              l(
                y,
                null,
                x(
                  n.models[0].children,
                  (t, r) => (
                    e(),
                    l(
                      y,
                      { key: t.title },
                      [
                        c(`tr`, ee, [
                          c(
                            `td`,
                            { colspan: n.models.length + 1 },
                            [
                              o(w(t.title) + ` `, 1),
                              c(`b`, { id: t.title, style: { top: `-28rem` } }, null, 8, B),
                            ],
                            8,
                            z,
                          ),
                        ]),
                        (e(!0),
                        l(
                          y,
                          null,
                          x(
                            t.children,
                            (t, i) => (
                              e(),
                              l(
                                y,
                                { key: t.title },
                                [
                                  t.title
                                    ? (e(),
                                      l(`tr`, V, [
                                        c(`td`, { colspan: n.models.length + 1 }, w(t.title), 9, H),
                                      ]))
                                    : p(``, !0),
                                  (e(!0),
                                  l(
                                    y,
                                    null,
                                    x(
                                      t.children,
                                      (t, a) => (
                                        e(),
                                        h(
                                          I,
                                          {
                                            key: t.name,
                                            models: n.models,
                                            "hidden-same-value-row": n.hiddenSameValueRow,
                                            name: t.name,
                                            index: r,
                                            index1: i,
                                            index2: a,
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
  ne = v(
    C({
      __name: `Configurations`,
      setup(a) {
        let s = r(0),
          u = r(!1),
          { name: m, configs: h, remarks: g, models: v } = k(s),
          S = A(h);
        return (
          f(
            () => m.value,
            () => {
              document.title = `${m.value}参数配置表 | 小鹏汽车`;
            },
          ),
          (r, a) => (
            e(),
            l(
              y,
              null,
              [
                c(`div`, W, [
                  c(`div`, G, [
                    c(`div`, K, [
                      c(`div`, q, [c(`span`, null, w(t(m)), 1), (a[1] ||= o(` 配置表 `, -1))]),
                      c(`div`, J, [
                        (e(!0),
                        l(
                          y,
                          null,
                          x(
                            t(h),
                            (t, r) => (
                              e(),
                              l(
                                `div`,
                                {
                                  class: n([`model-item`, { active: r === s.value }]),
                                  key: t.modelName,
                                  onClick: (e) => (s.value = r),
                                },
                                w(t.modelName),
                                11,
                                Y,
                              )
                            ),
                          ),
                          128,
                        )),
                      ]),
                      (a[2] ||= c(`div`, null, null, -1)),
                    ]),
                    c(`div`, X, [
                      c(`label`, null, [
                        d(
                          c(
                            `input`,
                            {
                              type: `checkbox`,
                              "onUpdate:modelValue": (a[0] ||= (e) => (u.value = e)),
                            },
                            null,
                            512,
                          ),
                          [[_, u.value]],
                        ),
                        (a[3] ||= o(` 隐藏相同配置 `, -1)),
                      ]),
                    ]),
                  ]),
                ]),
                t(v)
                  ? (e(),
                    l(
                      y,
                      { key: 0 },
                      [
                        c(`div`, Z, [
                          (e(!0),
                          l(
                            y,
                            null,
                            x(
                              t(v)[0].children,
                              (r, i) => (
                                e(),
                                l(
                                  `a`,
                                  {
                                    class: n([`nav-item`, { active: i === t(S) }]),
                                    href: `#${r.title}`,
                                    key: r.title,
                                    onClick: (e) => (S.value = i),
                                  },
                                  w(r.title),
                                  11,
                                  Q,
                                )
                              ),
                            ),
                            128,
                          )),
                          c(
                            `i`,
                            { class: `slide`, style: i({ top: `calc(${t(S)} * 3.4rem` }) },
                            null,
                            4,
                          ),
                        ]),
                        c(`div`, $, [
                          b(U, { models: t(v), "hidden-same-value-row": u.value }, null, 8, [
                            `models`,
                            `hidden-same-value-row`,
                          ]),
                          c(`div`, te, [
                            (a[4] ||= c(`p`, null, `备注：`, -1)),
                            (a[5] ||= c(
                              `p`,
                              null,
                              `● 标准配置 ○ 选装配置 - 无此配置 ￥ 选配价格`,
                              -1,
                            )),
                            (e(!0),
                            l(
                              y,
                              null,
                              x(t(g), (t) => (e(), l(`p`, { key: t }, w(t), 1))),
                              128,
                            )),
                            (a[6] ||= c(`br`, null, null, -1)),
                            (a[7] ||= c(`br`, null, null, -1)),
                            (a[8] ||= c(
                              `p`,
                              null,
                              `*全国建议零售价格仅针对私人购买，不含非私人购买或用于营运的车辆；`,
                              -1,
                            )),
                            (a[9] ||= c(
                              `p`,
                              null,
                              ` *车型配置信息仅适用于一定生产月内生产的相应车型，不同生产月内生产的车型配置信息亦可能不同。电池续航里程及充电时间仅供参考，受实际使用情况影响而变化。配置表仅作为参考，实际情况应以销售店实际销售车辆为准； `,
                              -1,
                            )),
                            (a[10] ||= c(
                              `p`,
                              null,
                              `*除特别标注外，表中性能参数值均在标准配置状态下测试得出；`,
                              -1,
                            )),
                            (a[11] ||= c(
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
                  : p(``, !0),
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
