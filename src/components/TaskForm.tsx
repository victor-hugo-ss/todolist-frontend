import { useState } from "react";
import type { CreateTaskPayload } from "../types/Task";

interface TaskFormProps {
  onCreate: (payload: CreateTaskPayload) => Promise<void>;
  creating: boolean;
}

export function TaskForm({ onCreate, creating }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onCreate({ title, description: description || null });
    setTitle("");
    setDescription("");
  }

  return (
    <form onSubmit={handleSubmit} className="mb-4 space-y-2">
      <input
        type="text"
        placeholder="Título da tarefa"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        className="w-full border border-gray-300 rounded px-3 py-2"
      />
      <input
        type="text"
        placeholder="Descrição (opcional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full border border-gray-300 rounded px-3 py-2"
      />
      <button
        type="submit"
        disabled={creating}
        className="w-full bg-green-600 text-white rounded py-2 hover:bg-green-700 disabled:opacity-50 cursor-pointer"
      >
        {creating ? "Adicionando..." : "Adicionar tarefa"}
      </button>
    </form>
  );
}
