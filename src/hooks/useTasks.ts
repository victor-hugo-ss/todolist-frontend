import { useState, useEffect } from "react";
import * as tasksService from "../services/tasksService";
import type { Task, CreateTaskPayload } from "../types/Task";

export function useTasks(token: string | null) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    if (!token) return;

    async function fetchTasks() {
      try {
        const data = await tasksService.getTasks(token!);
        setTasks(data);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        }
      }
    }

    fetchTasks();
  }, [token]);

  async function createTask(payload: CreateTaskPayload) {
    if (!token) return;

    setCreating(true);
    setError(null);

    try {
      const createdTask = await tasksService.createTask(token, payload);
      setTasks((prevTasks) => [...prevTasks, createdTask]);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      }
    } finally {
      setCreating(false);
    }
  }

  async function completeTask(id: string) {
    if (!token) return;

    try {
      const updatedTask = await tasksService.completeTask(token, id);
      setTasks((prevTasks) =>
        prevTasks.map((task) => (task.id === id ? updatedTask : task)),
      );
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      }
    }
  }

  async function deleteTask(id: string) {
    if (!token) return;

    try {
      await tasksService.deleteTask(token, id);
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      }
    }
  }

  function resetTasks() {
    setTasks([]);
  }

  return {
    tasks,
    error,
    creating,
    createTask,
    completeTask,
    deleteTask,
    resetTasks,
  };
}
