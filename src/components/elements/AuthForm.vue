<script setup>
import {ref} from "vue";
import InputField from "@/components/elements/InputField.vue";

const props = defineProps({
  requiredValue: {
    type: Boolean,
    default: true,
  },
  toggleFunction: {
    type: Function,
    default: () => {},
  },
  oppositeDescription: {
    type: String,
    default: "Вход",
  },
  submitDescription: {
    type: String,
    default: "Нет аккаунта? Зарегистрируйтесь!",
  },
  forWhat: {
    type: String,
    default: "Вход в аккаунт",
  },
  loginPhrase: {
    type: String,
    default: "Имя пользователя",
  },
  passwordPhrase: {
    type: String,
    default: "Пароль",
  }
});

const username = ref('');
const password = ref('');
</script>

<template>
  <div v-if="requiredValue" class="auth-form">
    <h1>{{forWhat}}</h1>
    <InputField
        v-model="username"
        :label="loginPhrase"
        neededFor="username"
    />
    <InputField
        v-model="password"
        :label="passwordPhrase"
        neededFor="password"
    />
    <button type="submit">{{ submitDescription }}</button>

    <button type="button" @click="toggleFunction">
      {{oppositeDescription}}
    </button>
  </div>
</template>

<style scoped>

</style>