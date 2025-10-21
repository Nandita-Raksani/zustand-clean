
import { Link } from 'react-router-dom'
import { ORDER, LABELS } from '@domain/steps'
import type { StepId } from '@types/wizard'

export function WizardNav({ current }: { current: StepId }) {
  return (
    <nav style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
      {ORDER.map((id, idx) => {
        const isActive = id === current
        return (
          <Link
            key={id}
            to={`/step/${id}`}
            title={LABELS[id]}
            style={{
              padding: '6px 10px',
              borderRadius: 6,
              textDecoration: 'none',
              border: '1px solid #ccc',
              background: isActive ? '#eef' : '#fafafa',
              fontWeight: isActive ? 700 : 400,
              fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial'
            }}
          >
            {idx + 1}
          </Link>
        )
      })}
    </nav>
  )
}
