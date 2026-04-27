<script setup lang="ts">
import { useVideoWorkflow } from '../composables/useVideoWorkflow'

const { status } = useVideoWorkflow()

defineEmits<{
  retry: []
}>()
</script>

<template>
  <Transition name="status-fade">
    <div
      v-if="status !== 'idle'"
      class="status-block"
      :class="`status-${status}`"
      role="alert"
    >
      <div v-if="status === 'loading'" class="status-content">
        <span class="status-spinner" />
        <span>Generating your video... Please wait.</span>
      </div>

      <div v-else-if="status === 'success'" class="status-content">
        <span class="status-icon">&#10003;</span>
        <span>Video generated successfully!</span>
      </div>

      <div v-else-if="status === 'error'" class="status-content">
        <span class="status-icon">&#10007;</span>
        <span>Generation failed. Please try again.</span>
        <button type="button" class="retry-button" @click="$emit('retry')">
          Retry
        </button>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.status-block {
  padding: 1rem 1.25rem;
  border-radius: 12px;
  border: 2px solid transparent;
}

.status-content {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.9375rem;
  font-weight: 500;
}

.status-loading {
  background: var(--color-info-bg);
  border-color: var(--color-info);
  color: var(--color-info);
}

.status-success {
  background: var(--color-success-bg);
  border-color: var(--color-success);
  color: var(--color-success);
}

.status-error {
  background: var(--color-error-bg);
  border-color: var(--color-error);
  color: var(--color-error);
}

.status-icon {
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1;
}

.status-spinner {
  width: 18px;
  height: 18px;
  border: 2px solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
  flex-shrink: 0;
}

.retry-button {
  margin-left: auto;
  padding: 0.375rem 1rem;
  border: 2px solid var(--color-error);
  border-radius: 8px;
  background: transparent;
  color: var(--color-error);
  font-family: inherit;
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.retry-button:hover {
  background: var(--color-error);
  color: #fff;
}

.status-fade-enter-active,
.status-fade-leave-active {
  transition: all 0.3s ease;
}

.status-fade-enter-from,
.status-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
