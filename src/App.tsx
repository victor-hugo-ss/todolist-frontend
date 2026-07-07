import { useAuth } from "./hooks/useAuth";
import { useTasks } from "./hooks/useTasks";
import { AuthForm } from "./components/AuthForm";
import { TaskForm } from "./components/TaskForm";
import { TaskList } from "./components/TaskList";

function App() {
  const {
    token,
    error: authError,
    loading: authLoading,
    login,
    register,
    logout,
  } = useAuth();

  const {
    tasks,
    error: tasksError,
    creating,
    createTask,
    completeTask,
    deleteTask,
    resetTasks,
  } = useTasks(token);

  function handleLogout() {
    logout();
    resetTasks();
  }

  if (!token) {
    return (
      <AuthForm
        onLogin={login}
        onRegister={register}
        loading={authLoading}
        error={authError}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-8">
      <div className="w-full max-w-md bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-gray-800">Minhas Tarefas</h1>
          <button
            onClick={handleLogout}
            className="text-xs bg-gray-600 text-white px-2 py-1 rounded hover:bg-gray-700 cursor-pointer"
          >
            Sair
          </button>
        </div>

        <TaskForm onCreate={createTask} creating={creating} />

        {tasksError && (
          <p className="text-sm text-red-500 mb-2">{tasksError}</p>
        )}

        <TaskList
          tasks={tasks}
          onComplete={completeTask}
          onDelete={deleteTask}
        />
      </div>
    </div>
  );
}

export default App;
