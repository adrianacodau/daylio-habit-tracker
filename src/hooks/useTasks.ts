import { useEffect, useRef, useState } from "react";
import { Alert } from "react-native";

import type { Task, TaskPeriod } from "../types/task";

import {
  deleteTask as deleteTaskFromDatabase,
  getTasks,
  insertTask,
  seedInitialTasks,
  updateTask,
} from "../database/taskRepository";

export default function useTasks(onTasksChanged?: () => Promise<unknown>) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const operationQueue = useRef<Promise<void>>(Promise.resolve());

  // Load tasks from SQLite when the application starts
  useEffect(() => {
    const loadTasks = async () => {
      try {
        await seedInitialTasks();

        const savedTasks = await getTasks();

        setTasks(savedTasks);
      } catch (error) {
        console.error("Error loading tasks:", error);

        Alert.alert("Error", "Could not load your tasks.");
      } finally {
        setIsLoading(false);
      }
    };

    loadTasks();
  }, []);

  // Execute database operations sequentially
  const runOperation = (operation: () => Promise<void>) => {
    operationQueue.current = operationQueue.current
      .then(async () => {
        await operation();

        const savedTasks = await getTasks();

        setTasks(savedTasks);

        // Refresh game progress after database changes
        if (onTasksChanged) {
          try {
            await onTasksChanged();
          } catch (error) {
            console.error("Error refreshing game progress:", error);

            Alert.alert(
              "Error",
              "Changes saved, but game progress could not be refreshed.",
            );
          }
        }
      })
      .catch((error) => {
        console.error("Database operation failed:", error);

        Alert.alert("Error", "Could not save your changes.");
      });

    return operationQueue.current;
  };

  // Add a new task
  const addTask = (
    title: string,
    icon: string,
    period: TaskPeriod,
    subtaskTitles: string[],
  ) => {
    if (!title.trim() || isLoading) {
      return;
    }

    const taskId = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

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

    return runOperation(async () => {
      await insertTask(newTask);
    });
  };

  // Complete or uncomplete a task
  const toggleTask = (taskId: string) => {
    if (isLoading) {
      return;
    }

    return runOperation(async () => {
      const savedTasks = await getTasks();

      const task = savedTasks.find((task) => task.id === taskId);

      if (!task) {
        return;
      }

      const completed = !task.completed;

      const updatedTask: Task = {
        ...task,
        completed,

        subtasks: task.subtasks.map((subtask) => ({
          ...subtask,
          completed,
        })),
      };

      await updateTask(updatedTask);
    });
  };

  // Complete or uncomplete a subtask
  const toggleSubtask = (taskId: string, subtaskId: string) => {
    if (isLoading) {
      return;
    }

    return runOperation(async () => {
      const savedTasks = await getTasks();

      const task = savedTasks.find((task) => task.id === taskId);

      if (!task) {
        return;
      }

      const updatedSubtasks = task.subtasks.map((subtask) =>
        subtask.id === subtaskId
          ? {
              ...subtask,
              completed: !subtask.completed,
            }
          : subtask,
      );

      const updatedTask: Task = {
        ...task,
        subtasks: updatedSubtasks,

        completed:
          updatedSubtasks.length > 0 &&
          updatedSubtasks.every((subtask) => subtask.completed),
      };

      await updateTask(updatedTask);
    });
  };

  // Delete a task permanently
  const deleteTask = (taskId: string) => {
    if (isLoading) {
      return;
    }

    return runOperation(async () => {
      await deleteTaskFromDatabase(taskId);
    });
  };

  // Calculate daily progress
  const completedTasks = tasks.filter((task) => task.completed).length;

  const dailyProgress =
    tasks.length > 0 ? (completedTasks / tasks.length) * 100 : 0;

  return {
    tasks,
    completedTasks,
    dailyProgress,
    isLoading,
    addTask,
    toggleTask,
    toggleSubtask,
    deleteTask,
  };
}
