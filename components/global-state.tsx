"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useGlobalState } from "@/hooks/useGlobalState";

export default function GlobalState() {
    const { name, setName, count, increment, decrement } = useGlobalState();

    return (
        <div>
            {/* Header */}
            <h1 className="text-2xl font-bold mb-2">
                Exercise 6: Global State Management
            </h1>
            <p className="text-gray-500 mb-6">
                Quản lý state toàn cục sử dụng custom hook để chia sẻ dữ liệu giữa các components
            </p>

            {/* Name Input */}
            <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Tên người dùng:</label>
                <Input
                    type="text"
                    placeholder="Nhập tên của bạn..."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="max-w-md"
                />
            </div>

            {/* Counter */}
            <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Bộ đếm toàn cục:</label>
                <div className="flex items-center gap-3">
                    <Button
                        onClick={decrement}
                        className="!bg-blue-500 hover:!bg-blue-600 text-white"
                    >
                        - Giảm
                    </Button>

                    <div className="text-3xl font-bold w-20 text-center">
                        {count}
                    </div>

                    <Button
                        onClick={increment}
                        className="!bg-blue-500 hover:!bg-blue-600 text-white"
                    >
                        + Tăng
                    </Button>
                </div>
            </div>

            {/* Display */}
            {name && (
                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-lg">
                        Xin chào, <span className="font-semibold text-blue-600">{name}</span>!
                        Bạn đã đếm được <span className="font-semibold text-blue-600">{count}</span> lần.
                    </p>
                </div>
            )}
        </div>
    );
}
