import { Sidebarr } from '@/components/app-sidebar'
import  TodoList  from '@/components/todos-list'
import { useState } from 'react'

type Todo = Record<string, unknown>

interface Props {
  todos: Todo[]
}

export default function TodoIndex({ todos }: Props) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebarr />
      <main className="flex-1 p-6 overflow-y-auto">
        <h1 className="text-2xl font-semibold mb-6 text-gray-800">
          Todos
        </h1>
        <TodoList todos={todos} />
      </main>
    </div>
  )
}
