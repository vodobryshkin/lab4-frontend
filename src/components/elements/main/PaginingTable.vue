<script setup>
import { defineProps } from "vue";
import { useTable } from "@/utils/table.js"; // путь оставляю как у тебя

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
  fetchPage, // важно, чтобы он реально возвращался из useTable
} = useTable(props);

// чтобы родитель мог вызвать перезагрузку таблицы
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
/* твои стили */
</style>
