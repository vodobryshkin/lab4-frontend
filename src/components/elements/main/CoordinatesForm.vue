<script setup>
import InputField from "@/components/elements/common/InputField.vue"
import { handleSubmit } from "@/utils/app.js";

const emit = defineEmits(["success"]);

const props = defineProps({
  form: {
    type: Object,
    required: true,
  }
})

const onSubmit = async () => {
  props.form.full = true;

  const ok = await handleSubmit(props.form);

  if (ok) {
    emit("success");
  }
};
</script>


<template>
  <form @submit.prevent="onSubmit">
    <InputField
        v-model="props.form.x"
        label="Координата X (-3 .. 5)"
        neededFor="x"
    />
    <InputField
        v-model="props.form.y"
        label="Координата Y (-3 .. 5)"
        neededFor="y"
    />
    <InputField
        v-model="props.form.r"
        label="Координата R (1 .. 5)"
        neededFor="R"
    />

    <button class="working-button" type="submit">
      Отправить попадание
    </button>
  </form>
</template>

<style scoped>

</style>
