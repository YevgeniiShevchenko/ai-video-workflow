<script setup lang="ts">
const props = defineProps<{
  modelValue: string
  disabled?: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

function onInput(event: Event) {
  const target = event.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <div class="prompt-group">
    <label class="prompt-label" for="prompt-textarea">
      Prompt
      <span class="required-mark">*</span>
    </label>
    <textarea
      id="prompt-textarea"
      class="prompt-textarea"
      :value="props.modelValue"
      :disabled="props.disabled"
      placeholder="Describe the video you want to create..."
      rows="4"
      @input="onInput"
    />
    <span class="prompt-hint">
      {{ props.modelValue.trim().length > 0 ? `${props.modelValue.trim().length} characters` : 'Required' }}
    </span>
  </div>
</template>

<style scoped>
.prompt-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.prompt-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.required-mark {
  color: var(--color-error);
}

.prompt-textarea {
  width: 100%;
  padding: 0.875rem 1rem;
  border: 2px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-surface);
  color: var(--color-text);
  font-family: inherit;
  font-size: 0.9375rem;
  line-height: 1.5;
  resize: vertical;
  transition: border-color 0.2s ease;
  box-sizing: border-box;
}

.prompt-textarea::placeholder {
  color: var(--color-text-muted);
}

.prompt-textarea:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 1px var(--color-primary);
}

.prompt-textarea:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.prompt-hint {
  font-size: 0.75rem;
  color: var(--color-text-muted);
  text-align: right;
}
</style>
