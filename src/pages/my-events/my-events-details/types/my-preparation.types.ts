
export interface PreparationStep {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  actionLabel?: string;
}

export interface MyPreparationData {
  title: string;
  completedSteps: number;
  totalSteps: number;
  steps: PreparationStep[];
}
