"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useCalculation } from "@/hooks/useCalculation";

export default function SumCalculation() {
  const [value, setValue] = useState("");
  const [list, setList] = useState<string[]>([]);

  const sum = useCalculation(list);

  const handleAdd = () => {
    if (value.trim() === "") return;
    setList([...list, value]);
    setValue("");
  };

  return (
    <div>
      {/* Header */}
      <h1 className="text-2xl font-bold mb-2">
        Exercise 4: Sum Calculation
      </h1>
      <p className="text-gray-500 mb-6">
        Nhập số và nhấn Enter để thêm vào danh sách. Tổng các số sẽ được tính toán tự động bằng useMemo để tránh tính toán lại không cần thiết.
      </p>

      {/* Input Section */}
      <div className="flex gap-2 mb-6">
        <Input
          type="number"
          placeholder="Nhập số..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleAdd();
            }
          }}
          className="max-w-md"
        />

        <Button
          onClick={handleAdd}
          className="!bg-blue-500 hover:!bg-blue-600 text-white"
        >
          Thêm
        </Button>
      </div>

      {/* List */}
      <div className="space-y-2 mb-6">
        {list.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-2 rounded border bg-muted max-w-md"
          >
            <span>
              {index + 1}. {item}
            </span>

            <button
              className="text-red-500 font-semibold hover:text-red-700"
              onClick={() =>
                setList(list.filter((_, i) => i !== index))
              }
            >
              XÓA
            </button>
          </div>
        ))}
      </div>

      {/* Sum Display */}
      <div className="font-semibold text-lg">
        Tổng: <span className="text-blue-600">{sum}</span>
      </div>
    </div>
  );
}
