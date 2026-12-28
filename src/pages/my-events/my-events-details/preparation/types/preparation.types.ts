export interface PreparationStep {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  actionLabel?: string;
}

export interface PreparationData {
  title: string;
  description: string;
  steps: PreparationStep[];
}