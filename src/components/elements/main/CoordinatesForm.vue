<script setup>
import InputField from "@/components/elements/common/InputField.vue";
import { reactive } from "vue";
import { handleSubmit } from "@/utils/app.js";

const emit = defineEmits(["success"]);

const form = reactive({
  x: "",
  y: "",
  r: "",
  full: true,
});

const onSubmit = async () => {
  const ok = await handleSubmit(form);

  if (ok) {
    emit("success");
  }
};
</script>

<template>
  <form @submit.prevent="onSubmit">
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
      Отправить попадание
    </button>
  </form>
</template>

<style scoped>

</style>
