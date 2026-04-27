<script setup lang="ts">
import WorkflowSelector from '../components/WorkflowSelector.vue'
import AspectRatioSelector from '../components/AspectRatioSelector.vue'
import DurationSelector from '../components/DurationSelector.vue'
import PromptInput from '../components/PromptInput.vue'
import SummaryBlock from '../components/SummaryBlock.vue'
import StartButton from '../components/StartButton.vue'
import StatusBlock from '../components/StatusBlock.vue'
import {
  useVideoWorkflow,
  WORKFLOW_OPTIONS,
  ASPECT_RATIO_OPTIONS,
  DURATION_OPTIONS,
} from '../composables/useVideoWorkflow'

const {
  workflow,
  aspectRatio,
  duration,
  prompt,
  isFormValid,
  isLoading,
  setWorkflow,
  setAspectRatio,
  setDuration,
  setPrompt,
  startGeneration,
} = useVideoWorkflow()
</script>

<template>
  <div class="page">
    <header class="page-header">
      <h1 class="page-title">AI Video Workflow</h1>
      <p class="page-subtitle">Configure and generate AI-powered videos in seconds</p>
    </header>

    <main class="page-content">
      <div class="form-column">
        <section class="form-section">
          <WorkflowSelector
            :options="WORKFLOW_OPTIONS"
            :model-value="workflow"
            :disabled="isLoading"
            @update:model-value="setWorkflow"
          />
        </section>

        <section class="form-section">
          <AspectRatioSelector
            :options="ASPECT_RATIO_OPTIONS"
            :model-value="aspectRatio"
            :disabled="isLoading"
            @update:model-value="setAspectRatio"
          />
        </section>

        <section class="form-section">
          <DurationSelector
            :options="DURATION_OPTIONS"
            :model-value="duration"
            :disabled="isLoading"
            @update:model-value="setDuration"
          />
        </section>

        <section class="form-section">
          <PromptInput
            :model-value="prompt"
            :disabled="isLoading"
            @update:model-value="setPrompt"
          />
        </section>
      </div>

      <aside class="sidebar-column">
        <SummaryBlock />

        <StartButton
          :disabled="!isFormValid"
          :loading="isLoading"
          @click="startGeneration"
        />

        <StatusBlock @retry="startGeneration" />
      </aside>
    </main>
  </div>
</template>

<style scoped>
.page {
  max-width: 960px;
  margin: 0 auto;
  padding: 2.5rem 1.5rem;
}

.page-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.page-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0 0 0.5rem;
}

.page-subtitle {
  font-size: 1rem;
  color: var(--color-text-muted);
  margin: 0;
}

.page-content {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 2rem;
  align-items: start;
}

.form-column {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.form-section {
  padding: 1.25rem;
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: 14px;
}

.sidebar-column {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  position: sticky;
  top: 1.5rem;
}

@media (max-width: 768px) {
  .page-content {
    grid-template-columns: 1fr;
  }

  .sidebar-column {
    position: static;
  }
}
</style>
