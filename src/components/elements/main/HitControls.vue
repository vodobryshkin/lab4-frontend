<script setup>
import { reactive, ref } from "vue";
import CoordinatesForm from "@/components/elements/main/CoordinatesForm.vue";
import CanvasPlot from "@/components/elements/main/Canvas.vue";

const form = reactive({
  x: "",
  y: "",
  r: "",
  full: true,
});

const hits = ref([]);

const submitFromForm = async () => {
  form.full = true;
};

const submitFromCanvas = async ({ x, y }) => {
  const rNum = Number(form.r);
  if (!rNum || rNum < 1 || rNum > 4) {
    return;
  }

  form.x = x;
  form.y = y;
  form.full = false;
};
</script>

<template>
  <div class="hit-controls">
    <CoordinatesForm
        :form="form"
        @success="submitFromForm"
    />

    <CanvasPlot
        :r="Number(form.r) || null"
        :hits="hits"
        @canvas-click="submitFromCanvas"
    />
  </div>
</template>

<style scoped>
.hit-controls {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}
</style>
