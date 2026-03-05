"use client";

const tabs = ["Home", "Insert", "Design", "Illustrations", "Review", "View"];

export function Ribbon() {
  return (
    <div className="flex h-11 items-center gap-2 border-b border-ms-border bg-ms-surface px-4">
      {tabs.map((tab, idx) => (
        <button
          key={tab}
          className={`h-8 border px-3 text-sm ${
            idx === 0 ? "border-ms-blue bg-white text-ms-blue" : "border-transparent bg-transparent text-ms-text"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
