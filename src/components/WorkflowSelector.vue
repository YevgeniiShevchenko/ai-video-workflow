<script setup lang="ts">
import type { SelectOption, WorkflowType } from '../composables/useVideoWorkflow'

defineProps<{
  options: SelectOption<WorkflowType>[]
  modelValue: WorkflowType | null
  disabled?: boolean
}>()

defineEmits<{
  'update:modelValue': [value: WorkflowType]
}>()
</script>

<template>
  <fieldset class="selector-group" :disabled="disabled">
    <legend class="selector-label">Workflow Type</legend>
    <div class="selector-options">
      <button
        v-for="option in options"
        :key="option.value"
        type="button"
        class="option-card"
        :class="{ active: modelValue === option.value }"
        @click="$emit('update:modelValue', option.value)"
      >
        <span class="option-title">{{ option.label }}</span>
        <span class="option-desc">{{ option.description }}</span>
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
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
}

.option-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  padding: 1rem 0.75rem;
  border: 2px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-surface);
  cursor: pointer;
  transition: all 0.2s ease;
}

.option-card:hover:not(:disabled) {
  border-color: var(--color-primary-light);
  background: var(--color-primary-bg);
}

.option-card.active {
  border-color: var(--color-primary);
  background: var(--color-primary-bg);
  box-shadow: 0 0 0 1px var(--color-primary);
}

.option-card:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.option-title {
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--color-text);
}

.option-desc {
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

@media (max-width: 480px) {
  .selector-options {
    grid-template-columns: 1fr;
  }
}
</style>
