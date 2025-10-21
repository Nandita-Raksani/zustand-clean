
import type { DataMap, StepId } from '@types/wizard'

export function pruneAfter(step: StepId, data: DataMap, order: StepId[]): DataMap {
  const idx = order.indexOf(step)
  const keep = new Set(order.slice(0, idx + 1))
  const out: DataMap = {}
  for (const k of Object.keys(data) as StepId[]) {
    if (keep.has(k)) out[k] = data[k]
  }
  return out
}
