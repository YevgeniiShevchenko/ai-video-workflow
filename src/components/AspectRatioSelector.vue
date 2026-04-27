<script setup lang="ts">
import type { SelectOption, AspectRatio } from '../composables/useVideoWorkflow'

defineProps<{
  options: SelectOption<AspectRatio>[]
  modelValue: AspectRatio | null
  disabled?: boolean
}>()

defineEmits<{
  'update:modelValue': [value: AspectRatio]
}>()

const previewStyles: Record<string, { width: string; height: string }> = {
  '9:16': { width: '18px', height: '32px' },
  '16:9': { width: '32px', height: '18px' },
  '1:1': { width: '24px', height: '24px' },
}
</script>

<template>
  <fieldset class="selector-group" :disabled="disabled">
    <legend class="selector-label">Aspect Ratio</legend>
    <div class="selector-options">
      <button
        v-for="option in options"
        :key="option.value"
        type="button"
        class="ratio-card"
        :class="{ active: modelValue === option.value }"
        @click="$emit('update:modelValue', option.value)"
      >
        <span
          class="ratio-preview"
          :style="previewStyles[option.value]"
        />
        <span class="ratio-value">{{ option.label }}</span>
        <span class="ratio-desc">{{ option.description }}</span>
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

.ratio-card {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 0.75rem;
  border: 2px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-surface);
  cursor: pointer;
  transition: all 0.2s ease;
}

.ratio-card:hover:not(:disabled) {
  border-color: var(--color-primary-light);
  background: var(--color-primary-bg);
}

.ratio-card.active {
  border-color: var(--color-primary);
  background: var(--color-primary-bg);
  box-shadow: 0 0 0 1px var(--color-primary);
}

.ratio-card:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.ratio-preview {
  border: 2px solid var(--color-text-muted);
  border-radius: 3px;
  transition: border-color 0.2s ease;
}

.ratio-card.active .ratio-preview {
  border-color: var(--color-primary);
}

.ratio-value {
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--color-text);
}

.ratio-desc {
  font-size: 0.75rem;
  color: var(--color-text-muted);
}
</style>
