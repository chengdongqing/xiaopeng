<script setup lang="ts">
import ButtonVideoPlayer from "@/components/ButtonVideoPlayer/ButtonVideoPlayer.vue";
import useElementScale from "@/hooks/useElementScale.ts";
import { computed, ref } from "vue";

const props = defineProps<{
  title?: string;
  subtitle?: string;
  src: string;
  videoUrl?: string;
  static?: boolean;
}>();

const containerRef = ref<HTMLElement>();
const scale = props.static ? ref(100) : useElementScale(containerRef);
const progress = computed(() => Math.max(0, Math.min(1, (scale.value - 70) / 30)));
</script>

<template>
  <div class="shrinkable-banner" ref="containerRef">
    <div
      class="background-wrapper"
      :style="{
        transform: `scale(${scale / 100})`,
      }"
    >
      <video v-if="src.endsWith('.mp4')" :src="src" autoplay muted loop />
      <img v-else :src="src" alt="" />
    </div>

    <div
      class="content-wrapper"
      :style="{ transform: `translate3d(0, ${(100 - scale) / 2}vh, 0)` }"
    >
      <div
        v-if="title"
        class="title"
        :style="{
          transform: `translate3d(0, ${100 - scale}px, 0)`,
          opacity: scale / 100,
        }"
        v-html="title"
      />
      <div
        v-if="subtitle"
        class="subtitle"
        :style="{
          transform: `translate3d(0, ${100 * 4 - scale * 4}px, 0)`,
          opacity: 0.4 + progress * 0.6,
        }"
        v-html="subtitle"
      />
      <div
        class="more"
        :style="{
          transform: `translate3d(0, ${100 * 8 - scale * 8}px, 0)`,
          opacity: 0.1 + progress * 0.9,
        }"
      >
        <slot name="more" />
      </div>
    </div>

    <ButtonVideoPlayer v-if="videoUrl" :video-url="videoUrl" />
  </div>
</template>

<style scoped>
.shrinkable-banner {
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.background-wrapper {
  width: 100%;
  height: 100%;
  transform-origin: center;
  overflow: hidden;

  :is(video),
  :is(img) {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.content-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 12rem 2rem 6.4rem;
  text-align: center;

  .title {
    margin-bottom: 1.6rem;
    font-family: HYYakuHei, serif;
    font-size: 3.2rem;
    letter-spacing: 0.4rem;
    color: #fff;
  }

  .subtitle {
    font-size: 1.6rem;
    font-weight: 200;
    letter-spacing: 0.2rem;
    color: #fff;
    line-height: 1.75;
  }

  .more {
    margin-top: 3.2rem;
  }
}
</style>
