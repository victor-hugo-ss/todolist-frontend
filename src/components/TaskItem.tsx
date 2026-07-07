import type { Task } from "../types/Task";

interface TaskItemProps {
  task: Task;
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TaskItem({ task, onComplete, onDelete }: TaskItemProps) {
  return (
    <li className="flex items-center justify-between border-b border-gray-200 pb-2">
      <div>
        <p
          className={task.done ? "line-through text-gray-400" : "text-gray-800"}
        >
          {task.title}
        </p>
        {task.description && (
          <p className="text-sm text-gray-500">{task.description}</p>
        )}
      </div>

      <div className="flex items-center gap-2">
        {task.done ? (
          <span className="text-xs text-gray-400">Feita</span>
        ) : (
          <button
            onClick={() => onComplete(task.id)}
            className="text-xs bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700 cursor-pointer"
          >
            Concluir
          </button>
        )}

        <button
          onClick={() => onDelete(task.id)}
          className="text-xs bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700 cursor-pointer"
        >
          Excluir
        </button>
      </div>
    </li>
  );
}
