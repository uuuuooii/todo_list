"use client";

import { trpc } from "@/lib/utils/trpc";
import { useState, useMemo } from "react";
import Header from "./components/header";
import CreateCategoryForm from "./components/create-category-form";
import CategorySection from "./components/category-section";
import UncategorizedSection from "./components/uncategorized-section";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
// Schema for category 
const categorySchema = z.object({
  categoryName: z.string().min(1, 'Category name is required'),
})

const todoSchema = z.object({
  todo: z.string().min(1, 'Todo is required'),
  category: z.string().optional(),
})

const editTodoSchema = z.object({
  todo: z.string().min(1, 'Todo is required'),
  category: z.string().optional(),
})

type CategoryFormData = z.infer<typeof categorySchema>;
type TodoFormData = z.infer<typeof todoSchema>;
type EditTodoFormData = z.infer<typeof editTodoSchema>;

export default function Home() {
  const utils = trpc.useUtils();
  const [editingId, setEditingId] = useState<number | null>(null);

  const categories = trpc.todo.getCategories.useQuery();
  const allTodos = trpc.todo.list.useQuery();


  const categoryForm = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      categoryName: '',
    }
  })

  const editForm = useForm<EditTodoFormData>({
    resolver: zodResolver(editTodoSchema),
    defaultValues: {
      todo: '',
      category: '',
    }
  })

  const renameCategory = trpc.todo.renameCategory.useMutation({
    onSuccess: () => {
      utils.todo.list.invalidate();
      utils.todo.getCategories.invalidate();
    },
  });
  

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
      editForm.reset();
    },
  });

  const deleteTodo = trpc.todo.delete.useMutation({
    onSuccess: () => {
      utils.todo.list.invalidate();
      utils.todo.getCategories.invalidate();
    },
  });


  const handleRenameCategory = (oldName: string, newName: string) => {
    renameCategory.mutate({ oldName, newName });
    categoryForm.reset();
  };

  const handleCreateCategory = categoryForm.handleSubmit((data) => {
    createTodo.mutate({
      todo: data.categoryName.trim(),
      category: data.categoryName.trim(),
    });
    categoryForm.reset();
  });

  const handleCreateTodo = (category: string | null, todoText: string) => {
    if (todoText.trim()) {
      createTodo.mutate({
        todo: todoText.trim(),
        category: category || undefined,
      });
    }
  };

  const handleEdit = (todo: { id: number; todo: string; category: string | null }) => {
    setEditingId(todo.id);
    editForm.reset({
      todo: todo.todo,
      category: todo.category || '',
    })
  };

  const handleSaveEdit = editForm.handleSubmit((data) => {
    if (editingId !== null) {
      updateTodo.mutate({
        id: editingId,
        todo: data.todo,
        category: data.category || undefined,
      });
    }
  });

  const handleCancelEdit = () => {
    setEditingId(null);
    editForm.reset();
  };

  return (
    <div className="min-h-screenfont-sans">
      <main className="max-w-6xl mx-auto p-8">
        <Header />

        <CreateCategoryForm
          value={categoryForm.watch('categoryName')}
          onChange={(value) => categoryForm.setValue('categoryName', value)}
          onSubmit={handleCreateCategory}
          error={categoryForm.formState.errors.categoryName?.message}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.data?.map((category) => {
            const categoryTodos = todosByCategory.grouped[category] || [];
            return (
              <CategorySection
                key={category}
                category={category}
                todos={categoryTodos}
                onTodoSubmit={(todoText) => handleCreateTodo(category, todoText)}
                editingId={editingId}
                editTodo={editForm.watch('todo')}
                onEditTodoChange={(value) => editForm.setValue('todo', value)}
                onEdit={handleEdit}
                onSave={handleSaveEdit}
                onCancel={handleCancelEdit}
                onDelete={(id) => deleteTodo.mutate({ id })}
                onRenameCategory={(newName) => handleRenameCategory(category, newName)}
                />
            );
          })}

          <UncategorizedSection
            todos={todosByCategory.uncategorized}
            onTodoSubmit={(todoText) => handleCreateTodo(null, todoText)}
            editingId={editingId}
            editTodo={editForm.watch('todo')}
            onEditTodoChange={(value) => editForm.setValue('todo', value)}
            onEdit={handleEdit}
            onSave={handleSaveEdit}
            onCancel={handleCancelEdit}
            onDelete={(id) => deleteTodo.mutate({ id })}
          />
        </div>
      </main>
    </div>
  );
}
