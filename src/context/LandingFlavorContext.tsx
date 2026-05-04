"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

type Flavor = "patient" | "specialist";

interface FlavorContextProps {
  flavor: Flavor;
  setFlavor: (flavor: Flavor) => void;
}

const FlavorContext = createContext<FlavorContextProps | undefined>(undefined);

export const FlavorProvider = ({ children }: { children: ReactNode }) => {
  const [flavor, setFlavor] = useState<Flavor>("patient");

  return (
    <FlavorContext.Provider value={{ flavor, setFlavor }}>
      <div data-theme={flavor} className="transition-colors duration-500">
        {children}
      </div>
    </FlavorContext.Provider>
  );
};

export const useFlavor = () => {
  const context = useContext(FlavorContext);
  if (!context) {
    throw new Error("useFlavor must be used within a FlavorProvider");
  }
  return context;
};
