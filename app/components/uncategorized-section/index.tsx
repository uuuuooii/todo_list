"use client";

import TodoInputForm from "../todo-input-form";
import TodoItem from "../todo-item";

interface Todo {
  id: number;
  todo: string;
  category: string | null;
}

interface UncategorizedSectionProps {
  todos: Todo[];
  onTodoSubmit: (value: string) => void;
  editingId: number | null;
  editTodo: string;
  onEditTodoChange: (value: string) => void;
  onEdit: (todo: Todo) => void;
  onSave: (e?: React.BaseSyntheticEvent) => Promise<void>
  onCancel: () => void;
  onDelete: (id: number) => void;
}

export default function UncategorizedSection({
  todos,
  onTodoSubmit,
  editingId,
  editTodo,
  onEditTodoChange,
  onEdit,
  onSave,
  onCancel,
  onDelete,
}: UncategorizedSectionProps) {
  if (todos.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm">
      <h2 className="text-xl font-semibold mb-4">Uncategorized</h2>
      
      <TodoInputForm
        onSubmit={onTodoSubmit}
      />

      <div className="space-y-3">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            isEditing={editingId === todo.id}
            editTodo={editTodo}
            onEditTodoChange={onEditTodoChange}
            onEdit={() => onEdit(todo)}
            onSave={onSave}
            onCancel={onCancel}
            onDelete={() => onDelete(todo.id)}
          />
        ))}
      </div>
    </div>
  );
}

