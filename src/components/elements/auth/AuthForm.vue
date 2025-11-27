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
.auth-form {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 12px;

  font-size: 20px;

  background: #fdfdfd;
  padding: 24px 28px;
  border-radius: 16px;
  color: #0d0a0a;
  border: 1px solid #e0e0e0;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.12);

  max-width: 380px;
  width: 100%;
  margin: 40px auto 32px;
}

.auth-form h1 {
  margin: 0 0 8px;
  text-align: center;
}

.auth-form .buttons {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 4px;
}

.buttons button {
  width: 100%;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #d0d0d0;
  background: #f5f5f5;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease,
  transform 0.05s ease;
}

.buttons button:hover {
  background: #ffe9c7;
  border-color: #ffb74d;
}

.buttons button:active {
  transform: translateY(1px);
}
</style>
