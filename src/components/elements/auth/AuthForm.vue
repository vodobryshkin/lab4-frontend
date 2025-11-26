<script setup>
import InputField from "@/components/elements/common/InputField.vue";
import {
  handleSubmit,
} from "@/utils/auth.js";
import {reactive} from "vue";
import {useRouter} from "vue-router";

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
    default: "login",
  },
  forWhatDescription: {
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
  },
});

const authForm = reactive({
  username: "",
  password: ""
});

const router = useRouter();
</script>

<template>
  <div id="form" v-if="requiredValue" class="auth-form">
    <h1>{{ forWhatDescription }}</h1>

    <form @submit.prevent="handleSubmit(props, authForm, router)">
      <InputField
          v-model="authForm.username"
          :label="loginPhrase"
          neededFor="username"
      />
      <InputField
          v-model="authForm.password"
          :label="passwordPhrase"
          neededFor="password"
      />

      <div class="buttons">
        <button type="submit">
          {{ submitDescription }}
        </button>

        <button type="button" @click="toggleFunction">
          {{ oppositeDescription }}
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped>
.auth-form .buttons {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>
