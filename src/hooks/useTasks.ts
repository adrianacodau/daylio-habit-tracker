import { useState } from "react";

import { initialTasks } from "../data/initialTasks";
import type { Task, TaskPeriod } from "../types/task";

export default function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  // Add a new task
  const addTask = (
    title: string,
    icon: string,
    period: TaskPeriod,
    subtaskTitles: string[],
  ) => {
    if (!title.trim()) {
      return;
    }

    const taskId = Date.now().toString();

    const newTask: Task = {
      id: taskId,
      title: title.trim(),
      icon,
      period,
      completed: false,
      subtasks: subtaskTitles
        .filter((title) => title.trim() !== "")
        .map((title, index) => ({
          id: `${taskId}-${index}`,
          title: title.trim(),
          completed: false,
        })),
    };

    setTasks((previousTasks) => [...previousTasks, newTask]);
  };

  // Complete or uncomplete a task
  const toggleTask = (taskId: string) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) => {
        if (task.id !== taskId) {
          return task;
        }

        const completed = !task.completed;

        return {
          ...task,
          completed,
          subtasks: task.subtasks.map((subtask) => ({
            ...subtask,
            completed,
          })),
        };
      }),
    );
  };

  // Complete or uncomplete a subtask
  const toggleSubtask = (taskId: string, subtaskId: string) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) => {
        if (task.id !== taskId) {
          return task;
        }

        const updatedSubtasks = task.subtasks.map((subtask) =>
          subtask.id === subtaskId
            ? {
                ...subtask,
                completed: !subtask.completed,
              }
            : subtask,
        );

        return {
          ...task,
          subtasks: updatedSubtasks,
          completed: updatedSubtasks.every((subtask) => subtask.completed),
        };
      }),
    );
  };

  // Delete a task
  const deleteTask = (taskId: string) => {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== taskId),
    );
  };

  // Calculate daily progress
  const completedTasks = tasks.filter((task) => task.completed).length;

  const dailyProgress =
    tasks.length > 0 ? (completedTasks / tasks.length) * 100 : 0;

  return {
    tasks,
    completedTasks,
    dailyProgress,
    addTask,
    toggleTask,
    toggleSubtask,
    deleteTask,
  };
}
