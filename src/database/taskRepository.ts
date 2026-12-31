import { initialTasks } from "../data/initialTasks";

import type { RewardType } from "../types/game";
import type { Task, TaskPeriod } from "../types/task";

import { getDatabase } from "./database";
import { awardRewardInTransaction } from "./gameRepository";

interface TaskRow {
  id: string;
  title: string;
  icon: string;
  period: TaskPeriod;
  completed: number;
}

interface SubtaskRow {
  id: string;
  task_id: string;
  title: string;
  completed: number;
}

// Load all tasks and their subtasks
export async function getTasks(): Promise<Task[]> {
  const db = await getDatabase();

  const taskRows = await db.getAllAsync<TaskRow>(
    "SELECT * FROM tasks ORDER BY rowid",
  );

  const subtaskRows = await db.getAllAsync<SubtaskRow>(
    "SELECT * FROM subtasks ORDER BY rowid",
  );

  return taskRows.map((task) => ({
    id: task.id,
    title: task.title,
    icon: task.icon,
    period: task.period,
    completed: task.completed === 1,

    subtasks: subtaskRows
      .filter((subtask) => subtask.task_id === task.id)
      .map((subtask) => ({
        id: subtask.id,
        title: subtask.title,
        completed: subtask.completed === 1,
      })),
  }));
}

// Insert a task and its subtasks
export async function insertTask(task: Task): Promise<void> {
  const db = await getDatabase();

  await db.withExclusiveTransactionAsync(async (txn) => {
    await txn.runAsync(
      `INSERT INTO tasks
       (id, title, icon, period, completed)
       VALUES (?, ?, ?, ?, ?)`,
      task.id,
      task.title,
      task.icon,
      task.period,
      task.completed ? 1 : 0,
    );

    for (const subtask of task.subtasks) {
      await txn.runAsync(
        `INSERT INTO subtasks
         (id, task_id, title, completed)
         VALUES (?, ?, ?, ?)`,
        subtask.id,
        task.id,
        subtask.title,
        subtask.completed ? 1 : 0,
      );
    }
  });
}

// Update a task, its subtasks and game rewards
export async function updateTask(task: Task): Promise<void> {
  const db = await getDatabase();

  await db.withExclusiveTransactionAsync(async (txn) => {
    // Read the previous task status
    const previousTask = await txn.getFirstAsync<TaskRow>(
      "SELECT * FROM tasks WHERE id = ?",
      task.id,
    );

    if (!previousTask) {
      return;
    }

    // Update task
    await txn.runAsync(
      `UPDATE tasks
       SET title = ?, icon = ?, period = ?, completed = ?
       WHERE id = ?`,
      task.title,
      task.icon,
      task.period,
      task.completed ? 1 : 0,
      task.id,
    );

    // Update subtasks
    for (const subtask of task.subtasks) {
      await txn.runAsync(
        `UPDATE subtasks
         SET title = ?, completed = ?
         WHERE id = ? AND task_id = ?`,
        subtask.title,
        subtask.completed ? 1 : 0,
        subtask.id,
        task.id,
      );
    }

    // Check if the task has just been completed
    const justCompleted = previousTask.completed === 0 && task.completed;

    if (justCompleted) {
      const rewardType: RewardType =
        task.subtasks.length > 0 ? "complex_task" : "task";

      await awardRewardInTransaction(txn, `task-${task.id}`, rewardType);
    }
  });
}

// Delete a task and its subtasks
export async function deleteTask(taskId: string): Promise<void> {
  const db = await getDatabase();

  await db.withExclusiveTransactionAsync(async (txn) => {
    await txn.runAsync("DELETE FROM subtasks WHERE task_id = ?", taskId);

    await txn.runAsync("DELETE FROM tasks WHERE id = ?", taskId);
  });
}

// Insert demonstration tasks only once
export async function seedInitialTasks(): Promise<void> {
  const db = await getDatabase();

  await db.withExclusiveTransactionAsync(async (txn) => {
    await txn.execAsync(`
      CREATE TABLE IF NOT EXISTS app_metadata (
        key TEXT PRIMARY KEY NOT NULL,
        value TEXT NOT NULL
      );
    `);

    const seeded = await txn.getFirstAsync<{ value: string }>(
      "SELECT value FROM app_metadata WHERE key = ?",
      "initial_tasks_seeded",
    );

    if (seeded) {
      return;
    }

    for (const task of initialTasks) {
      await txn.runAsync(
        `INSERT OR IGNORE INTO tasks
         (id, title, icon, period, completed)
         VALUES (?, ?, ?, ?, ?)`,
        task.id,
        task.title,
        task.icon,
        task.period,
        task.completed ? 1 : 0,
      );

      for (const subtask of task.subtasks) {
        await txn.runAsync(
          `INSERT OR IGNORE INTO subtasks
           (id, task_id, title, completed)
           VALUES (?, ?, ?, ?)`,
          subtask.id,
          task.id,
          subtask.title,
          subtask.completed ? 1 : 0,
        );
      }
    }

    await txn.runAsync(
      "INSERT INTO app_metadata (key, value) VALUES (?, ?)",
      "initial_tasks_seeded",
      "true",
    );
  });
}
