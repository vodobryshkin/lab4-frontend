<script setup>
import { ref } from 'vue'
import AuthForm from "@/components/elements/auth/AuthForm.vue";

const isLogin = ref(true);

const toggleMode = () => {
  isLogin.value = !isLogin.value
};

</script>

<template>
  <form class="form" @submit.prevent>
    <div class="container">
      <AuthForm
          :required-value="isLogin"
          :toggle-function="toggleMode"
          submit-description="Вход"
          opposite-description="Нет аккаунта? Зарегистрируйтесь!"
      />
      <AuthForm
          :required-value="!isLogin"
          :toggle-function="toggleMode"
          for-what="register"
          for-what-description="Создание аккаунта"
          submit-description="Регистрация"
          opposite-description="Уже есть аккаунт? Войдите!"
      />
    </div>

  </form>
</template>

<style scoped>
</style>
