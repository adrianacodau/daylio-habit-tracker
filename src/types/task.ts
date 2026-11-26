export type TaskPeriod = "Morning" | "Afternoon" | "Evening";

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  icon: string;
  period: TaskPeriod;
  completed: boolean;
  subtasks: Subtask[];
}
