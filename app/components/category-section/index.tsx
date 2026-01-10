"use client";

import { useState } from "react";
import TodoInputForm from "../todo-input-form";
import TodoItem from "../todo-item";
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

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
  onRenameCategory: (newName: string) => void;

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
  onRenameCategory
}: CategorySectionProps) {
  const [isEditingCategory, setIsEditingCategory] = useState(false);
  const [newName, setNewName] = useState(category);

  const submitRename = () => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    if (trimmed === category) {
      setIsEditingCategory(false);
      return;
    }
    onRenameCategory(trimmed);
    setIsEditingCategory(false);
  };

  return (
    <div className="bg-gray-100 rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between gap-2 mb-3">
        {!isEditingCategory ? (
          <>
            <h2 className="font-semibold text-gray-500">{category}</h2>
            <Button
              type="button"
              className="text-sm text-gray-500"
              onClick={() => {
                setNewName(category);
                setIsEditingCategory(true);
              }}
            >
              Rename
            </Button>
          </>
        ) : (
          <div className="flex items-center gap-2 w-full">
            <Input
              className="flex-1 px-3 py-2 border rounded text-gray-800 border-gray-300 "
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="New category name"
            />
            <Button
              size="sm"
              type="button"
              className="px-2 py-1 border rounded-md text-gray-500"
              onClick={submitRename}
            >
              Save
            </Button>
            <Button
              type="button"
              className="px-2 py-1 border rounded-md"
              onClick={() => setIsEditingCategory(false)}
            >
              Cancel
            </Button>
          </div>
        )} 
      </div>     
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

