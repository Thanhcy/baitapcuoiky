"use client";
import Counter from "@/components/counter-hook";
import UserInput from "@/components/user-input";
import MouseEvents from "@/components/memoi-zation";
import SumCalculation from "@/components/sum-caculation";
import SearchDebounce from "@/components/search-debounce";
import GlobalState from "@/components/global-state";
import { useState } from "react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("counter-hook");

  return (
    <div className="w-full max-w-4xl mx-auto px-6 py-8">
      {/* Tabs Navigation */}
      <div className="border-b border-border mb-8">
        <div className="flex gap-8">
          {/* Tab 1: Counter Hook */}
          <button
            onClick={() => setActiveTab("counter-hook")}
            className="pb-3 px-1 text-sm font-medium transition-colors relative"
          >
            <span className={activeTab === "counter-hook" ? "text-blue-600" : "text-gray-500"}>
              Counter Hook
            </span>
            {activeTab === "counter-hook" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
            )}
          </button>

          {/* Tab 2: User Input */}
          <button
            onClick={() => setActiveTab("user-input")}
            className="pb-3 px-1 text-sm font-medium transition-colors relative"
          >
            <span className={activeTab === "user-input" ? "text-blue-600" : "text-gray-500"}>
              User Input
            </span>
            {activeTab === "user-input" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
            )}
          </button>

          {/* Tab 3: Memoization */}
          <button
            onClick={() => setActiveTab("memoization")}
            className="pb-3 px-1 text-sm font-medium transition-colors relative"
          >
            <span className={activeTab === "memoization" ? "text-blue-600" : "text-gray-500"}>
              Memoization
            </span>
            {activeTab === "memoization" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
            )}
          </button>

          {/* Tab 4: Search Debounce */}
          <button
            onClick={() => setActiveTab("search-debounce")}
            className="pb-3 px-1 text-sm font-medium transition-colors relative"
          >
            <span className={activeTab === "search-debounce" ? "text-blue-600" : "text-gray-500"}>
              Search Debounce
            </span>
            {activeTab === "search-debounce" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
            )}
          </button>

          {/* Tab 5: Global State */}
          <button
            onClick={() => setActiveTab("global-state")}
            className="pb-3 px-1 text-sm font-medium transition-colors relative"
          >
            <span className={activeTab === "global-state" ? "text-blue-600" : "text-gray-500"}>
              Global State
            </span>
            {activeTab === "global-state" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
            )}
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === "counter-hook" && <Counter />}
        {activeTab === "user-input" && <UserInput />}
        {activeTab === "memoization" && <MouseEvents />}
        {activeTab === "search-debounce" && <SearchDebounce />}
        {activeTab === "global-state" && <GlobalState />}
      </div>
    </div>
  );
}
