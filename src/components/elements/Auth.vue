<script setup>
import { ref } from 'vue'
import AuthForm from "@/components/elements/AuthForm.vue";

const isLogin = ref(true);

const toggleMode = () => {
  isLogin.value = !isLogin.value
};

</script>

<template>
  <form class="form" @submit.prevent>
    <AuthForm
        :required-value="isLogin"
        :toggle-function="toggleMode"
        for-what="Вход в аккаунт"
        submit-description="Вход"
        opposite-description="Нет аккаунта? Зарегистрируйтесь!"
    />

    <AuthForm
        :required-value="!isLogin"
        :toggle-function="toggleMode"
        for-what="Создание аккаунта"
        submit-description="Регистрация"
        opposite-description="Уже есть аккаунт? Войти"
    />
  </form>
</template>

<style scoped>
.form {
  margin-top: 140px;
  width: 100%;
}
</style>
