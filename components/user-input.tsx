"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useUserInput } from "@/hooks/useUserInput";

export default function UserInput() {
  const { value, handleChange, showAlert, handleKeyDown } = useUserInput("");

  return (
    <div>
      {/* Header */}
      <h1 className="text-2xl font-bold mb-2">
        Exercise 2: Managing User Input with State Hook
      </h1>
      <p className="text-gray-500 mb-6">
        Sử dụng custom hook để quản lý input
      </p>

      {/* Input Controls */}
      <div className="flex gap-3 max-w-md">
        <Input
          id="input-real-time"
          type="text"
          placeholder="Nhập gì đó..."
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />

        <Button
          onClick={showAlert}
          className="!bg-blue-500 hover:!bg-blue-600 text-white whitespace-nowrap"
        >
          Hiển thị
        </Button>
      </div>
    </div>
  );
}
