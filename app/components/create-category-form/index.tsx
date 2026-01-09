"use client";

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"


interface CreateCategoryFormProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  error: string | undefined;
}

export default function CreateCategoryForm({
  value,
  onChange,
  onSubmit,
}: CreateCategoryFormProps) {
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      onSubmit();
    }
  };

  return (
    <div className="mb-6 flex gap-2">
      <Input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="New Todo Title"
        className="flex-1 px-4 py-2 border text-gray-800 border-gray-300 rounded-lg bg-white"
        onKeyPress={handleKeyPress}
      />
      <Button
        onClick={onSubmit}
        className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
      >
        Create Todo
      </Button>
    </div>
  );
}

