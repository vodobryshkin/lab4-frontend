<script setup>
import {ref} from "vue";

let userText = ref("");

function gmail() {
  if (!userText.value) return ``
  return `${userText.value}@gmail.com`;
}
</script>

<template>
  <label>Введите текст и он появится на экране!!! <input type="text" v-model="userText"></label>
  <br/>
  <p>{{ gmail() }}</p>
</template>
