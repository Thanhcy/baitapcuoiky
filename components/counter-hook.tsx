"use client";

import { Button } from "@/components/ui/button";
import { useCounter } from "@/hooks/useCounter";
import { Minus, Plus, RotateCcw } from "lucide-react";

export default function Counter() {
  const { count, increase, decrease, clear } = useCounter(0);

  return (
    <div>
      {/* Header */}
      <h1 className="text-2xl font-bold mb-2">
        Exercise 1: Creating and Using a Counter Hook
      </h1>
      <p className="text-gray-500 mb-6">
        Sử dụng custom hook useCounter để quản lý state của counter
      </p>

      {/* Counter Controls */}
      <div className="flex items-center gap-3 mb-4">
        <Button
          onClick={decrease}
          className="!bg-blue-500 hover:!bg-blue-600 text-white px-5"
        >
          <Minus className="w-4 h-4" />
          Giảm
        </Button>

        <div className="text-4xl font-bold w-16 text-center">
          {count}
        </div>

        <Button
          onClick={increase}
          className="!bg-blue-500 hover:!bg-blue-600 text-white px-5"
        >
          <Plus className="w-4 h-4" />
          Tăng
        </Button>

        <Button
          onClick={clear}
          variant="outline"
          className="px-5"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </Button>
      </div>

      {/* Limit Info */}
      <p className="text-sm text-gray-500">
        Giới hạn: -10 đến 10
      </p>
    </div>
  );
}
