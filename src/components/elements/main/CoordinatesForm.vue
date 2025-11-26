<script setup>

import InputField from "@/components/elements/common/InputField.vue";
import {reactive} from "vue";
import {handleSubmit} from "@/utils/app.js";

const form = reactive({
  x: "",
  y: "",
  r: "",
  full: true,
})

</script>

<template>
  <form @submit.prevent="handleSubmit(form)">
    <InputField
        v-model="form.x"
        label="Координата X (-3 .. 5)"
        neededFor="x"
    />
    <InputField
        v-model="form.y"
        label="Координата Y (-3 .. 5)"
        neededFor="y"
    />
    <InputField
        v-model="form.r"
        label="Координата R (-3 .. 5)"
        neededFor="R"
    />

    <button type="submit">
      {{ "Отправить попадание" }}
    </button>
  </form>
</template>

<style scoped>
</style>