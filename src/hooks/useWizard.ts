
import { useWizardStore } from '@store/wizard'

export function useWizard() {
  const current = useWizardStore(s => s.current)
  const order = useWizardStore(s => s.order)
  const data = useWizardStore(s => s.data)

  const goTo = useWizardStore(s => s.goTo)
  const next = useWizardStore(s => s.next)
  const back = useWizardStore(s => s.back)
  const edit = useWizardStore(s => s.edit)
  const reset = useWizardStore(s => s.reset)

  return { current, order, data, goTo, next, back, edit, reset }
}
