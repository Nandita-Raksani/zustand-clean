
import type { StepId } from '@types/wizard'

export const ORDER: StepId[] = [
  'step1','step2','step3','step4','step5',
  'step6','step7','step8','step9','step10',
  'step11','step12','step13','step14','step15',
]

export const LABELS: Record<StepId, string> = {
  step1: 'Intro',
  step2: 'Profile',
  step3: 'Contact',
  step4: 'Details',
  step5: 'More',
  step6: 'Options',
  step7: 'Preferences',
  step8: 'Extras',
  step9: 'Upload',
  step10: 'Settings',
  step11: 'Summary A',
  step12: 'Summary B',
  step13: 'Review',
  step14: 'Confirm',
  step15: 'Finish',
}
