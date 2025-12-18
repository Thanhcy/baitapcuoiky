"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface GlobalStateContextType {
    name: string;
    setName: (name: string) => void;
    count: number;
    increment: () => void;
    decrement: () => void;
}

const GlobalStateContext = createContext<GlobalStateContextType | undefined>(undefined);

export function GlobalStateProvider({ children }: { children: ReactNode }) {
    const [name, setName] = useState("");
    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(prev => prev + 1);
    };

    const decrement = () => {
        setCount(prev => prev - 1);
    };

    return (
        <GlobalStateContext.Provider
            value={{
                name,
                setName,
                count,
                increment,
                decrement,
            }}
        >
            {children}
        </GlobalStateContext.Provider>
    );
}

export function useGlobalState() {
    const context = useContext(GlobalStateContext);
    if (!context) {
        throw new Error("useGlobalState must be used within GlobalStateProvider");
    }
    return context;
}
