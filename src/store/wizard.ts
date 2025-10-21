
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { subscribeWithSelector } from 'zustand/middleware'
import { persist } from 'zustand/middleware'

import type { WizardState, StepId, DataMap } from '@types/wizard'
import { ORDER } from '@domain/steps'
import { pruneAfter } from '@domain/prune'

type Actions = {
  goTo: (step: StepId) => void
  next: () => void
  back: () => void
  edit: (step: StepId, patch: Partial<{ value: string }>) => void
  reset: () => void
}

export type WizardStore = WizardState & Actions

const baseCreate = immer<WizardStore>((set, get) => ({
  order: ORDER,
  current: ORDER[0],
  data: {},

  goTo: (step) => set({ current: step }),
  next: () => set((s) => {
    const i = s.order.indexOf(s.current)
    return { current: s.order[i + 1] ?? s.current }
  }),
  back: () => set((s) => {
    const i = s.order.indexOf(s.current)
    return { current: s.order[i - 1] ?? s.current }
  }),

  edit: (step, patch) => set((state) => {
    const prev = state.data[step] ?? {}
    const next = { ...prev, ...patch }
    const changed = JSON.stringify(prev) !== JSON.stringify(next)
    const updated: DataMap = { ...state.data, [step]: next }
    state.data = changed ? pruneAfter(step, updated, state.order) : updated
  }),

  reset: () => set({ current: ORDER[0], data: {} }),
}))

export const useWizardStore = create<WizardStore>()(
  devtools(
    subscribeWithSelector(
      persist(baseCreate, {
        name: 'zustand-wizard-clean',
        partialize: (state) => {
          const i = state.order.indexOf(state.current)
          const keep = new Set(state.order.slice(0, i + 1))
          const filtered: DataMap = {}
          for (const k of Object.keys(state.data) as StepId[]) {
            if (keep.has(k)) filtered[k] = state.data[k]
          }
          return { order: state.order, current: state.current, data: filtered }
        }
      })
    )
  )
)
