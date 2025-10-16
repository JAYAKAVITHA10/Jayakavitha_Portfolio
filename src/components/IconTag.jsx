import React from "react";

/**
 * Small tag for tech items
 */
export default function IconTag({ children }) {
  return (
    <span className="text-xs px-2 py-1 border rounded-full bg-white/60">
      {children}
    </span>
  );
}
