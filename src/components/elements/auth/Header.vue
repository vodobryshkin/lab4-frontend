<script setup>
const studentName = "Владимир Добрышкин";
const group = "P3207";
const variant = "294720";
</script>

<template>
<header class="header">
  <h1 class="header__element header__element_student-group">{{group}}</h1>
  <h1 class="header__element header__element_student-name">{{studentName}}</h1>
  <h1 class="header__element header__element_student-variant">{{variant}}</h1>
</header>
</template>

<style scoped>
.header {
  background: #2e7d32;
  color: #ffffff;
  padding: 30px 60px;

  font-weight: 700;

  display: flex;
  justify-content: space-between;
  align-items: center;

  border-radius: 8px;
}
</style>