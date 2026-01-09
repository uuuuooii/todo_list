"use client";

import { useRef } from "react";
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"


interface TodoInputFormProps {
  onSubmit: (value: string) => void;
  placeholder?: string;
}

export default function TodoInputForm({
  onSubmit,
  placeholder = "Add a todo...",
}: TodoInputFormProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = () => {
    const value = inputRef.current?.value || '';
    if (value.trim()) {
      onSubmit(value.trim());
      if (inputRef.current) {
        inputRef.current.value = ''; // Clear after submit
      }
    }
  };

  return (
    <div className="mb-4 flex gap-2">
      <Input
      ref={inputRef}
        type="text"
        placeholder={placeholder}
        className="flex-1 px-4 py-2 border text-gray-800 border-gray-300 rounded-lg"
      />
      <Button
        onClick={handleSubmit}
        className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
      >
        Add
      </Button>
    </div>
  );
}

