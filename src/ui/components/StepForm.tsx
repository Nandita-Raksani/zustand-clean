
import type { StepId } from '@types/wizard'
import { LABELS, ORDER } from '@domain/steps'

type Props = {
  stepId: StepId
  value: string
  onChange: (val: string) => void
  onBack?: () => void
  onNext?: () => void
  onSave?: () => void
}

export function StepForm({ stepId, value, onChange, onBack, onNext, onSave }: Props) {
  const idx = ORDER.indexOf(stepId)
  const nextExists = idx < ORDER.length - 1
  const prevExists = idx > 0
  const isValid = value.trim().length > 0 || stepId === 'step1'

  return (
    <div style={{ border: '1px solid #eee', padding: 16, borderRadius: 8 }}>
      <h2 style={{ marginTop: 0 }}>{LABELS[stepId]}</h2>
      <p style={{ marginTop: 0, color: '#555' }}>
        Back does <b>not</b> prune. Editing this step <b>will</b> prune later steps if the value actually changes.
      </p>
      <input
        placeholder={`Type something for ${LABELS[stepId]}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ width: '100%', padding: 8, fontSize: 16 }}
      />

      <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
        {prevExists && <button onClick={onBack}>← Back</button>}
        {nextExists ? (
          <button onClick={onNext} disabled={!isValid} title={!isValid ? 'Fill this step first' : ''}>
            Next →
          </button>
        ) : (
          <button onClick={onSave} disabled={!isValid}>Save to API</button>
        )}
      </div>
    </div>
  )
}
