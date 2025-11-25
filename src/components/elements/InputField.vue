<script setup>
const props = defineProps({
  modelValue: {          // значение для v-model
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
        type="text"
        class="field-input"
        placeholder=" "
    />
    <label :for="neededFor" class="field-label">{{ label }}</label>
  </div>
</template>

<style scoped>
.field {
  position: relative;
  margin-bottom: 16px;
}

.field-input {
  width: 100%;
  padding: 16px 12px 8px;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
  background: #f5f5f7;
  font-size: 16px;
  outline: none;
  box-sizing: border-box;
}

.field-input:focus {
  border-color: #4a8cff;
  background: #ffffff;
}

.field-label {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 14px;
  color: #8c8c8c;
  pointer-events: none;
  transition: 0.15s ease;
}

.field-input:focus + .field-label,
.field-input:not(:placeholder-shown) + .field-label {
  top: 4px;
  transform: translateY(0);
  font-size: 11px;
  color: #4a8cff;
}
</style>
