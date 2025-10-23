import { useForm, router } from "@inertiajs/react"
import { useState } from "react"
import type { Page } from '@inertiajs/react'
 
interface Todo {
  id: number
  task: string
  is_completed: boolean
  completed_at: string | null
}

interface Props {
  todos: Todo[]
}

export default function TodoList({ todos }: Props) {
  const { data, setData, post, processing, reset } = useForm({ task: "" })
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editValue, setEditValue] = useState<string>("")
  const [localTodos, setLocalTodos] = useState<Todo[]>(todos)
  const completedCount = localTodos.filter(todo => todo.is_completed).length;
  const pendingCount = localTodos.filter(todo => !todo.is_completed).length;
  const totalCount = localTodos.length;


  // Add new task
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    post("/todos", {
      onSuccess: (page) =>  {
        reset("task")

        const newTodo = page.props.todos.slice(-1)[0];
        setLocalTodos(prev =>  [...prev, newTodo]);
      }
    })
  }

  // Toggle complete status
  const toggleComplete = (todo: Todo) => {
  // Optimistic update locally
  setLocalTodos((prev) =>
    prev.map((t) =>
      t.id === todo.id ? { ...t, is_completed: !t.is_completed, completed_at: !t.is_completed ? new Date().toISOString() : null } : t
    )
  );

  // Send request to backend
  router.put(`/todos/${todo.id}`, {
    is_completed: !todo.is_completed,
  });
};

  // Save when user leaves the input field
  const handleBlur = (todo: Todo) => {
  if (editValue !== todo.task) {
    // Update locally
    setLocalTodos((prev) =>
      prev.map((t) => (t.id === todo.id ? { ...t, task: editValue } : t))
    );

    // Send request to backend
    router.put(`/todos/${todo.id}`, {
      task: editValue,
    });
  }
  setEditingId(null);
};

  return (
    <fieldset className="max-w-xl mx-auto">
      <legend className="text-base font-semibold text-gray-900">My Tasks</legend>

      {/* Add new task */}
      <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
        <input
          type="text"
          value={data.task}
          onChange={(e) => setData("task", e.target.value)}
          placeholder="Add a new task..."
          className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="submit"
          disabled={processing || !data.task.trim()}
          className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50"
        >
          {processing ? "Adding..." : "Add"}
        </button>
      </form>

      {/* Task list */}
      <div className="mt-6 divide-y divide-gray-200 border-t border-b border-gray-200">
        {todos.map((todo) => (
          <div
            key={todo.id}
            className="relative flex gap-3 py-4 items-center justify-between"
          >
            <div className="min-w-0 flex-1 text-sm flex items-center gap-3">
              <input
                id={`todo-${todo.id}`}
                type="checkbox"
                checked={todo.is_completed}
                onChange={() => toggleComplete(todo)}
                className="size-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />

              {/* Inline editable input */}
              <input
                type="text"
                value={
                  editingId === todo.id ? editValue : todo.task
                }
                readOnly={editingId !== todo.id}
                onFocus={() => {
                  setEditingId(todo.id)
                  setEditValue(todo.task)
                }}
                onChange={(e) => setEditValue(e.target.value)}
                onBlur={() => handleBlur(todo)}
                className={`w-full bg-transparent border-none focus:ring-0 text-sm ${
                  todo.is_completed ? "line-through text-gray-500" : "text-gray-900"
                }`}
              />
            </div>

            {todo.completed_at && (
              <span className="text-xs text-gray-400">
                Done at {new Date(todo.completed_at).toLocaleString()}
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="mt-4 text-sm text-gray-600">
        Completed: {completedCount} | Pending: {pendingCount} | Total: {totalCount}
      </div>
    </fieldset>
  )
}
