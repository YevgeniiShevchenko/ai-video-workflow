<script setup lang="ts">
import type { SelectOption, Duration } from '../composables/useVideoWorkflow'

defineProps<{
  options: SelectOption<Duration>[]
  modelValue: Duration | null
  disabled?: boolean
}>()

defineEmits<{
  'update:modelValue': [value: Duration]
}>()
</script>

<template>
  <fieldset class="selector-group" :disabled="disabled">
    <legend class="selector-label">Duration</legend>
    <div class="selector-options">
      <button
        v-for="option in options"
        :key="option.value"
        type="button"
        class="duration-chip"
        :class="{ active: modelValue === option.value }"
        @click="$emit('update:modelValue', option.value)"
      >
        <span class="chip-label">{{ option.label }}</span>
        <span class="chip-desc">{{ option.description }}</span>
      </button>
    </div>
  </fieldset>
</template>

<style scoped>
.selector-group {
  border: none;
  padding: 0;
  margin: 0;
}

.selector-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 0.75rem;
}

.selector-options {
  display: flex;
  gap: 0.75rem;
}

.duration-chip {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  padding: 0.75rem 1.25rem;
  border: 2px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-surface);
  cursor: pointer;
  transition: all 0.2s ease;
}

.duration-chip:hover:not(:disabled) {
  border-color: var(--color-primary-light);
  background: var(--color-primary-bg);
}

.duration-chip.active {
  border-color: var(--color-primary);
  background: var(--color-primary-bg);
  box-shadow: 0 0 0 1px var(--color-primary);
}

.duration-chip:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.chip-label {
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--color-text);
}

.chip-desc {
  font-size: 0.75rem;
  color: var(--color-text-muted);
}
</style>
