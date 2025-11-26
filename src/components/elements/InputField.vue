<script setup>
const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  label: {
    type: String,
    required: true
  },
  neededFor: {
    type: String,
    default: 'field'
  }
});

const emit = defineEmits(['update:modelValue'])

const onInput = (event) => {
  emit('update:modelValue', event.target.value)
}
</script>

<template>
  <div class="field">
    <input
        :id="neededFor"
        :value="modelValue"
        @input="onInput"
        :type="neededFor === 'password' ? 'password' : 'text'"
        class="field-input"
        placeholder=" "
    />
    <label :for="neededFor" class="field-label">{{ label }}</label>
  </div>
</template>

<style scoped>
</style>
