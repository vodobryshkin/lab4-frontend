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

const hits = ref([]);

function normalizeStatus(raw) {
  if (typeof raw === "boolean") return raw;
  const s = String(raw ?? "").trim().toLowerCase();
  return s === "true" || s === "1" || s === "да" || s === "hit";
}

watch(
    () => {
      const t = tableRef.value?.rows;
      if (!t) return [];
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
  <Canvas
      :r="form.r"
      :hits="hits"
      @canvas-click="onCanvasClick"
  />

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

  <CloseSessionButton />
</template>

<style scoped>

</style>
