# AI Video Workflow Starter

Single-page Vue 3 application for configuring and launching AI video generation workflows. Users select a workflow type, aspect ratio, duration, write a prompt, and trigger a (mocked) generation process with full status feedback.

**Stack:** Vue 3 + Composition API (`<script setup>`) / TypeScript / Vite. No UI frameworks, no external state libraries.

## How to Run

```bash
npm install
npm run dev        # dev server
npm run build      # type-check + production build
npm run preview    # preview production build
```

## Architecture

### Project Structure

```
src/
├── composables/
│   └── useVideoWorkflow.ts      # Shared state, validation, actions
├── components/
│   ├── WorkflowSelector.vue     # Workflow type picker (card layout)
│   ├── AspectRatioSelector.vue  # Aspect ratio picker (visual previews)
│   ├── DurationSelector.vue     # Duration picker (chip buttons)
│   ├── PromptInput.vue          # Textarea with live character count
│   ├── SummaryBlock.vue         # Live summary of current selections
│   ├── StartButton.vue          # Submit button with loading state
│   └── StatusBlock.vue          # Generation feedback (loading/success/error)
├── pages/
│   └── index.vue                # Page layout, wires components to state
├── App.vue                      # Root shell
├── main.ts                      # Entry point
└── style.css                    # CSS custom properties & reset
```

### State Structure

All state is centralized in `useVideoWorkflow.ts`:

| Field         | Type                                              | Default  |
|---------------|---------------------------------------------------|----------|
| `workflow`    | `WorkflowType \| null`                            | `null`   |
| `aspectRatio` | `AspectRatio \| null`                             | `null`   |
| `duration`    | `Duration \| null`                                | `null`   |
| `prompt`      | `string`                                          | `''`     |
| `status`      | `'idle' \| 'loading' \| 'success' \| 'error'`    | `'idle'` |

Derived state:
- `isFormValid` — all fields selected, prompt non-empty after trimming.
- `isLoading` — derived from `status === 'loading'`.

## Engineering Decisions

**Singleton composable over Pinia.** State is declared at module level (outside the function), so every `useVideoWorkflow()` call shares the same reactive instance. For a single-domain app this gives shared state with zero boilerplate. Pinia would be justified if the app grew to multiple domains, needed devtools integration, or required SSR hydration.

**Reusable selectors with `v-model` contract.** WorkflowSelector, AspectRatioSelector, and DurationSelector all accept `options`, `modelValue`, and `disabled` as props and emit `update:modelValue`. This keeps them decoupled from the state layer and testable in isolation. The page wires them to the composable via explicit setter functions (`:model-value` + `@update:model-value`).

**Direct composable access for read-only consumers.** SummaryBlock and StatusBlock import the composable directly instead of receiving props — no point threading data through the page when these components only read state.

**Dual-layer loading guard.** During generation, inputs are locked both at the UI level (`disabled` prop on every interactive component) and at the data level (every setter bails if `isLoading` is true). This prevents mutations via any path, not just user clicks. This avoids race conditions and keeps UI and state in sync even under rapid user interaction.

**Scoped CSS with design tokens.** Global `style.css` defines all color and spacing tokens as CSS custom properties. Components use scoped styles referencing these tokens — consistent look without a CSS framework, easy to theme or extend.

## Edge Cases

| Scenario                           | Handling                                                                          |
|------------------------------------|-----------------------------------------------------------------------------------|
| Rapid-clicking "Start"             | Button disabled during loading + `startGeneration` returns early if already active|
| Whitespace-only prompt             | `isFormValid` checks `prompt.trim().length > 0`; button stays disabled            |
| Changing selections while loading  | Setter functions bail when `isLoading`; all inputs receive `disabled` prop        |
| Generation failure                 | StatusBlock shows error message with a Retry button that re-invokes generation    |
| Incomplete form                    | SummaryBlock shows `---` for unfilled fields; Start button stays disabled         |
| Async race conditions              | Prevented via loading guards to avoid overlapping requests                        |

## What Would Be Improved in Production

- **API layer** — replace `setTimeout` mock with a real HTTP client (`ofetch` / Axios) and proper error types.
- **Router** — add `vue-router` or migrate to Nuxt 3 for file-based routing and SSR.
- **Testing** — Vitest for the composable, Vue Testing Library for components, Playwright for E2E.
- **Accessibility** — `aria-pressed` on toggle buttons, focus management, keyboard navigation within option groups, live region announcements for status changes.
- **State persistence** — save draft selections to `localStorage` to survive accidental reloads.
- **Design system** — extract tokens into a standalone theme, add dark mode toggle.
- **i18n** — externalize all user-facing strings.

## AI Usage

AI tools (Cursor with Claude) were used to assist development and speed up repetitive tasks.

**What AI assisted with:**
- Initial scaffolding and boilerplate
- Generating repetitive component patterns
- Drafting base styles

**What was done manually:**
- Architecture decisions (state management via composable, component boundaries)
- State modeling and validation logic
- UX decisions (layout, interaction states, loading behavior)
- Edge case handling (invalid input, concurrent actions, retry flow)
- Reviewing and refining all generated code

**Verification:**
All code was manually reviewed, type-checked, and tested in the browser. The final implementation reflects deliberate engineering decisions rather than raw generated output.
