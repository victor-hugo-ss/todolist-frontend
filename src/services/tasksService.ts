import { API_URL } from "../config/api";
import type { Task, CreateTaskPayload } from "../types/Task";

function authHeaders(token: string) {
  return { Authorization: `Bearer ${token}` };
}

export async function getTasks(token: string): Promise<Task[]> {
  const response = await fetch(`${API_URL}/tasks`, {
    headers: authHeaders(token),
  });

  if (!response.ok) {
    throw new Error("Não foi possível carregar as tarefas");
  }

  return response.json();
}

export async function createTask(
  token: string,
  payload: CreateTaskPayload,
): Promise<Task> {
  const response = await fetch(`${API_URL}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(token),
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("Não foi possível criar a tarefa");
  }

  return response.json();
}

export async function completeTask(token: string, id: string): Promise<Task> {
  const response = await fetch(`${API_URL}/tasks/${id}/done`, {
    method: "PATCH",
    headers: authHeaders(token),
  });

  if (!response.ok) {
    throw new Error("Não foi possível concluir a tarefa");
  }

  return response.json();
}

export async function deleteTask(token: string, id: string): Promise<void> {
  const response = await fetch(`${API_URL}/tasks/${id}`, {
    method: "DELETE",
    headers: authHeaders(token),
  });

  if (!response.ok) {
    throw new Error("Não foi possível deletar a tarefa");
  }
}
