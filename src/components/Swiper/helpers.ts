import { onMounted, onUnmounted, type Ref } from "vue";
import type { SwiperProps } from "./index.ts";

export function useSwiperPlay(props: SwiperProps, toNext: (clearTime: boolean) => void) {
  let timer: number;

  function startPlay() {
    if (props.autoplay) {
      timer = setInterval(() => {
        toNext(false);
      }, props.interval);
    }
  }

  function pausePlay() {
    clearInterval(timer);
  }

  function resetPlay() {
    pausePlay();
    startPlay();
  }

  onMounted(() => {
    startPlay();
  });
  onUnmounted(() => {
    clearInterval(timer);
  });

  return {
    startPlay,
    pausePlay,
    resetPlay,
  };
}

export function useIndexSwitch(
  {
    current,
    count,
    isNext,
  }: {
    current: Ref<number>;
    count: number;
    isNext: Ref<boolean>;
  },
  resetPlay: () => void,
) {
  function toNext(clearTimer = true) {
    if (clearTimer) {
      resetPlay();
    }

    isNext.value = true;
    current.value = (current.value + 1) % count;
  }

  function toPrev(clearTimer = true) {
    if (clearTimer) {
      resetPlay();
    }

    isNext.value = false;
    current.value = (current.value - 1 + count) % count;
  }

  function goTo(index: number) {
    if (index < 0 || index > count - 1) return;
    resetPlay();

    isNext.value = index > current.value;
    current.value = index;
  }

  return { toNext, toPrev, goTo };
}
