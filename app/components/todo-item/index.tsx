"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"

interface Todo {
  id: number;
  todo: string;
  category: string | null;
}

interface TodoItemProps {
  todo: Todo;
  isEditing: boolean;
  editTodo: string;
  onEditTodoChange: (value: string) => void;
  onEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
  onDelete: () => void;
}

export default function TodoItem({
  todo,
  isEditing,
  editTodo,
  onEditTodoChange,
  onEdit,
  onSave,
  onCancel,
  onDelete,
}: TodoItemProps) {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      {isEditing ? (
        <div className="flex gap-2 items-center">
          <Input
            type="text"
            value={editTodo}
            onChange={(e) => onEditTodoChange(e.target.value)}
            className="flex-1 px-3 py-2 border rounded text-gray-800 border-gray-300 "
            placeholder="Todo content"
          />
          <Button
            size="sm"
            onClick={onSave}
            className=" bg-blue-500 text-white rounded text-sm"
          >
            Save
          </Button>
          <Button
            size="sm"
            onClick={onCancel}
            className=" bg-gray-500 text-white rounded text-sm"
          >
            Cancel
          </Button>
        </div>
      ) : (
        <div className="flex items-center justify-between" onClick={() => setIsChecked(!isChecked)}>
          <div className="flex items-center gap-3" >
            <Checkbox 
              checked={isChecked}
              onCheckedChange={(checked) => setIsChecked(checked === true)}
            />
            <span className="text-gray-800">{todo.todo}</span>
          </div>
          {isChecked && (
            <div className="flex gap-2">
              <Button
                size="sm"
                onClick={onEdit}
                className=" bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
              >
                Edit
              </Button>
              <Button
                size="sm"
                onClick={onDelete}
                className=" bg-gray-500 text-white rounded text-sm hover:bg-red-600"
              >
                Delete
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}