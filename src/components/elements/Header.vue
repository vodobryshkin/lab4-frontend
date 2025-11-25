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
  margin: 0 0;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
}
</style>