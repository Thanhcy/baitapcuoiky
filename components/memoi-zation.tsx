"use client";

import { useState } from "react";
import { useMemoization } from "@/hooks/useMemoization";

export default function MouseEvents() {
  const [isHover, setIsHover] = useState(false);

  const boxClass = useMemoization(isHover);

  return (
    <div>
      {/* Header */}
      <h1 className="text-2xl font-bold mb-2">
        Exercise 3: Implementing Memoization with useMemo
      </h1>
      <p className="text-gray-500 mb-6">
        Di chuột vào box bên dưới để thay đổi màu nền. Style của box được
        tính toán bằng useMemo để tránh tính toán lại không cần thiết.
      </p>

      {/* Interactive Box */}
      <div
        className={boxClass}
        onMouseEnter={() => setIsHover(true)}
        onMouseLeave={() => setIsHover(false)}
      >
        Hover Me!
      </div>
    </div>
  );
}
