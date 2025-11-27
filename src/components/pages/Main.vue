<script setup>
import { reactive, ref } from "vue";
import CoordinatesForm from "@/components/elements/main/CoordinatesForm.vue";
import PaginingTable from "@/components/elements/main/PaginingTable.vue";
import CloseSessionButton from "@/components/elements/main/CloseSessionButton.vue";
import Canvas from "@/components/elements/main/Canvas.vue";
import { handleSubmit } from "@/utils/app.js"; // <-- ДОБАВИЛИ

const tableRef = ref(null);

const form = reactive({
  x: "",
  y: "",
  r: "",
  full: true,
});

const handleHitSuccess = async () => {
  if (tableRef.value) {
    await tableRef.value.reload();
  }
};

const onCanvasClick = async ({ x, y }) => {
  const payload = {
    x,
    y,
    r: form.r,
    full: false,
  };

  const ok = await handleSubmit(payload);

  if (ok && tableRef.value) {
    await tableRef.value.reload();
  }
};
</script>

<template>
  <div class="hits-page">
    <CoordinatesForm
        :form="form"
        @success="handleHitSuccess"
    />

    <PaginingTable
        ref="tableRef"
        :page-size="10"
    />
  </div>

  <Canvas
      :r="form.r"
      @canvas-click="onCanvasClick"
  />

  <CloseSessionButton />
</template>

<style scoped>
.hits-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
</style>
