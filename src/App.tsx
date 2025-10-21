
import { Route, Routes } from 'react-router-dom'
import { WizardPage } from '@ui/pages/WizardPage'

export default function App() {
  return (
    <div style={{ maxWidth: 800, margin: '20px auto', padding: 16, fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial' }}>
      <h1 style={{ marginTop: 0 }}>15-step Wizard (Zustand, Clean Architecture)</h1>
      <Routes>
        <Route path="/" element={<WizardPage />} />
        <Route path="/step/:stepId" element={<WizardPage />} />
      </Routes>
    </div>
  )
}
