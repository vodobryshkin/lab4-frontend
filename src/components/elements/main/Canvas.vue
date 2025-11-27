<script setup>
import { ref, onMounted, watch, onUnmounted } from "vue";
import { initCanvas } from "@/utils/canvas.js";

const props = defineProps({
  r: {
    type: String,
    default: null,
  },
  hits: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(["canvas-click"]);

const canvasRef = ref(null);
let api = null;

onMounted(() => {
  api = initCanvas(canvasRef, props, emit);
});

onUnmounted(() => {
  api?.destroy?.();
});

watch(
    () => props.r,
    () => api?.redraw?.()
);

watch(
    () => props.hits,
    () => api?.redraw?.(),
    { deep: true }
);
</script>

<template>
  <canvas
      ref="canvasRef"
      width="600"
      height="600"
  />
</template>

<style scoped>
canvas {
  border: 1px solid #ccc;
  border-radius: 8px;
  display: block;
}
</style>
