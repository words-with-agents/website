import type { Component } from 'vue'
import Cafe from './components/scenes/Cafe.vue'
import Check from './components/scenes/Check.vue'
import Handoff from './components/scenes/Handoff.vue'
import Review from './components/scenes/Review.vue'

export interface Scene {
  drawing: Component
  steps: { id: string, label: string }[]
}

export const scenes: Record<string, Scene> = {
  'agent-vs-chat': {
    drawing: Handoff,
    steps: [
      { id: 'start', label: 'Notes' },
      { id: 'try-the-same-job-both-ways', label: 'Draft' },
      { id: 'where-should-it-stop', label: 'Approval' },
    ],
  },
  'checks-over-reminders': {
    drawing: Check,
    steps: [
      { id: 'start', label: 'Quote' },
      { id: 'make-the-mistake-visible', label: 'Check' },
      { id: 'give-the-agent-enough-to-fix-it', label: 'Correction' },
    ],
  },
  'review-on-the-artifact': {
    drawing: Review,
    steps: [
      { id: 'start', label: 'Chart' },
      { id: 'one-comment-one-change', label: 'Comment' },
      { id: 'read-the-revision', label: 'Revision' },
    ],
  },
  'seven-ways-to-say-a-prompt': {
    drawing: Cafe,
    steps: [
      { id: 'start', label: 'Draft' },
      { id: 'give-this-tuesday-two-lines', label: 'Correction' },
      { id: 'next-tuesday', label: 'Next week' },
    ],
  },
}
