<script setup>
import { reactive, ref } from "vue";
import CoordinatesForm from "@/components/elements/main/CoordinatesForm.vue";
import CanvasPlot from "@/components/elements/main/Canvas.vue";
import { handleSubmit } from "@/utils/app.js";

const form = reactive({
  x: "",
  y: "",
  r: "",
  full: true, // этот флаг всегда уходит на сервер
});

const hits = ref([]); // сюда можешь складывать попадания (или перезагружать с бэка)

// отправка, когда юзер жмёт кнопку в форме
const submitFromForm = async () => {
  form.full = true; // пометка: "полный ввод", если нужно
  const ok = await handleSubmit(form);

  if (ok) {
    // тут, если надо, обновляешь таблицу попаданий
    // например, refetchHits()
  }
};

// отправка, когда юзер кликает на canvas
const submitFromCanvas = async ({ x, y }) => {
  // r берём ИМЕННО из формы
  const rNum = Number(form.r);
  if (!rNum || rNum < 1 || rNum > 4) {
    // если R кривой — просто не шлём
    return;
  }

  form.x = x;
  form.y = y;
  form.full = false; // пометка: "точка с канваса", если хочешь различать на бэке

  const ok = await handleSubmit(form);

  if (ok) {
    // обновить таблицу попаданий
    // refetchHits()
  }
};
</script>

<template>
  <div class="hit-controls">
    <!-- координатная форма работает с тем же объектом form -->
    <CoordinatesForm
        :form="form"
        @success="submitFromForm"
    />

    <!-- канвас берёт R из той же формы + список попаданий  -->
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
