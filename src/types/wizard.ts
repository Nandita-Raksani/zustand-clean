
export type StepId =
  | 'step1' | 'step2' | 'step3' | 'step4' | 'step5'
  | 'step6' | 'step7' | 'step8' | 'step9' | 'step10'
  | 'step11' | 'step12' | 'step13' | 'step14' | 'step15'

export type StepData = { value?: string }

export type DataMap = Partial<Record<StepId, StepData>>

export interface WizardState {
  order: StepId[]
  current: StepId
  data: DataMap
}
