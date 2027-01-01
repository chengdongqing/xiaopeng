<script setup lang="ts">
import CardSwiper from "@/components/CardSwiper/CardSwiper.vue";
import TitleBar from "@/components/TitleBar/TitleBar.vue";
import { ref } from "vue";

defineProps<{
  titles: {
    title: string;
    subtitle: string;
  }[];
  options: {
    title?: string;
    description?: string;
    pictureUrl: string;
    videoUrl?: string;
    dataItems?: {
      name: string;
      value: number;
      unit?: string;
    }[];
    descriptions?: string[];
  }[];
}>();

const transitionDuration = 1000;
const durationCss = `${transitionDuration}ms`;
const current = ref(0);
const last = ref<number | null>(null);

function handleSwiperChange(index: number) {
  if (index === current.value) return;
  // Derive the outgoing title from the latest active slide, not stale timers.
  last.value = current.value;
  current.value = index;
}

function handleTitleTransitionEnd(event: TransitionEvent, index: number) {
  if (event.target !== event.currentTarget || event.propertyName !== "opacity") return;
  if (last.value === index && current.value !== index) last.value = null;
}
</script>

<template>
  <div>
    <div class="titles-container">
      <TitleBar
        v-for="(item, index) in titles"
        :key="item.title"
        :title="item.title"
        :subtitle="item.subtitle"
        class="title-item"
        :class="{
          visible: index === current,
          last: index === last,
        }"
        :aria-hidden="index !== current"
        @transitionend="handleTitleTransitionEnd($event, index)"
      />
    </div>

    <CardSwiper
      :options="options"
      :duration="transitionDuration"
      @change="handleSwiperChange"
      style="padding-top: 0"
    />
  </div>
</template>

<style scoped>
.titles-container {
  height: 27.6rem;

  .title-item {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    opacity: 0;
    transform: translateY(10rem);
    transition:
      opacity v-bind(durationCss) ease,
      transform v-bind(durationCss) ease;

    &.last {
      transform: translateY(0);
    }

    &.visible {
      opacity: 1;
      transform: translateY(0);
    }
  }
}
@media (prefers-reduced-motion: reduce) {
  .titles-container .title-item {
    transition: none;
  }
}
</style>
