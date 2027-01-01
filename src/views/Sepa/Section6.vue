<script setup lang="ts">
import { padStartZero } from "@/utils";
import { getScrollScale } from "@/hooks/useElementScale";
import { onMounted, onUnmounted, ref } from "vue";

const LAST_FRAME = 47;
const containerRef = ref<HTMLElement>();
const stageRef = ref<HTMLElement>();
const canvasRef = ref<HTMLCanvasElement>();
const scale = ref(70);
const titleOffset = ref(0);
const targetFrame = ref(0);
const displayedFrame = ref(-1);
const reducedMotion = ref(false);
const images = new Map<number, HTMLImageElement>();
const loading = new Set<HTMLImageElement>();
let context: CanvasRenderingContext2D | null = null;
let animationFrame = 0;
let disposed = false;
let motion: MediaQueryList | undefined;

function drawAvailableFrame() {
  if (!context || !canvasRef.value || !images.size) return;
  const wanted = targetFrame.value;
  // A slow or failed frame should never hold up scrolling or blank the canvas.
  let nearest = -1;
  for (const index of images.keys()) {
    if (nearest < 0 || Math.abs(index - wanted) < Math.abs(nearest - wanted)) nearest = index;
  }
  if (nearest === displayedFrame.value) return;
  const picture = images.get(nearest)!;
  const canvas = canvasRef.value;
  context.drawImage(picture, 0, 0, canvas.width, canvas.height);
  displayedFrame.value = nearest;
}

function update() {
  animationFrame = 0;
  if (disposed || !containerRef.value || !stageRef.value) return;
  const section = containerRef.value.getBoundingClientRect();
  const viewport = stageRef.value.clientHeight;
  if (!viewport) return;
  const clamp = (value: number) => Math.min(1, Math.max(0, value));
  // The opening zoom reaches 100% before the sticky sequence begins.
  scale.value = reducedMotion.value ? 100 : getScrollScale(section.top, viewport, viewport);
  titleOffset.value = (100 - scale.value) * (viewport / 200 + 1);
  const travel = Math.max(1, section.height - viewport);
  const progress = reducedMotion.value ? 0 : clamp(-section.top / travel);
  targetFrame.value = Math.round(progress * LAST_FRAME);
  drawAvailableFrame();
}

function scheduleUpdate() {
  if (!disposed && !animationFrame) animationFrame = requestAnimationFrame(update);
}

function loadFrame(index: number) {
  return new Promise<void>((resolve) => {
    const img = new Image();
    loading.add(img);
    const done = () => {
      loading.delete(img);
      img.onload = img.onerror = null;
      resolve();
    };
    img.onload = () => {
      if (!disposed) {
        images.set(index, img);
        scheduleUpdate();
      }
      done();
    };
    img.onerror = done;
    img.src = `https://s.xiaopeng.com/xp-fe/mainsite/2023/sepa/sequence/fuyao_000${padStartZero(index)}.jpg`;
  });
}

async function preloadFrames() {
  // The first frame is fetched first, then six workers progressively fill the
  // sequence. An individual broken request does not reject the entire set.
  void loadFrame(0);
  const pending = new Set(Array.from({ length: LAST_FRAME }, (_, i) => i + 1));
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      while (!disposed && pending.size) {
        // Prioritize frames nearest the latest scroll position so a faster
        // gesture does not have to wait for unrelated earlier requests.
        const wanted = targetFrame.value;
        let nearest = -1;
        for (const index of pending) {
          if (nearest < 0 || Math.abs(index - wanted) < Math.abs(nearest - wanted)) nearest = index;
        }
        pending.delete(nearest);
        await loadFrame(nearest);
      }
    }),
  );
}

function updateMotion() {
  reducedMotion.value = motion?.matches ?? false;
  scheduleUpdate();
}

onMounted(() => {
  context = canvasRef.value?.getContext("2d") ?? null;
  motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  updateMotion();
  motion.addEventListener("change", updateMotion);
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  scheduleUpdate();
  void preloadFrames();
});

onUnmounted(() => {
  disposed = true;
  window.removeEventListener("scroll", scheduleUpdate);
  window.removeEventListener("resize", scheduleUpdate);
  motion?.removeEventListener("change", updateMotion);
  cancelAnimationFrame(animationFrame);
  for (const img of loading) {
    img.onload = img.onerror = null;
    img.removeAttribute("src");
  }
  loading.clear();
  images.clear();
  context = null;
});
</script>

<template>
  <section
    class="container"
    ref="containerRef"
    aria-labelledby="sepa-speed-title"
    :data-target-frame="targetFrame"
    :data-frame="displayedFrame"
    :class="{ 'reduced-motion': reducedMotion }"
  >
    <div ref="stageRef" class="stage">
      <div class="scene">
        <h2
          id="sepa-speed-title"
          class="title"
          :style="{
            transform: `translate3d(0, ${titleOffset}px, 0)`,
            opacity: scale / 100,
          }"
        >
          小鹏智能的速度与加速度，遥遥领先
        </h2>
        <canvas
          ref="canvasRef"
          class="canvas"
          width="1920"
          height="1080"
          aria-hidden="true"
          :style="{ transform: `scale(${scale / 100})` }"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.container {
  height: calc(100vh + max(55vh, 420px));
  height: calc(100svh + max(55svh, 420px));
  background: #000;

  .stage {
    position: sticky;
    top: 0;
    height: 100vh;
    height: 100svh;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  .scene {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }

  .title {
    z-index: 1;
    position: absolute;
    top: clamp(7rem, 12vh, 12rem);
    left: 0;
    right: 0;
    padding: 0 2rem;
    text-align: center;
    font-family: HYYakuHei, serif;
    font-size: clamp(2rem, 3.2vw, 3.2rem);
    letter-spacing: 0.4rem;
    color: #fff;
  }

  .canvas {
    display: block;
    object-fit: cover;
    width: 100%;
    height: 100%;
  }
}

.container.reduced-motion {
  height: 100vh;
  height: 100svh;
}
</style>
