import type { Task } from "../types/task";

export const initialTasks: Task[] = [
  {
    id: "1",
    title: "Drink 2L of water",
    icon: "💧",
    period: "Morning",
    completed: false,
    subtasks: [],
  },
  {
    id: "2",
    title: "Study for university",
    icon: "📚",
    period: "Afternoon",
    completed: false,
    subtasks: [
      {
        id: "2-1",
        title: "Review lecture notes",
        completed: false,
      },
      {
        id: "2-2",
        title: "Solve lab exercises",
        completed: false,
      },
      {
        id: "2-3",
        title: "Prepare for next class",
        completed: false,
      },
    ],
  },
  {
    id: "3",
    title: "Read 10 pages",
    icon: "📖",
    period: "Evening",
    completed: false,
    subtasks: [],
  },
];
