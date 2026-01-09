"use client";

import TodoInputForm from "../todo-input-form";
import TodoItem from "../todo-item";

interface Todo {
  id: number;
  todo: string;
  category: string | null;
}

interface CategorySectionProps {
  category: string;
  todos: Todo[];
  onTodoSubmit: (value: string) => void;
  editingId: number | null;
  editTodo: string;
  onEditTodoChange: (value: string) => void;
  onEdit: (todo: Todo) => void;
  onSave: (e?: React.BaseSyntheticEvent) => Promise<void>
  onDelete: (id: number) => void;
  onCancel: () => void
}

export default function CategorySection({
  category,
  todos,
  onTodoSubmit,
  editingId,
  editTodo,
  onEditTodoChange,
  onEdit,
  onSave,
  onCancel,
  onDelete,
}: CategorySectionProps) {
  return (
    <div className="bg-gray-100 rounded-lg p-6 shadow-sm">
      <h2 className="text-xl text-gray-800 font-semibold mb-4">{category}</h2>
      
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
        {todos.length === 0 && (
          <p className="text-gray-400 text-sm italic">No todos in this category yet.</p>
        )}
      </div>
    </div>
  );
}

