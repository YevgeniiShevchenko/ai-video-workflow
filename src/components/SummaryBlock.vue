<script setup lang="ts">
import { computed } from 'vue'
import {
  useVideoWorkflow,
  WORKFLOW_OPTIONS,
  ASPECT_RATIO_OPTIONS,
  DURATION_OPTIONS,
} from '../composables/useVideoWorkflow'

const { workflow, aspectRatio, duration, prompt } = useVideoWorkflow()

const workflowLabel = computed(
  () => WORKFLOW_OPTIONS.find((o) => o.value === workflow.value)?.label ?? '---'
)
const aspectRatioLabel = computed(
  () => ASPECT_RATIO_OPTIONS.find((o) => o.value === aspectRatio.value)?.label ?? '---'
)
const durationLabel = computed(
  () => DURATION_OPTIONS.find((o) => o.value === duration.value)?.label ?? '---'
)
const promptPreview = computed(() => {
  const trimmed = prompt.value.trim()
  if (!trimmed) return '---'
  return trimmed.length > 80 ? trimmed.slice(0, 80) + '...' : trimmed
})
</script>

<template>
  <div class="summary-block">
    <h3 class="summary-title">Summary</h3>
    <dl class="summary-list">
      <div class="summary-row">
        <dt>Workflow</dt>
        <dd>{{ workflowLabel }}</dd>
      </div>
      <div class="summary-row">
        <dt>Aspect Ratio</dt>
        <dd>{{ aspectRatioLabel }}</dd>
      </div>
      <div class="summary-row">
        <dt>Duration</dt>
        <dd>{{ durationLabel }}</dd>
      </div>
      <div class="summary-row">
        <dt>Prompt</dt>
        <dd class="prompt-value">{{ promptPreview }}</dd>
      </div>
    </dl>
  </div>
</template>

<style scoped>
.summary-block {
  padding: 1.25rem;
  border: 2px solid var(--color-border);
  border-radius: 12px;
  background: var(--color-surface-alt);
}

.summary-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0 0 1rem;
}

.summary-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin: 0;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
}

.summary-row dt {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  flex-shrink: 0;
}

.summary-row dd {
  margin: 0;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-text);
  text-align: right;
}

.prompt-value {
  word-break: break-word;
  max-width: 60%;
}
</style>
