<script setup>
import { defineProps } from "vue";
import { useTable } from "@/utils/table.js";

const props = defineProps({
  pageSize: {
    type: Number,
    default: 10,
  },
});

const {
  rows,
  totalCount,
  page,
  loading,
  error,
  totalPages,
  pages,
  goToPage,
  fetchPage,
} = useTable(props);

defineExpose({
  reload: fetchPage,
  rows,
});
</script>

<template>
  <div class="table-wrapper">
    <div v-if="loading">Загружаем...</div>
    <div v-else-if="error" class="error">
      Ошибка: {{ error }}
    </div>

    <table v-else class="data-table">
      <thead>
      <tr>
        <th>X</th>
        <th>Y</th>
        <th>R</th>
        <th>Попадание</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="row in rows" :key="row.id">
        <td>{{ row.x }}</td>
        <td>{{ row.y }}</td>
        <td>{{ row.r }}</td>
        <td>{{ row.status }}</td>
      </tr>

      <tr v-if="rows.length === 0">
        <td colspan="4" style="text-align: center">Нет данных</td>
      </tr>
      </tbody>
    </table>

    <div v-if="totalPages > 1" class="pagination">
      <button
          @click="goToPage(page - 1)"
          :disabled="page === 1"
      >
        ‹
      </button>

      <button
          v-for="p in pages"
          :key="p"
          @click="goToPage(p)"
          :class="{ active: p === page }"
      >
        {{ p }}
      </button>

      <button
          @click="goToPage(page + 1)"
          :disabled="page === totalPages"
      >
        ›
      </button>

      <span class="info">
        Всего: {{ totalCount }} элементов
      </span>
    </div>
  </div>
</template>

<style scoped>
.table-wrapper {
  width: 100%;
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

.data-table,
.data-table th,
.data-table td,
.pagination,
.pagination button,
.pagination .info {
  font-family: "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

.data-table th,
.data-table td {
  padding: 4px 8px;
  text-align: left;
}

.data-table th {
  border-bottom: 1px solid #d0d0d0;
}

.pagination {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}

.pagination button {
  width: auto;
  min-width: 32px;
  padding: 4px 10px;
  border-radius: 8px;
  border: 1px solid #d0d0d0;
  background: #f5f5f5;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease,
  transform 0.05s ease;
}

.pagination button:hover {
  background: #ffe9c7;
  border-color: #ffb74d;
}

.pagination button:active {
  transform: translateY(1px);
}

.pagination button.active {
  background: #ffb74d;
  border-color: #ffb74d;
}

.pagination .info {
  margin-left: auto;
  font-size: 13px;
}
</style>
