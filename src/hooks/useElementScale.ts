import { onMounted, onUnmounted, type Ref, ref } from "vue";

const subscribers = new Set<() => void>();
let frame = 0;

function schedule() {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    for (const update of subscribers) update();
  });
}

function subscribe(update: () => void) {
  if (!subscribers.size) {
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
  }
  subscribers.add(update);
  return () => {
    subscribers.delete(update);
    if (!subscribers.size) {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };
}

/** The same bounded, eased entry curve is shared by banners and the sequence. */
export function getScrollScale(
  top: number,
  viewport: number,
  height: number,
  initialScale = 70,
  heightFactor = 0.7,
) {
  const progress = Math.min(1, Math.max(0, (viewport - top) / Math.max(1, height * heightFactor)));
  const eased = progress * progress * (3 - 2 * progress);
  return initialScale + (100 - initialScale) * eased;
}

export default function useElementScale(
  element: Ref<HTMLElement | undefined>,
  initialScale = 70,
  heightFactor = 0.7,
) {
  const scale = ref(initialScale);
  let unsubscribe: (() => void) | undefined;
  let motion: MediaQueryList | undefined;
  let observer: ResizeObserver | undefined;

  function update() {
    if (!element.value) return;
    if (motion?.matches) {
      scale.value = 100;
      return;
    }
    const { top, height } = element.value.getBoundingClientRect();
    scale.value = getScrollScale(top, window.innerHeight, height, initialScale, heightFactor);
  }

  onMounted(() => {
    motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    motion.addEventListener("change", schedule);
    unsubscribe = subscribe(update);
    if (element.value && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(schedule);
      observer.observe(element.value);
    }
    update();
  });
  onUnmounted(() => {
    unsubscribe?.();
    motion?.removeEventListener("change", schedule);
    observer?.disconnect();
  });

  return scale;
}
