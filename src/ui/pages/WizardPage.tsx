
import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import type { StepId } from '@types/wizard'
import { ORDER } from '@domain/steps'
import { WizardNav } from '@ui/components/WizardNav'
import { StepForm } from '@ui/components/StepForm'
import { useWizard } from '@hooks/useWizard'

export function WizardPage() {
  const { current, order, data, goTo, next, back, edit } = useWizard()
  const params = useParams()
  const navigate = useNavigate()

  const stepId = (params.stepId ?? ORDER[0]) as StepId

  useEffect(() => {
    goTo(stepId)
  }, [stepId, goTo])

  const idx = ORDER.indexOf(stepId)
  const prevId = ORDER[idx - 1]
  const nextId = ORDER[idx + 1]
  const value = data[stepId]?.value ?? ''

  return (
    <div>
      <WizardNav current={current} />
      <StepForm
        stepId={stepId}
        value={value}
        onChange={(val) => edit(stepId, { value: val })}
        onBack={prevId ? () => navigate(`/step/${prevId}`) : undefined}
        onNext={nextId ? () => navigate(`/step/${nextId}`) : undefined}
        onSave={() => {
          alert('Saving to API (simulated). Open console for payload.')
          console.log('API payload:', data)
        }}
      />
      <pre style={{ marginTop: 16, background: '#f7f7f7', padding: 12, borderRadius: 6, overflow: 'auto' }}>
        <strong>Store snapshot:</strong>{"\n"}
        {JSON.stringify({ current, order, data }, null, 2)}
      </pre>
    </div>
  )
}
