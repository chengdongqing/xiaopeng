import {
  M as e,
  P as t,
  S as n,
  _ as r,
  g as i,
  p as a,
  t as o,
  u as s,
} from "./index-BF8tOhzB.js";
var c = {},
  l = { viewBox: `0 0 96 96`, fill: `none`, xmlns: `http://www.w3.org/2000/svg` },
  u = o(c, [
    [
      `render`,
      function (e, t) {
        return (
          n(),
          a(`svg`, l, [
            ...(t[0] ||= [
              s(
                `path`,
                {
                  d: `M48 96C74.5097 96 96 74.5097 96 48C96 21.4903 74.5097 0 48 0C21.4903 0 0 21.4903 0 48C0 74.5097 21.4903 96 48 96Z`,
                  fill: `#D9D9D9`,
                  "fill-opacity": `0.2`,
                },
                null,
                -1,
              ),
              s(
                `path`,
                {
                  d: `M95 48C95 73.9574 73.9574 95 48 95C22.0426 95 1 73.9574 1 48C1 22.0426 22.0426 1 48 1C73.9574 1 95 22.0426 95 48Z`,
                  stroke: `white`,
                  "stroke-opacity": `0.6`,
                  "stroke-width": `2`,
                },
                null,
                -1,
              ),
              s(
                `path`,
                {
                  d: `M38.9125 33.6621L64.0873 47.9997L38.9125 62.3372L38.9111 58.3056L57.017 47.9997L42.4133 39.6819L42.4129 52.2839L38.9111 54.2771L38.9125 33.6621Z`,
                  fill: `white`,
                },
                null,
                -1,
              ),
            ]),
          ])
        );
      },
    ],
  ]);
function d(e) {
  function t() {
    document.fullscreenElement ||
      (e.value?.pause(), document.removeEventListener(`fullscreenchange`, t));
  }
  return function () {
    let n = e.value;
    ((n.currentTime = 0),
      n.play(),
      n.requestFullscreen(),
      document.addEventListener(`fullscreenchange`, t));
  };
}
var f = { class: `btn-player` },
  p = [`src`],
  m = o(
    r({
      __name: `ButtonVideoPlayer`,
      props: { videoUrl: {} },
      setup(r) {
        let o = e(),
          c = d(o);
        return (e, l) => (
          n(),
          a(`div`, f, [
            i(u, { onClick: t(c) }, null, 8, [`onClick`]),
            s(
              `video`,
              { src: r.videoUrl, style: { width: `0`, height: `0` }, ref_key: `videoRef`, ref: o },
              null,
              8,
              p,
            ),
          ])
        );
      },
    }),
    [[`__scopeId`, `data-v-314ed1d4`]],
  ),
  h = {},
  g = { viewBox: `0 0 20 20`, fill: `none`, xmlns: `http://www.w3.org/2000/svg` },
  _ = o(h, [
    [
      `render`,
      function (e, t) {
        return (
          n(),
          a(`svg`, g, [
            ...(t[0] ||= [
              s(
                `path`,
                {
                  "fill-rule": `evenodd`,
                  "clip-rule": `evenodd`,
                  d: `M0 2.333L7.415 10 0 17.667h1.854L9.268 10 1.854 2.333H0zM18.146 2.333L10.732 10l7.415 7.667H20L12.586 10 20 2.333h-1.854z`,
                  fill: `#fff`,
                },
                null,
                -1,
              ),
            ]),
          ])
        );
      },
    ],
  ]);
export { m as n, _ as t };
