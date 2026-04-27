import { ref, computed } from 'vue'

export type WorkflowType = 'beat-sync' | 'ugc-video' | 'generate-video'
export type AspectRatio = '9:16' | '16:9' | '1:1'
export type Duration = 'short' | 'medium' | 'long'
export type GenerationStatus = 'idle' | 'loading' | 'success' | 'error'

export interface SelectOption<T = string> {
  label: string
  value: T
  description?: string
}

export const WORKFLOW_OPTIONS: SelectOption<WorkflowType>[] = [
  { label: 'Beat Sync', value: 'beat-sync', description: 'Sync video to music beats' },
  { label: 'UGC Video', value: 'ugc-video', description: 'User-generated style content' },
  { label: 'Generate Video', value: 'generate-video', description: 'AI-powered video generation' },
]

export const ASPECT_RATIO_OPTIONS: SelectOption<AspectRatio>[] = [
  { label: '9:16', value: '9:16', description: 'Vertical' },
  { label: '16:9', value: '16:9', description: 'Horizontal' },
  { label: '1:1', value: '1:1', description: 'Square' },
]

export const DURATION_OPTIONS: SelectOption<Duration>[] = [
  { label: 'Short', value: 'short', description: '~15s' },
  { label: 'Medium', value: 'medium', description: '~30s' },
  { label: 'Long', value: 'long', description: '~60s' },
]

const workflow = ref<WorkflowType | null>(null)
const aspectRatio = ref<AspectRatio | null>(null)
const duration = ref<Duration | null>(null)
const prompt = ref('')
const status = ref<GenerationStatus>('idle')

const isFormValid = computed(() => {
  return (
    workflow.value !== null &&
    aspectRatio.value !== null &&
    duration.value !== null &&
    prompt.value.trim().length > 0
  )
})

const isLoading = computed(() => status.value === 'loading')

function setWorkflow(value: WorkflowType) {
  if (isLoading.value) return
  workflow.value = value
}

function setAspectRatio(value: AspectRatio) {
  if (isLoading.value) return
  aspectRatio.value = value
}

function setDuration(value: Duration) {
  if (isLoading.value) return
  duration.value = value
}

function setPrompt(value: string) {
  if (isLoading.value) return
  prompt.value = value
}

async function startGeneration(): Promise<void> {
  if (!isFormValid.value || isLoading.value) return

  status.value = 'loading'

  return new Promise((resolve) => {
    const delay = 1000 + Math.random() * 1000
    setTimeout(() => {
      status.value = Math.random() < 0.7 ? 'success' : 'error'
      resolve()
    }, delay)
  })
}

export function useVideoWorkflow() {
  return {
    workflow,
    aspectRatio,
    duration,
    prompt,
    status,
    isFormValid,
    isLoading,
    setWorkflow,
    setAspectRatio,
    setDuration,
    setPrompt,
    startGeneration,
  }
}
