"use client";

import { trpc } from "@/lib/utils/trpc";
import { useForm } from "react-hook-form";
import { useState, useMemo } from "react";


export default function Home() {
  const utils = trpc.useUtils();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTodo, setEditTodo] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [newCategoryName, setNewCategoryName] = useState("");
  const [todoInputs, setTodoInputs] = useState<Record<string, string>>({});

  const categories = trpc.todo.getCategories.useQuery();
  const allTodos = trpc.todo.list.useQuery();

  // Group todos by category
  const todosByCategory = useMemo(() => {
    const grouped: Record<string, typeof allTodos.data> = {};
    const uncategorized: typeof allTodos.data = [];
    
    allTodos.data?.forEach((todo) => {
      if (todo.category) {
        if (!grouped[todo.category]) {
          grouped[todo.category] = [];
        }
        grouped[todo.category]!.push(todo);
      } else {
        uncategorized.push(todo);
      }
    });
    
    return { grouped, uncategorized };
  }, [allTodos.data]);
  
  const createTodo = trpc.todo.create.useMutation({
    onSuccess: () => {
      utils.todo.list.invalidate();
      utils.todo.getCategories.invalidate();
    },
  });

  const updateTodo = trpc.todo.update.useMutation({
    onSuccess: () => {
      utils.todo.list.invalidate();
      utils.todo.getCategories.invalidate();
      setEditingId(null);
      setEditTodo("");
      setEditCategory("");
    },
  });

  const deleteTodo = trpc.todo.delete.useMutation({
    onSuccess: () => {
      utils.todo.list.invalidate();
      utils.todo.getCategories.invalidate();
    },
  });

  const handleCreateCategory = () => {
    if (newCategoryName.trim()) {
      // Create a todo with the category name to establish the category
      createTodo.mutate({
        todo: newCategoryName.trim(),
        category: newCategoryName.trim(),
      });
      setNewCategoryName("");
    }
  };

  const handleCreateTodo = (category: string | null) => {
    const todoText = category ? todoInputs[category] : todoInputs[''] || '';
    if (todoText.trim()) {
      createTodo.mutate({
        todo: todoText.trim(),
        category: category || undefined,
      });
      setTodoInputs(prev => ({ ...prev, [category || '']: '' }));
    }
  };

  const handleEdit = (todo: { id: number; todo: string; category: string | null }) => {
    setEditingId(todo.id);
    setEditTodo(todo.todo);
    setEditCategory(todo.category || "");
  };

  const handleSaveEdit = (id: number) => {
    if (editTodo.trim()) {
      updateTodo.mutate({
        id,
        todo: editTodo,
        category: editCategory || undefined,
      });
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditTodo("");
    setEditCategory("");
  };

  return (
    <div className="min-h-screenfont-sans">
      <main className="max-w-6xl mx-auto p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold">To-do</h1>
          <button className="text-gray-500 hover:text-gray-700">⋯</button>
        </div>

        {/* Create New Category */}
        <div className="mb-6 flex gap-2">
          <input
            type="text"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            placeholder="New category name"
            className="flex-1 px-4 py-2 border text-gray-800 border-gray-300 rounded-lg bg-white"
            onKeyPress={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleCreateCategory();
              }
            }}
          />
          <button
            onClick={handleCreateCategory}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Create Category
          </button>
        </div>

        {/* Category Sections */}
        <div className="space-y-6">
          {/* Render each category as a separate section */}
          {categories.data?.map((category) => {
            const categoryTodos = todosByCategory.grouped[category] || [];
            return (
              <div key={category} className="bg-gray-100 rounded-lg p-6 shadow-sm">
                <h2 className="text-xl text-gray-800 font-semibold mb-4">{category}</h2>
                
                {/* Add Todo Form for this category */}
                <div className="mb-4 flex gap-2">
                  <input
                    type="text"
                    value={todoInputs[category] || ''}
                    onChange={(e) => setTodoInputs(prev => ({ ...prev, [category]: e.target.value }))}
                    placeholder="Add a todo..."
                    className="flex-1 px-4 py-2 border text-gray-800 border-gray-300 rounded-lg"
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleCreateTodo(category);
                      }
                    }}
                  />
                  <button
                    onClick={() => handleCreateTodo(category)}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                  >
                    Add
                  </button>
                </div>

                {/* Todos as Cards */}
                <div className="space-y-3">
                  {categoryTodos.map((todo) => (
                    <div
                      key={todo.id}
                      className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      {editingId === todo.id ? (
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={editTodo}
                            onChange={(e) => setEditTodo(e.target.value)}
                            className="flex-1 px-3 py-2 border rounded"
                            placeholder="Todo content"
                          />
                          <button
                            onClick={() => handleSaveEdit(todo.id)}
                            className="px-3 py-1 bg-blue-500 text-white rounded text-sm"
                          >
                            Save
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            className="px-3 py-1 bg-gray-500 text-white rounded text-sm"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between">
                          <span className="text-gray-800">{todo.todo}</span>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEdit(todo)}
                              className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => deleteTodo.mutate({ id: todo.id })}
                              className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                  {categoryTodos.length === 0 && (
                    <p className="text-gray-400 text-sm italic">No todos in this category yet.</p>
                  )}
                </div>
              </div>
            );
          })}

          {/* Uncategorized Todos Section */}
          {todosByCategory.uncategorized.length > 0 && (
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-semibold mb-4">Uncategorized</h2>
              
              {/* Add Todo Form for uncategorized */}
              <div className="mb-4 flex gap-2">
                <input
                  type="text"
                  value={todoInputs[''] || ''}
                  onChange={(e) => setTodoInputs(prev => ({ ...prev, '': e.target.value }))}
                  placeholder="Add a todo..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleCreateTodo(null);
                    }
                  }}
                />
                <button
                  onClick={() => handleCreateTodo(null)}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                >
                  Add
                </button>
              </div>

              {/* Uncategorized Todos as Cards */}
              <div className="space-y-3">
                {todosByCategory.uncategorized.map((todo) => (
                  <div
                    key={todo.id}
                    className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    {editingId === todo.id ? (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={editTodo}
                          onChange={(e) => setEditTodo(e.target.value)}
                          className="flex-1 px-3 py-2 border rounded"
                          placeholder="Todo content"
                        />
                        <button
                          onClick={() => handleSaveEdit(todo.id)}
                          className="px-3 py-1 bg-blue-500 text-white rounded text-sm"
                        >
                          Save
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="px-3 py-1 bg-gray-500 text-white rounded text-sm"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-800">{todo.todo}</span>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(todo)}
                            className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteTodo.mutate({ id: todo.id })}
                            className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

        
        </div>
      </main>
    </div>
  );
}
