<script setup>
import { ref } from "vue";
import CoordinatesForm from "@/components/elements/main/CoordinatesForm.vue";
import PaginingTable from "@/components/elements/main/PaginingTable.vue";
import CloseSessionButton from "@/components/elements/main/CloseSessionButton.vue";

const tableRef = ref(null);

const handleHitSuccess = async () => {
  if (tableRef.value) {
    await tableRef.value.reload();
  }
};
</script>

<template>
  <div class="hits-page">
    <CoordinatesForm @success="handleHitSuccess" />

    <PaginingTable
        ref="tableRef"
        :page-size="10"
    />
  </div>
  <CloseSessionButton/>
</template>

<style scoped>
.hits-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
</style>
