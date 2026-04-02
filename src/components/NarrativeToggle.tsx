"use client";

import { useState } from "react";

export default function NarrativeToggle({ r1, r2 }: { r1?: string; r2?: string }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"r1" | "r2">("r1");

  if (!r1 && !r2) return null;

  return (
    <div className="px-4 py-2">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-center py-2 px-3 bg-gray-50 border border-dashed border-gray-300 rounded text-xs text-gray-500 hover:bg-gray-100"
      >
        {open ? "Hide" : "Show"} original R1/R2 narrative {open ? "\u25B2" : "\u25BC"}
      </button>
      {open && (
        <div className="mt-2 border border-gray-200 rounded">
          <div className="flex border-b border-gray-200 text-xs">
            <button
              onClick={() => setTab("r1")}
              className={`px-3 py-1.5 ${tab === "r1" ? "bg-navy text-white" : "text-gray-500 hover:bg-gray-50"}`}
            >
              Reviewer 1
            </button>
            <button
              onClick={() => setTab("r2")}
              className={`px-3 py-1.5 ${tab === "r2" ? "bg-navy text-white" : "text-gray-500 hover:bg-gray-50"}`}
            >
              Reviewer 2
            </button>
          </div>
          <div className="p-3 max-h-96 overflow-y-auto text-xs text-gray-600 whitespace-pre-wrap font-mono leading-relaxed">
            {tab === "r1" ? r1 || "No R1 narrative" : r2 || "No R2 narrative"}
          </div>
        </div>
      )}
    </div>
  );
}
