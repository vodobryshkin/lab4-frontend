<script setup>
import { reactive, ref, watch } from "vue";
import CoordinatesForm from "@/components/elements/main/CoordinatesForm.vue";
import PaginingTable from "@/components/elements/main/PaginingTable.vue";
import CloseSessionButton from "@/components/elements/main/CloseSessionButton.vue";
import Canvas from "@/components/elements/main/Canvas.vue";
import { handleSubmit } from "@/utils/app.js";

const tableRef = ref(null);

const form = reactive({
  x: "",
  y: "",
  r: "",
  full: true,
});

// точки для канваса
const hits = ref([]);

// приводим статус строки таблицы к boolean
function normalizeStatus(raw) {
  if (typeof raw === "boolean") return raw;
  const s = String(raw ?? "").trim().toLowerCase();
  // подгони под свой формат, если нужно
  return s === "true" || s === "1" || s === "да" || s === "hit";
}

// аккуратно достаём rows из tableRef и следим за изменениями
watch(
    () => {
      const t = tableRef.value?.rows;
      if (!t) return [];
      // rows может быть либо ref, либо обычным массивом
      return Array.isArray(t) ? t : t.value ?? [];
    },
    (rows) => {
      hits.value = rows.map((row) => ({
        x: row.x,
        y: row.y,
        status: normalizeStatus(row.status),
      }));
    },
    { deep: true, immediate: true }
);

const handleHitSuccess = async () => {
  if (tableRef.value) {
    await tableRef.value.reload();
  }
};

const onCanvasClick = async ({ x, y }) => {
  const payload = {
    x: String(x),
    y: String(y),
    r: String(form.r ?? ""),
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
      :hits="hits"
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
