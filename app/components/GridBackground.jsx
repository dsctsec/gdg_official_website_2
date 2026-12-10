import React from "react";

export function GridBackground({ children }) {
  return (
    <div className="relative flex flex-1 flex-col w-full bg-paper playground-grid text-ink">
      <div className="relative z-10 w-full flex-1 flex flex-col">
        {children}
      </div>
    </div>
  );
}
