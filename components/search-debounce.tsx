"use client";

import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useSearch } from "@/hooks/useSearch";

export default function SearchDebounce() {
  const { value, setValue, loading, results } = useSearch(500);

  return (
    <div>
      {/* Header */}
      <h1 className="text-2xl font-bold mb-2">
        Exercise 5: Debouncing Search
      </h1>
      <p className="text-gray-500 mb-6">
        Nhập từ khóa để tìm kiếm. Chức năng tìm kiếm sẽ chỉ được thực hiện sau khi bạn ngừng gõ 500ms, giúp tránh gọi API quá nhiều lần.
      </p>

      {/* Search Input */}
      <div className="relative max-w-md mb-4">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
        />

        <Input
          type="text"
          placeholder="Nhập từ khóa tìm kiếm..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Loading Spinner */}
      {loading && (
        <div className="flex justify-center py-4">
          <div className="w-6 h-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {/* Results */}
      {!loading && (
        <div className="space-y-3">
          {results.map((item, index) => (
            <div key={index} className="p-3 border rounded bg-muted max-w-md">
              <div className="font-semibold">{item}</div>
              <div className="text-sm text-muted-foreground">
                Mô tả chi tiết cho kết quả tìm kiếm {index + 1}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
